// In Apps Script → Project Settings → Script properties, add DISCORD_WEBHOOK_URL.
// Run scheduleDiscordLaunch once. Google will post after about five minutes.
function scheduleDiscordLaunch() {
  const props = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    discordLaunchUrl_(props);
    if (props.getProperty('DISCORD_LAUNCH_STATE')) return;
    if (ScriptApp.getProjectTriggers().some(t => t.getHandlerFunction() === 'postDiscordLaunch')) return;
    ScriptApp.newTrigger('postDiscordLaunch').timeBased().after(5 * 60 * 1000).create();
  } finally {
    lock.releaseLock();
  }
}

function discordLaunchUrl_(props) {
  const url = (props.getProperty('DISCORD_WEBHOOK_URL') || '').trim();
  if (!/^https:\/\/discord\.com\/api\/webhooks\/\d+\/[\w-]+$/.test(url)) {
    throw new Error('Set DISCORD_WEBHOOK_URL to the channel’s copied Discord webhook URL.');
  }
  return url + '?wait=true';
}

function postDiscordLaunch() {
  const props = PropertiesService.getScriptProperties();
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    if (props.getProperty('DISCORD_LAUNCH_STATE')) return;
    const url = discordLaunchUrl_(props);
    // Reserve the send first: a network interruption can happen after Discord accepts it.
    props.setProperty('DISCORD_LAUNCH_STATE', 'CHECK_CHANNEL');
    let response;
    try {
      response = UrlFetchApp.fetch(url, {
        method: 'post', contentType: 'application/json', followRedirects: false,
        muteHttpExceptions: true,
        payload: JSON.stringify({
          content: 'Candle sellers: I made a free 2-minute listing checker. It looks at your title, tags, and missing attributes and gives you a score out of 5. No signup needed: https://akayanofficial-ctrl.github.io/etsy-kit/checker/',
          allowed_mentions: { parse: [] }
        })
      });
    } catch (error) {
      throw new Error('Delivery uncertain. Check the Discord channel before retrying.');
    }
    const status = response.getResponseCode();
    if (status !== 200) throw new Error('Discord returned HTTP ' + status + '. Check the channel before retrying.');
    props.setProperty('DISCORD_LAUNCH_STATE', 'SENT');
  } finally {
    lock.releaseLock();
  }
}
