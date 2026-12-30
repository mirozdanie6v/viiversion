#!/usr/bin/env python3
"""Read-only DDS evidence audit. Offline by default. Public or authorized private snapshot."""
import argparse
import base64
import collections
import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

SHA = re.compile(r"[0-9a-f]{40}\Z")
REPO = re.compile(r"[A-Za-z0-9_.-]+/[A-Za-z0-9_.-]+\Z")
PAIR = re.compile(r"\b(\d+)/(\d+)\b")
CONTEXT = "viiversion/dot-ci"


def require(condition, message):
    if not condition:
        raise ValueError(message)


def unique(items, key, label):
    result = {}
    for item in items:
        k = key(item)
        require(k not in result, "duplicate " + label + ": " + str(k))
        result[k] = item
    return result


def counts(values):
    return dict(sorted(collections.Counter(values).items()))


def valid_repo(repo):
    require(isinstance(repo, str) and REPO.fullmatch(repo), "invalid repository")
    return repo


def valid_sha(sha):
    require(isinstance(sha, str) and SHA.fullmatch(sha), "invalid full SHA")
    return sha


def summarize_private(m):
    require(m["schema_version"] == 1, "unsupported schema")
    remote = m["remote"]
    valid_repo(remote["repository"])
    checks = unique(remote["status_checks"], lambda x: valid_sha(x["sha"]), "commit scan")
    status = [dict(s, sha=sha) for sha, row in checks.items() for s in row["statuses"]]
    unique(status, lambda s: s["id"], "status ID")
    unique(status, lambda s: s["sha"], "status per SHA")
    totals = [tuple(map(int, p)) for s in status for p in PAIR.findall(s["description"])]
    for s in status:
        pairs = [tuple(map(int, p)) for p in PAIR.findall(s["description"])]
        require(pairs and all(0 <= p <= n and n > 0 for p, n in pairs), "bad test count")
        require(s["state"] in ("success", "failure"), "unsupported status state")
        if s["state"] == "success":
            require(all(p == n for p, n in pairs), "success with incomplete test counts")
    require(all(0 <= p <= n and n > 0 for p, n in totals), "bad aggregate")
    w = remote["workflow_window"]
    require(w["start"] <= w["end"], "invalid time window")
    runs = unique(w["all_runs"], lambda x: x["id"], "workflow ID")
    for row in runs.values():
        valid_sha(row["sha"])
        require(w["start"] <= row["created_at"] <= w["end"], "workflow outside window")
    selected_ids = w["queue_verified_ids"]
    require(len(set(selected_ids)) == len(selected_ids), "duplicate queue workflow ID")
    require(set(selected_ids) <= set(runs), "queue workflow missing from snapshot")
    selected = [runs[i] for i in selected_ids]
    queues = []
    for q in m["queues"]:
        valid_repo(q["repository"])
        valid_sha(q["sha"])
        ops = unique(q["operations"], lambda x: x["id"], "operation ID")
        queues.append({"repository": q["repository"], "statuses": counts(v["status"] for v in ops.values())})
    unique(queues, lambda q: q["repository"], "queue repository")
    return {
        "commit_status_scan": len(checks),
        "dot_reports": len(status),
        "dot_report_outcomes": counts(s["state"] for s in status),
        "test_executions": {"passed": sum(p for p, n in totals), "total": sum(n for p, n in totals)},
        "workflow_window": {"start": w["start"], "end": w["end"], "runs": len(runs), "outcomes": counts(r["conclusion"] for r in runs.values()), "unique_shas": len({r["sha"] for r in runs.values()})},
        "queue_workflow_subset": {"runs": len(selected), "outcomes": counts(r["conclusion"] for r in selected), "unique_shas": len({r["sha"] for r in selected})},
        "queue_records": {"repositories": len(queues), "done": sum(q["statuses"].get("done", 0) for q in queues), "total": sum(sum(q["statuses"].values()) for q in queues)},
        "repository_count": len(set([remote["repository"]] + [q["repository"] for q in queues])),
        "queues": queues
    }


def summary_public(m):
    require(m["schema_version"] == 1 and m["kind"] == "public_summary", "unsupported public summary")
    x = m["metrics"]
    require(x["dot_reports"] == sum(x["dot_report_outcomes"].values()), "report total mismatch")
    require(x["commit_status_scan"] >= x["dot_reports"], "report scan mismatch")
    t = x["test_executions"]
    require(0 <= t["passed"] <= t["total"] and t["total"] > 0, "test count mismatch")
    for w in (x["workflow_window"], x["queue_workflow_subset"]):
        require(w["runs"] == sum(w["outcomes"].values()), "workflow count mismatch")
        require(0 <= w["unique_shas"] <= w["runs"], "unique SHA mismatch")
    require(x["queue_workflow_subset"]["runs"] <= x["workflow_window"]["runs"], "bad subset")
    for k, n in x["queue_workflow_subset"]["outcomes"].items():
        require(n <= x["workflow_window"]["outcomes"].get(k, 0), "subset outcome mismatch")
    q = x["queue_records"]
    require(0 <= q["done"] <= q["total"], "queue count mismatch")
    require(q["repositories"] + 1 == x["repository_count"], "repository count mismatch")
    return x


