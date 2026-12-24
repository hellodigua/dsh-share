import { readFileSync } from 'node:fs'
import { evaluatePluginCompatibility } from '@deepseek-ai/dsh-app-boot'
import { describe, expect, it } from 'vitest'

const manifest = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'))

describe('DSH installation compatibility', () => {
  it.each([
    '0.3.0-rc.1', '0.3.0-rc.4', '0.3.0', '0.3.1', '0.4.0-alpha.0', '0.4.0-alpha.1', '0.4.0', '0.4.1',
    '0.5.0-alpha.1', '0.5.0-rc.1', '0.5.0', '0.6.0-alpha.1', '0.6.0', '0.99.0',
  ])('admits DSH %s without exemptions', (version) => {
    expect(evaluatePluginCompatibility(manifest, {}, version)).toBeUndefined()
  })

  it.each([
    '0.1.7-rc.2', '0.2.0-rc.2', '0.2.3-alpha.4', '0.3.0-alpha.1', '0.3.0-rc.0',
    '1.0.0-0', '1.0.0-alpha.1', '1.0.0-rc.1', '1.0.0',
  ])('rejects unsupported DSH %s', (version) => {
    expect(evaluatePluginCompatibility(manifest, {}, version)).toMatchObject({
      runtimeVersion: version,
      requirements: { 'engines.dsh': manifest.engines.dsh },
      exempted: false,
    })
  })

  it.each(['0.4.0-alpha.1', '0.5.0-alpha.1', '0.6.0'])('admits DSH %s through peers when engines.dsh is absent', (version) => {
    const { engines, ...withoutEngines } = manifest
    expect(evaluatePluginCompatibility(withoutEngines, {}, version)).toBeUndefined()
  })

  it('reproduces the peer-range rejection reported on DSH 0.3.0-rc.1', () => {
    const { engines, ...withoutEngines } = manifest
    const peerDependencies = Object.fromEntries(Object.entries(manifest.peerDependencies).map(([name, range]) => [
      name, name.startsWith('@deepseek-ai/dsh-') ? '^0.1.7-rc.2 || ^0.2.0-rc.2' : range,
    ]))
    expect(evaluatePluginCompatibility({ ...withoutEngines, peerDependencies }, {}, '0.3.0-rc.1'))
      .toMatchObject({ runtimeVersion: '0.3.0-rc.1', exempted: false })
  })
})
