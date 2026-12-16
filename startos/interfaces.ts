import { i18n } from './i18n'
import { primaryUrl } from './primaryUrl'
import { sdk } from './sdk'
import { relayPort, uiHostId, uiInterfaceId, uiPort } from './utils'

export const setInterfaces = sdk.setupInterfaces(async ({ effects }) => {
  const uiMulti = sdk.MultiHost.of(effects, uiHostId)
  const uiMultiOrigin = await uiMulti.bindPort(uiPort, {
    protocol: 'http',
  })
  const preferredLauncherAddress = await primaryUrl.bestUsable(effects).const()

  const ui = sdk.createInterface(effects, {
    name: 'Web UI',
    id: uiInterfaceId,
    description: 'The web interface of BOLT12 Pay',
    type: 'ui',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
    preferredLauncherAddress,
  })

  const uiReceipt = await uiMultiOrigin.export([ui])
  const relayHost = sdk.MultiHost.of(effects, 'relay')
  const relayOrigin = await relayHost.bindPort(relayPort, { protocol: 'ws' })
  const relay = sdk.createInterface(effects, {
    name: i18n('Integrated Relay'),
    id: 'relay',
    description: i18n('WebSocket endpoint for Nostr Wallet Connect and Zaps'),
    type: 'api',
    masked: false,
    schemeOverride: null,
    username: null,
    path: '',
    query: {},
  })
  return [uiReceipt, await relayOrigin.export([relay])]
})