class NoRedirect(urllib.request.HTTPRedirectHandler):
    def redirect_request(self, req, fp, code, msg, headers, newurl):
        return None


def api(path):
    require(path.startswith("/repos/") and not path.startswith("//"), "unexpected API path")
    headers = {"User-Agent": "VIIVERSION-DDS-evidence-verifier", "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28"}
    token = os.environ.get("GITHUB_TOKEN")
    if token:
        headers["Authorization"] = "Bearer " + token
    req = urllib.request.Request("https://api.github.com" + path, headers=headers, method="GET")
    with urllib.request.build_opener(NoRedirect).open(req, timeout=25) as response:
        return json.load(response)


def get_pages(get, path, key=None, max_pages=20, query=None):
    for page in range(1, max_pages + 1):
        q = dict(query or {}, per_page=100, page=page)
        data = get(path + "?" + urllib.parse.urlencode(q))
        rows = data[key] if key else data
        require(isinstance(rows, list), "invalid API collection")
        yield rows
        if len(rows) < 100:
            return
    raise ValueError("pagination limit reached; partial evidence not accepted")


def check_run(get, row):
    repo = valid_repo(row["repository"])
    sha = valid_sha(row["sha"])
    item = get(f"/repos/{repo}/actions/runs/{int(row['id'])}")
    require((item["id"], item["head_sha"], item["conclusion"]) == (row["id"], sha, row["conclusion"]), "run mismatch")


def verify_private(m, get=api):
    metrics = summarize_private(m)
    r = m["remote"]
    repo = valid_repo(r["repository"])
    for row in r["status_checks"]:
        sha = valid_sha(row["sha"])
        found = [dict(id=x["id"], state=x["state"], description=x["description"], created=x["created_at"]) for page in get_pages(get, f"/repos/{repo}/commits/{sha}/statuses") for x in page if x["context"] == CONTEXT]
        require(sorted(found, key=lambda x:x["id"]) == sorted(row["statuses"], key=lambda x:x["id"]), "Dot status snapshot mismatch at " + sha)
    w = r["workflow_window"]
    # Use the exact inclusive UTC window, then independently filter every returned item.
    actual = []
    for page in get_pages(get, f"/repos/{repo}/actions/runs", key="workflow_runs", query={"branch":r["branch"], "created":w["start"]+".."+w["end"]}):
        for x in page:
            if x["head_branch"] == r["branch"] and w["start"] <= x["created_at"] <= w["end"]:
                actual.append(dict(id=x["id"], sha=x["head_sha"], conclusion=x["conclusion"], created_at=x["created_at"]))
    require(unique(actual,lambda x:x["id"],"live workflow") == unique(w["all_runs"],lambda x:x["id"],"snapshot workflow"), "workflow window mismatch")
    for q in m["queues"]:
        repo, sha = valid_repo(q["repository"]), valid_sha(q["sha"])
        data = get(f"/repos/{repo}/contents/QUEUE.json?ref={sha}")
        require(data["encoding"] == "base64", "unsupported queue representation")
        doc = json.loads(base64.b64decode(data["content"], validate=False))
        ops = doc.get("ops", doc.get("operations", doc.get("tasks")))
        normalized = [{"id":o["id"], "status":o["status"], "title":o.get("title",o.get("task"))} for o in ops]
        require(normalized == q["operations"], "queue mismatch at " + sha)
    for row in m["commits"]:
        repo, sha = valid_repo(row["repository"]), valid_sha(row["sha"])
        data = get(f"/repos/{repo}/commits/{sha}")
        require(data["sha"] == sha, "commit mismatch")
        if "file_count" in row:
            require(len(data["files"]) == row["file_count"], "changed file count mismatch")
    for row in m["additional_runs"]:
        check_run(get, row)
    return metrics


def verify_public(m, get=api):
    metrics = summary_public(m)
    for row in m["public_runs"]:
        check_run(get, row)
    return metrics


def main():
    p = argparse.ArgumentParser(description=__doc__)
    p.add_argument("snapshot", type=Path)
    p.add_argument("--live", action="store_true", help="read GitHub API; private snapshot requires existing authorized token")
    args = p.parse_args()
    try:
        m=json.loads(args.snapshot.read_text(encoding="utf-8"))
        public=m.get("kind")=="public_summary"
        result=(verify_public(m) if args.live else summary_public(m)) if public else (verify_private(m) if args.live else summarize_private(m))
        print(json.dumps({"scope": "public arithmetic and public CI only" if public else "restricted internal evidence", "verification": "live GitHub readback" if args.live else "offline snapshot reconciliation (not live verification)", "metrics":result}, indent=2))
    except (ValueError, KeyError, TypeError, OSError, urllib.error.URLError) as exc:
        print(f"Verification incomplete: {type(exc).__name__}: {exc}", file=sys.stderr)
        return 1
    return 0

if __name__ == "__main__":
    sys.exit(main())
