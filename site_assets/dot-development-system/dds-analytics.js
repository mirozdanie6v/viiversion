/* VIIVERSION DDS pageviews: canonical pathname only; no account, repo, payment, query or hash. */
(() => {
  if (window.__VV_DDS_PAGEVIEW__ || navigator.globalPrivacyControl === true || navigator.doNotTrack === '1') return;
  const allowed = [
    'https://dds.viiversion.com/',
    'https://viiversion.com/dot-development-system/',
    'https://viiversion.com/en/dot-development-system/'
  ];
  if (!allowed.includes(location.origin+location.pathname)) return;
  window.__VV_DDS_PAGEVIEW__ = true;
  fetch('https://dashboard.viiversion.com/api/collect-dds',{method:'POST',mode:'no-cors',credentials:'omit',referrerPolicy:'no-referrer',keepalive:true,headers:{'content-type':'text/plain;charset=UTF-8'},body:JSON.stringify({eventId:crypto.randomUUID(),path:location.pathname})}).catch(()=>{});
})();
