# System sound acceptance

- Catalog entries have stable IDs, action mappings, duration, format, and license metadata.
- Preview is user-initiated, respects browser audio policy, and has a graceful unsupported-device state.
- Global enable/disable and master volume are respected by every playback path.
- System events can map to a selected sound without duplicating event handling.
- Original WAV source generation is deterministic; release assets are committed and catalog status changes to `ready` only after QA.
- Validate clipping, loudness, duration, mono/stereo compatibility, and no unexpected background playback.
- Host integration must use the existing TIKORA identity/session; this repository owns media and playback primitives only.
