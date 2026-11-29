# ptfs-navdata

Navigation data for ATC 24 (PTFS): waypoints, VORs, airport positions, runways and ATC frequencies.

## Files

| File | Contents |
|---|---|
| `src/Fixes.ts` | `fixes`: waypoints, VOR/DMEs, VORTACs and TACANs. `airportPositions`: airport positions |
| `src/AirportData.ts` | `airportData`: name, IATA, runways, TWR/GND/CTR frequencies and top-down airports |
| `src/types/Airport.ts` | `Airport` type |

## Coordinates

All `x` / `y` values are in studs, in the same space as `position` from the [24data API](https://24data.ptfs.app) `/acft-data` route, so fixes, airports and live aircraft can be drawn on the same map with no conversion.

- `-x` is west, `-y` is north. On a canvas or SVG (y grows downward) north is already up: `screen = pos * scale + offset`.
- 3307.14286 studs = 1 NM.

## Fixes

`enroute: true` marks fixes shown on the current [enroute chart](https://drive.google.com/file/d/1mlh_JV_3X2vHl8y1gKXN3oNc7gX5IBRM/view). Fixes without it are terminal or procedure fixes, or navaids no longer on the chart.

Navaid `type` follows the enroute chart symbols: `vordme`, `vortac` or `tacan`.

## Stations

Each area control centre (CTR) frequency is listed on the main airport of its area, and `topDowns` lists the other airports that area covers.

| CTR | Airports |
|---|---|
| IRCC | IRFD, IMLR, IGAR, IBLT, ITRC |
| ICCC | ILAR, IPAP, IIAB, IHEN, IBAR |
| IZCC | IZOL, IJAF, ISCM |
| IOCC | ITKO, IDCS, IBRD |
| IPCC | IPPH, ILKL |
| IBCC | IBTH, ISKP |
| IGCC | IKFL, ITEY |
| ISCC | ISAU |

## Known gaps

- IBAR has no position in `airportPositions`.
- Navaids not on the enroute chart (BAR, BTM, CAN, CLR, COC, DEL, DET, DIZ, GOL, HAW, HUT, KIN, KRT, RES, ROM, TRE, VOX) have unverified types and may be decommissioned.
- ACIDS, BRAIN, CROIS, DEATH, DELET, ROBUX and the MCD VORTAC are converted from 24scope's fix data (fit against 132 shared fixes, median error 63 units). Verify in-game when possible.
- GVK, MASEV and FORCE use 24scope's positions, which match the enroute chart. The previous values (shared with AeroNav) were 900 to 2500 units off.
- PFO and HOT differ between 24scope and this dataset, and the enroute chart is too crowded there to tell which is right.

## Contributing

PRs welcome. When changing positions or frequencies, say where the value came from (chart, in-game, 24data).

## License

[CC BY-NC 4.0](LICENSE). Use it in any project, open or closed source, as long as you give credit and do not make money from it. No selling it, no paid apps, no paywalled features built on it.

Credit somewhere users can see it (an about page, credits screen or footer), for example:

> Navigation data from [ptfs-navdata](https://github.com/awdev1/ptfs-navdata), licensed under CC BY-NC 4.0.

For commercial use, ask first.
