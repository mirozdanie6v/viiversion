import copy,json,unittest
from pathlib import Path
from verify_evidence import summary_public,verify_public
M=json.loads((Path(__file__).parent/"evidence-summary.json").read_text())
class PublicEvidenceTests(unittest.TestCase):
    def test_snapshot(self):
        self.assertEqual(summary_public(M)["test_executions"],{"passed":1122,"total":1124})
    def test_bad_counts(self):
        bad=copy.deepcopy(M);bad["metrics"]["dot_reports"]+=1
        with self.assertRaises(ValueError):summary_public(bad)
    def test_run_contract(self):
        row=M["public_runs"][0]
        self.assertEqual(verify_public(M,lambda _:{"id":row["id"],"head_sha":row["sha"],"conclusion":"success"}),summary_public(M))
    def test_bad_run(self):
        with self.assertRaises(ValueError):verify_public(M,lambda _:{"id":1,"head_sha":"0"*40,"conclusion":"success"})
if __name__=="__main__":unittest.main()
