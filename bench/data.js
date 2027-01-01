window.BENCHMARK_DATA = {
  "lastUpdate": 1798840899248,
  "repoUrl": "https://github.com/slnc/ifchange",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "f53080ce4381fbb0728ad1693c15789174ccbdac",
          "message": "fix: benchmark CI output format for parser\n\n## Why\n`benchmark-action` with `tool: cargo` expects libtest format, not\nCriterion's default output. The benchmark workflow has never passed.\n\n## What\n- Add `--output-format bencher` to emit libtest-compatible output",
          "timestamp": "2026-03-07T08:15:35+01:00",
          "tree_id": "e4cf9badb1ba030c0a226a1bb90e31affb3f8941",
          "url": "https://github.com/slnc/ifchange/commit/f53080ce4381fbb0728ad1693c15789174ccbdac"
        },
        "date": 1772867879510,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 1952263,
            "range": "± 44767",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6042646,
            "range": "± 32801",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 33097780,
            "range": "± 1051678",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 37141299,
            "range": "± 403167",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "86dd078bca9a4ef253952a4663c1bc77de16f8fb",
          "message": "ci: add release-please automation and commitlint enforcement\n\n- Add release-please workflow and config for automated versioning,\n  changelog generation, and Release PR creation\n- Add commitlint workflow to validate PR titles against conventional\n  commit format\n- Add x-release-please-version marker to pypi/pyproject.toml\n- Disable generate_release_notes in release-binaries (release-please\n  handles release notes)\n- Add docs/RELEASE.md documenting the release workflow\n- Narrow IfChange block in README to only guard the language table\n- Include pending README, test refactoring changes",
          "timestamp": "2026-03-07T09:20:43+01:00",
          "tree_id": "5f66db125cff77c457110539bf9b27a7dc4f5d6c",
          "url": "https://github.com/slnc/ifchange/commit/86dd078bca9a4ef253952a4663c1bc77de16f8fb"
        },
        "date": 1772871767302,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2114935,
            "range": "± 9314",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7038470,
            "range": "± 275267",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 35971602,
            "range": "± 1452411",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 58163055,
            "range": "± 416613",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "83a8147f113b0f2eccabc1042a014b192e2f1f40",
          "message": "fix: correct release-please-action pinned SHA",
          "timestamp": "2026-03-07T09:26:32+01:00",
          "tree_id": "c9384fa5dc1cba3e2b8e5e58398136c563a08216",
          "url": "https://github.com/slnc/ifchange/commit/83a8147f113b0f2eccabc1042a014b192e2f1f40"
        },
        "date": 1772872117540,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2109496,
            "range": "± 4188",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7044945,
            "range": "± 53304",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 36189737,
            "range": "± 1356649",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 58684161,
            "range": "± 866085",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "5efb026be02fc3976af9379fb0d4a2c632957a8a",
          "message": "ci: re-trigger release-please",
          "timestamp": "2026-03-07T09:28:36+01:00",
          "tree_id": "c9384fa5dc1cba3e2b8e5e58398136c563a08216",
          "url": "https://github.com/slnc/ifchange/commit/5efb026be02fc3976af9379fb0d4a2c632957a8a"
        },
        "date": 1772872231691,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2023887,
            "range": "± 45603",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 5791646,
            "range": "± 218333",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 32629076,
            "range": "± 507668",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 37577162,
            "range": "± 101210",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "7b48f487100afba04b7e35f62c70dcbff5bc0239",
          "message": "ci: set release-please manifest to 0.0.0 for initial release",
          "timestamp": "2026-03-07T09:32:44+01:00",
          "tree_id": "f92d6cd2e852c0b381b7afb15db045e5db1111ed",
          "url": "https://github.com/slnc/ifchange/commit/7b48f487100afba04b7e35f62c70dcbff5bc0239"
        },
        "date": 1772872471861,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2108655,
            "range": "± 5808",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7039118,
            "range": "± 56998",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37026536,
            "range": "± 1499495",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 60815664,
            "range": "± 1001046",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3bc8ef7138e1fa02ea76ecb5054385ea37c0597b",
          "message": "chore: release ifchange 0.1.0 (#7)",
          "timestamp": "2026-03-07T09:35:56+01:00",
          "tree_id": "eac93fcb5f16a34e66e47c9bbea8a511aa332b5f",
          "url": "https://github.com/slnc/ifchange/commit/3bc8ef7138e1fa02ea76ecb5054385ea37c0597b"
        },
        "date": 1772872663950,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2110725,
            "range": "± 10609",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7018923,
            "range": "± 65054",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 36858331,
            "range": "± 1294051",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 60247679,
            "range": "± 832062",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "20e695f0d0cc511ce8500499fc4cad08bd84f655",
          "message": "ci: reset manifest to 0.0.0 for clean initial release",
          "timestamp": "2026-03-07T09:42:09+01:00",
          "tree_id": "d909bbb08b437559606bc17694ce5e006ccf44d5",
          "url": "https://github.com/slnc/ifchange/commit/20e695f0d0cc511ce8500499fc4cad08bd84f655"
        },
        "date": 1772873051672,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2114214,
            "range": "± 85287",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7032927,
            "range": "± 292778",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 36384262,
            "range": "± 1309885",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 59654602,
            "range": "± 468901",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "860af68fbdd48baed7866002adce016a95304303",
          "message": "feat: initial release of ifchange",
          "timestamp": "2026-03-07T09:43:46+01:00",
          "tree_id": "4872f3460f1cae3bb90653611c6ec4c8269027fb",
          "url": "https://github.com/slnc/ifchange/commit/860af68fbdd48baed7866002adce016a95304303"
        },
        "date": 1772873318992,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2111394,
            "range": "± 62544",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7158866,
            "range": "± 87419",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37877000,
            "range": "± 1142752",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 60786185,
            "range": "± 717259",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f518f768e88f1932c2762337fdab39d0f332ebe3",
          "message": "chore(main): release 0.1.0 (#10)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-07T09:51:07+01:00",
          "tree_id": "10ea106dff07decd29852a32ef233387db1bd540",
          "url": "https://github.com/slnc/ifchange/commit/f518f768e88f1932c2762337fdab39d0f332ebe3"
        },
        "date": 1772873575928,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2110850,
            "range": "± 11238",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7051532,
            "range": "± 336487",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 38576291,
            "range": "± 1707462",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 62027414,
            "range": "± 404876",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "2b3bb38ed02feeb9daf4bb6dd9eec0b3953ed988",
          "message": "ci: chain release-binaries from release-please\n\nGITHUB_TOKEN actions don't trigger other workflows, so the v* tag\ncreated by release-please never triggered release-binaries. Fix by\nhaving release-please call release-binaries via workflow_call when\na release is created.",
          "timestamp": "2026-03-07T09:56:36+01:00",
          "tree_id": "bcda513dc236c123635084c3d7ac5e46d0be518c",
          "url": "https://github.com/slnc/ifchange/commit/2b3bb38ed02feeb9daf4bb6dd9eec0b3953ed988"
        },
        "date": 1772873904032,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2202626,
            "range": "± 28845",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7397559,
            "range": "± 57302",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 38332446,
            "range": "± 1567639",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 70335476,
            "range": "± 655046",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "4a17adb7ac03418ed74debb10d76f0f6db3f9657",
          "message": "fix: configure git identity for tag operations in release workflow",
          "timestamp": "2026-03-07T10:01:22+01:00",
          "tree_id": "a751c795b5430570a68ab6291f764e2c6f2cbb94",
          "url": "https://github.com/slnc/ifchange/commit/4a17adb7ac03418ed74debb10d76f0f6db3f9657"
        },
        "date": 1772874187837,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2111485,
            "range": "± 20940",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7067859,
            "range": "± 39546",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 36750686,
            "range": "± 1278693",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 58986375,
            "range": "± 406853",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "dc0e1f1a4e98ddfd68019a117ecccae42d89c6a7",
          "message": "fix: default installer version channel to latest",
          "timestamp": "2026-03-07T11:43:24+01:00",
          "tree_id": "9485fbe879d1259b4070fe9422e715df4a307fd6",
          "url": "https://github.com/slnc/ifchange/commit/dc0e1f1a4e98ddfd68019a117ecccae42d89c6a7"
        },
        "date": 1772880741512,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2115715,
            "range": "± 8423",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7156878,
            "range": "± 67282",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 38390362,
            "range": "± 1784006",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 60625551,
            "range": "± 786227",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "6792b48493cc156330c822efedb6a11720e1dbcf",
          "message": "ci: update action.yml",
          "timestamp": "2026-03-07T11:55:04+01:00",
          "tree_id": "a9ace8a85da939cc9bdeb17c4190bdd32bfcab57",
          "url": "https://github.com/slnc/ifchange/commit/6792b48493cc156330c822efedb6a11720e1dbcf"
        },
        "date": 1772881010241,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2119763,
            "range": "± 78418",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7054446,
            "range": "± 279322",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 36554125,
            "range": "± 1575393",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 59447464,
            "range": "± 642670",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "97cb88ecd3b7c8110e39d162cbe6f0f02ed991e4",
          "message": "ci: fix release-please",
          "timestamp": "2026-03-07T12:04:12+01:00",
          "tree_id": "06b5d1b7d8a57f5beafae1ae039f2efaf37d2a2a",
          "url": "https://github.com/slnc/ifchange/commit/97cb88ecd3b7c8110e39d162cbe6f0f02ed991e4"
        },
        "date": 1772881562412,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2120774,
            "range": "± 46003",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7206996,
            "range": "± 305807",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 38571923,
            "range": "± 1211293",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 62936909,
            "range": "± 1783074",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "7fea561b4e3c2bfe2a58ddcfd57225be3eb16b77",
          "message": "ci: move benchmark job into test workflow",
          "timestamp": "2026-03-07T12:08:33+01:00",
          "tree_id": "6c0e2250dfd3c8229660199da924a7795f249f42",
          "url": "https://github.com/slnc/ifchange/commit/7fea561b4e3c2bfe2a58ddcfd57225be3eb16b77"
        },
        "date": 1772881914016,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2112701,
            "range": "± 5809",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7022009,
            "range": "± 50171",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 35931026,
            "range": "± 450920",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 58882526,
            "range": "± 472420",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "584112a4819e79fb0118f40a41ec333f8caa3229",
          "message": "fix: avoid direct interpolation of user args in action runner (#12)",
          "timestamp": "2026-03-07T12:43:10+01:00",
          "tree_id": "a87a70204db5a4d106181ed6050f45c46f41b246",
          "url": "https://github.com/slnc/ifchange/commit/584112a4819e79fb0118f40a41ec333f8caa3229"
        },
        "date": 1772883954407,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2110159,
            "range": "± 66883",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7107671,
            "range": "± 434535",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37528956,
            "range": "± 1399038",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 60426113,
            "range": "± 666725",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "ef0e00f826db5d6e86d8626b4bd68b2fe2eee194",
          "message": "ci: consolidate checks into CI workflow",
          "timestamp": "2026-03-07T12:44:39+01:00",
          "tree_id": "142d08a094675d4aa560c47c847183a9079c90f4",
          "url": "https://github.com/slnc/ifchange/commit/ef0e00f826db5d6e86d8626b4bd68b2fe2eee194"
        },
        "date": 1772884045440,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2116391,
            "range": "± 10009",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7055516,
            "range": "± 138680",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37556846,
            "range": "± 1274226",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 61071360,
            "range": "± 1829139",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a32ef6afab4ba4bb5ececfdc5991359d9a814d4a",
          "message": "ci: gate expensive jobs on test matrix (#16)\n\n* fix: pin workflow dependencies to immutable SHAs\n\n* ci: gate expensive jobs on test matrix",
          "timestamp": "2026-03-07T13:05:49+01:00",
          "tree_id": "bc98f7197a9da187c11e7dab1441df767fb52339",
          "url": "https://github.com/slnc/ifchange/commit/a32ef6afab4ba4bb5ececfdc5991359d9a814d4a"
        },
        "date": 1772885337790,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2112414,
            "range": "± 11736",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7105816,
            "range": "± 309709",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37256203,
            "range": "± 1383410",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 60032792,
            "range": "± 654589",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "82c298977e072f7f353cca915ba4864ca4ac6139",
          "message": "fix: use new-file coordinates for removal trigger check\n\nRemoved lines in a unified diff use old-file line numbers, but directive\npositions (if_line, then_line) use new-file coordinates. Merging both\ninto one list caused false positives when lines were removed before an\nIfChange block — their old-file numbers could overlap with the block's\nnew-file range.\n\nTrack removal positions in new-file coordinates (the gap where the\ndeletion occurred) and use a strict lower bound (> if_line) for removals\nvs inclusive (>= if_line) for additions.",
          "timestamp": "2026-03-07T15:18:16+01:00",
          "tree_id": "e9a64ea00b773491d7f54858fc78cd48a6e80385",
          "url": "https://github.com/slnc/ifchange/commit/82c298977e072f7f353cca915ba4864ca4ac6139"
        },
        "date": 1772893341524,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3251611,
            "range": "± 42024",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7523599,
            "range": "± 383622",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 39678745,
            "range": "± 755596",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 58774818,
            "range": "± 952303",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "455f15e6ac58240c9a29ed92986a008fdd1c827f",
          "message": "refactor: merge --debug into --verbose\n\n- Remove `--debug` flag, fold all debug output into `--verbose`\n- Simplify error messages (\"unchanged\" instead of verbose phrases)\n- Add `IFCHANGE_DISABLED` env var to pre-commit hook\n- Add `version` to clap CLI\n\n`--verbose` added very little over default output. `--debug` had all\nthe useful detail. Two levels of verbosity weren't justified — merge\nthem into one.",
          "timestamp": "2026-03-07T15:50:27+01:00",
          "tree_id": "b286ae0fe3383c012386e52d52e131639075e584",
          "url": "https://github.com/slnc/ifchange/commit/455f15e6ac58240c9a29ed92986a008fdd1c827f"
        },
        "date": 1772895226287,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3319591,
            "range": "± 70502",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7397714,
            "range": "± 336275",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 40078618,
            "range": "± 1446589",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 60905544,
            "range": "± 823371",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "46290e6ca4bff98e10bfff973ac11fb11ffb00dc",
          "message": "docs: update table",
          "timestamp": "2026-03-07T15:55:02+01:00",
          "tree_id": "f9ed033e4ca95f96188b05d78d0b8ee66df9fd0e",
          "url": "https://github.com/slnc/ifchange/commit/46290e6ca4bff98e10bfff973ac11fb11ffb00dc"
        },
        "date": 1772895496417,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3248503,
            "range": "± 33352",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7407935,
            "range": "± 57573",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 38878178,
            "range": "± 1224935",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 59175319,
            "range": "± 996771",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "1af31bcb7212079857c980765098e6205b93a19b",
          "message": "refactor: improve lint & scan summary lines\n\n## What\n- Lint summary: lead with files checked, then pairs \"in diff\"\n- Scan summary: `N files walked (M with directives), X directive pairs, Y labels`\n- Color error counts in red, separate from dim header\n- Add label counting to scan phase\n- Add --debug flag, merge verbose/debug output levels\n- Simplify error message format in lint engine\n- Docs cleanups (README, CHANGELOG, RELEASE)\n\n## Verify\n- [ ] `git diff | ifchange -v` from a project directory\n- [ ] `ifchange --no-lint -v` to check scan summary with labels",
          "timestamp": "2026-03-07T16:53:03+01:00",
          "tree_id": "336bbdc96d33e28aa75a6c674a1b314463e88d3e",
          "url": "https://github.com/slnc/ifchange/commit/1af31bcb7212079857c980765098e6205b93a19b"
        },
        "date": 1772898988423,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3479080,
            "range": "± 38210",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7498328,
            "range": "± 64263",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 41103930,
            "range": "± 1553682",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 59330485,
            "range": "± 625827",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "bcb3213941a2cb003e84884ecd00e0c5e5b790c1",
          "message": "fix: print verbose lines before scan summary\n\n## Why\nVerbose output was printed after the summary, burying the\nheader line. Moving it before makes the summary the last thing\nthe user sees.",
          "timestamp": "2026-03-07T17:09:43+01:00",
          "tree_id": "9505443fca6d3939dc5a4460900aa9a49c89c8f4",
          "url": "https://github.com/slnc/ifchange/commit/bcb3213941a2cb003e84884ecd00e0c5e5b790c1"
        },
        "date": 1772900090478,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3483176,
            "range": "± 23387",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7523469,
            "range": "± 62847",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 41223861,
            "range": "± 1342936",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 60805000,
            "range": "± 547079",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "c608220374c892889835a7e7098d905c08b7ff06",
          "message": "chore: update docs and tweak verbose output\n\n## What\n- Update performance table with latest bench numbers (~17ms lint, ~33ms scan)\n- Rename CI workflow test.yml → ci.yml\n- Add blank line before verbose summary headers\n- Fix ARCHITECTURE.md extension count, CONTRIBUTING.md bench command\n\n## Verify / Risk\n- [ ] `just test` passes\n- Cosmetic changes only, no logic risk",
          "timestamp": "2026-03-07T17:22:56+01:00",
          "tree_id": "5d056b3d02d187282d403ea53a6a976fae67ee86",
          "url": "https://github.com/slnc/ifchange/commit/c608220374c892889835a7e7098d905c08b7ff06"
        },
        "date": 1772900826371,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3478425,
            "range": "± 61408",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7475250,
            "range": "± 318653",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 40361023,
            "range": "± 1593706",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 59516235,
            "range": "± 647762",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "7769876451d8f8ff101def833cc4e5b15ae3a4c8",
          "message": "docs: update",
          "timestamp": "2026-03-07T17:35:13+01:00",
          "tree_id": "c3d0263cb9eccf24c0fffbafee29d676f1ebfbe8",
          "url": "https://github.com/slnc/ifchange/commit/7769876451d8f8ff101def833cc4e5b15ae3a4c8"
        },
        "date": 1772901514591,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3493682,
            "range": "± 55109",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7546508,
            "range": "± 326543",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 41637446,
            "range": "± 1191670",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 61451735,
            "range": "± 611512",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "2ef2e004ff435f508faeccd84b60226b25f20409",
          "message": "feat: implements ifchange",
          "timestamp": "2026-03-07T17:38:43+01:00",
          "tree_id": "d975a447a3de4396841c49cd42d99d78ecac1f52",
          "url": "https://github.com/slnc/ifchange/commit/2ef2e004ff435f508faeccd84b60226b25f20409"
        },
        "date": 1772901717447,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3478294,
            "range": "± 68193",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7478114,
            "range": "± 278381",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 38882556,
            "range": "± 1476688",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 58146794,
            "range": "± 360627",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "4c5c289d8191f005e0ba6450d1ef5c72dc4d1922",
          "message": "feat: implements ifchange",
          "timestamp": "2026-03-07T17:44:23+01:00",
          "tree_id": "ab137353e4c27d66dbfeb244fb5bcd28f33bfa1b",
          "url": "https://github.com/slnc/ifchange/commit/4c5c289d8191f005e0ba6450d1ef5c72dc4d1922"
        },
        "date": 1772902047424,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3326008,
            "range": "± 28373",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 5870136,
            "range": "± 198040",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 31290083,
            "range": "± 780679",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 36994689,
            "range": "± 734997",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "2d764b7176c1b043c405a32cfe0cb8af79e5c290",
          "message": "feat: implements ifchange",
          "timestamp": "2026-03-07T17:49:48+01:00",
          "tree_id": "b8ca1af4c0c23e5074c7842e085e63c52db627f3",
          "url": "https://github.com/slnc/ifchange/commit/2d764b7176c1b043c405a32cfe0cb8af79e5c290"
        },
        "date": 1772902380988,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3491964,
            "range": "± 100017",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7410855,
            "range": "± 60373",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 40268290,
            "range": "± 1152167",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 61563648,
            "range": "± 908879",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "311aaee7ab8a3779bba2f58b91daa6836c1523da",
          "message": "feat: implements ifchange",
          "timestamp": "2026-03-07T17:54:52+01:00",
          "tree_id": "b4f7b72cf850f2522374f2b828daf521e48456d0",
          "url": "https://github.com/slnc/ifchange/commit/311aaee7ab8a3779bba2f58b91daa6836c1523da"
        },
        "date": 1772902684261,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3475280,
            "range": "± 97443",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7451432,
            "range": "± 279430",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 39973679,
            "range": "± 1319279",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 60971430,
            "range": "± 904763",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b8ef579701f0f17601f35f03388a2d5cccd0b9b5",
          "message": "chore(main): release 0.1.0 (#18)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-07T18:01:59+01:00",
          "tree_id": "8de2202d7e1135ec1fbf14c129696f89736bd2c3",
          "url": "https://github.com/slnc/ifchange/commit/b8ef579701f0f17601f35f03388a2d5cccd0b9b5"
        },
        "date": 1772903142512,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3478630,
            "range": "± 35164",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7538052,
            "range": "± 51124",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 39467267,
            "range": "± 1133747",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 58949194,
            "range": "± 874483",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "0410dbfbf6a7e5449683c8ae753363f0336dc785",
          "message": "fix: pass client_payload as JSON object in repository dispatch",
          "timestamp": "2026-03-07T18:10:10+01:00",
          "tree_id": "0ab3971e0add5dfa2421e24c9dfa790c14355eec",
          "url": "https://github.com/slnc/ifchange/commit/0410dbfbf6a7e5449683c8ae753363f0336dc785"
        },
        "date": 1772903604911,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3486059,
            "range": "± 13795",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7506673,
            "range": "± 274598",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 40650636,
            "range": "± 1683609",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 59955000,
            "range": "± 383716",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "juan@juanalonso.com",
            "name": "slnc",
            "username": "slnc"
          },
          "distinct": true,
          "id": "9a181a55dd49b73691451e2b3c065776d6123468",
          "message": "fix: decouple publish from provenance to prevent cascading failures",
          "timestamp": "2026-03-07T18:19:40+01:00",
          "tree_id": "d6cb27a6596d82c4f570483e835d74103b2a4297",
          "url": "https://github.com/slnc/ifchange/commit/9a181a55dd49b73691451e2b3c065776d6123468"
        },
        "date": 1772904167085,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3483858,
            "range": "± 58035",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7594656,
            "range": "± 537887",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 42212631,
            "range": "± 2006476",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 59496711,
            "range": "± 1150052",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "7509c48c0d6aecc9ea74907aa4495a68d3673bfe",
          "message": "chore: rename npm package to @slnc/ifchange scoped package (#20)",
          "timestamp": "2026-03-07T20:15:45+01:00",
          "tree_id": "28518e895228faae3ecc70bc7fc656e9ba980864",
          "url": "https://github.com/slnc/ifchange/commit/7509c48c0d6aecc9ea74907aa4495a68d3673bfe"
        },
        "date": 1772911145235,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3514226,
            "range": "± 95425",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 8220463,
            "range": "± 1238346",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 44023661,
            "range": "± 1829873",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 62215986,
            "range": "± 2671256",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bb485382ef859b87545c0a349df3a8d0fd01bce2",
          "message": "feat: add repo-root-relative paths support in ThenChange (#21)\n\n* feat: repo-root-relative paths in ThenChange\n\n`ThenChange(/src/api.py)` didn't work — the leading `/` was treated as\nfilesystem-absolute, never matching any diff path.\n\n- Leading `/` in ThenChange targets now resolves from the repo root\n- CLI detects repo root (`.git`, `.hg`, `.jj`, `.svn`, `.pijul`, `.fossil`) and chdirs to it at startup\n- File args resolved to absolute paths before chdir to avoid breakage\n- Path traversal (`/../../etc/passwd`) clamped — can't escape repo root\n- Docs: new \"Absolute paths\" section in README, \"Path Resolution\" table in DIRECTIVES.md\n\n- [ ] `cargo test` — 16 new integration tests, 13 new unit tests\n- chdir at startup could affect plugins/hooks that depend on CWD\n\n* fix: address PR review comments\n\n## Why\nPR #21 had several correctness issues flagged by reviewers.\n\n## What\n- Restore original CWD after chdir to repo root in `cli::run`\n- Propagate `set_current_dir` failures instead of ignoring them\n- Fix Fossil SCM markers (`.fslckout`/`_FOSSIL_` instead of `.fossil`)\n- Strip all leading slashes in repo-relative paths (`//src` → `src`)\n- Fix `synchronize` typo in CI commitlint trigger\n- Strengthen test assertions\n\n* chore: commit unstaged changes\n\n* chore: commit remaining unstaged change\n\n* test: cover repo-root resolution branches\n\n* chore: loosen .githooks/commit-msg\n\n* test: fix macos canonicalization\n\n* test: fix repo root test on Windows\n\n## Why\n`std::fs::canonicalize` adds a `\\\\?\\` prefix on Windows that\n`current_dir()` does not, causing a path mismatch assertion failure.\n\n## What\n- Use `dunce::canonicalize` to resolve symlinks without the `\\\\?\\` prefix\n- Added `dunce` as a dev-dependency\n\n## Verify / Risk\n- [ ] CI passes on all platforms (linux, macos, windows)",
          "timestamp": "2026-03-10T20:42:48+01:00",
          "tree_id": "8280b09cab67f2e54c754fa1d22bcac8139fa69a",
          "url": "https://github.com/slnc/ifchange/commit/bb485382ef859b87545c0a349df3a8d0fd01bce2"
        },
        "date": 1773171984473,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3311790,
            "range": "± 66243",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7340097,
            "range": "± 521449",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 39042537,
            "range": "± 1382592",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 59491307,
            "range": "± 744165",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "090cf317299ac466cefbf34713cf7ef48d2e216b",
          "message": "deps: update dependency node to v24 (#23)",
          "timestamp": "2026-03-10T19:49:51Z",
          "tree_id": "df08c26265bab654aa3694cbd0c1c07634f97248",
          "url": "https://github.com/slnc/ifchange/commit/090cf317299ac466cefbf34713cf7ef48d2e216b"
        },
        "date": 1773172435730,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3314496,
            "range": "± 94944",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7368615,
            "range": "± 268549",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 38377184,
            "range": "± 1073141",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 59239888,
            "range": "± 653138",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4db11bea7907907dc3c2ee2cf8adb4185d4d23d6",
          "message": "deps: update all non-security dependencies (#22)\n\n* chore(deps): update all non-security dependencies\n\n* ci: set explicit rust toolchain for dtolnay action\n\n---------\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>\nCo-authored-by: slnc <69429+slnc@users.noreply.github.com>\nCo-authored-by: slnc <juan@juanalonso.com>",
          "timestamp": "2026-03-10T20:01:48Z",
          "tree_id": "121970c745236f70cb1c81248bbae7fb4b1ececf",
          "url": "https://github.com/slnc/ifchange/commit/4db11bea7907907dc3c2ee2cf8adb4185d4d23d6"
        },
        "date": 1773173154717,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3324043,
            "range": "± 14328",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7516552,
            "range": "± 166837",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 41704265,
            "range": "± 1730770",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 61868284,
            "range": "± 1012174",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27ba06e92e7bd0901fb799881be71b82923dbd2e",
          "message": "chore(main): release 0.2.0 (#19)\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>\nCo-authored-by: slnc <69429+slnc@users.noreply.github.com>",
          "timestamp": "2026-03-10T20:08:18Z",
          "tree_id": "9f7e4ae3a3a2e128ead7e1047d68ed289ffbba8a",
          "url": "https://github.com/slnc/ifchange/commit/27ba06e92e7bd0901fb799881be71b82923dbd2e"
        },
        "date": 1773173501573,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3382767,
            "range": "± 79460",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7425671,
            "range": "± 384804",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 39054821,
            "range": "± 1226236",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 59704244,
            "range": "± 567444",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c644f07580004e0032c5ca6211c210c226118c89",
          "message": "ci: resolve release tag from dispatch payload (#24)\n\n* fix: resolve release tag from dispatch payload instead of github.ref_name\n\nrepository_dispatch events always set github.ref_name to \"main\", not the\nrelease tag. This caused publish-npm, publish-pypi, and publish-crate to\nfail because they received \"main\" as the version string.\n\nAdd a resolve-tag job that extracts the tag from client_payload.tag for\nrepository_dispatch events, with a guard against accidentally releasing\nwith \"main\" as the version.\n\n* refactor: use RELEASE_TAG env var consistently in publish jobs\n\nUse env block pattern for publish-npm and publish-pypi jobs, consistent\nwith build and update-action-tag jobs.\n\n* fix: prevent script injection in resolve-tag step\n\nPass github.event.client_payload.tag through env var instead of direct\n${{ }} interpolation to prevent shell injection from untrusted dispatch\npayloads.",
          "timestamp": "2026-03-11T05:10:13+01:00",
          "tree_id": "9b736d222a975051bb3cd653ba23beb9b48e6f37",
          "url": "https://github.com/slnc/ifchange/commit/c644f07580004e0032c5ca6211c210c226118c89"
        },
        "date": 1773202426070,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3250495,
            "range": "± 16005",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6420788,
            "range": "± 248457",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 36297261,
            "range": "± 1075785",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 38099304,
            "range": "± 263823",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b6b314bbe5e243a28b743dd67b2db30a1bfdb1fb",
          "message": "fix: exclude directive lines from co-change trigger range (#25)\n\n## Why\nChanging only IfChange/ThenChange directives (e.g. updating a target\npath or adding a label) falsely triggered the co-change check, forcing\nusers to make meaningless edits to target files.\n\n## What\n- Additions on directive lines (`if_line`, `then_line`) are now excluded\nfrom the trigger range\n- Removals at `then_line` are only counted as content changes when\nThenChange is not being replaced\n- 12 new edge-case tests for directive-only changes\n- 4 existing tests updated to use actual content changes instead of\nrelying on the buggy behavior\n\n## Verify / Risk\n- [x] `cargo test` — 245 tests pass\n- Low risk: only narrows what counts as a trigger; real content changes\nare unaffected",
          "timestamp": "2026-03-15T11:03:30+01:00",
          "tree_id": "52409ab2b9aa4398a60e187a75beab9f714c3029",
          "url": "https://github.com/slnc/ifchange/commit/b6b314bbe5e243a28b743dd67b2db30a1bfdb1fb"
        },
        "date": 1773569217337,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4291804,
            "range": "± 67221",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7498384,
            "range": "± 63444",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 39812785,
            "range": "± 1495858",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 61865307,
            "range": "± 1755192",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "41898282+github-actions[bot]@users.noreply.github.com",
            "name": "github-actions[bot]",
            "username": "github-actions[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "648f920060f1cdafa87d6859d4f62468b51d8b29",
          "message": "chore(main): release 0.2.1 (#26)\n\n:robot: I have created a release *beep* *boop*\n---\n\n\n## [0.2.1](https://github.com/slnc/ifchange/compare/v0.2.0...v0.2.1)\n(2026-03-15)\n\n\n### Bug Fixes\n\n* exclude directive lines from co-change trigger range\n([#25](https://github.com/slnc/ifchange/issues/25))\n([b6b314b](https://github.com/slnc/ifchange/commit/b6b314bbe5e243a28b743dd67b2db30a1bfdb1fb))\n\n---\nThis PR was generated with [Release\nPlease](https://github.com/googleapis/release-please). See\n[documentation](https://github.com/googleapis/release-please#release-please).\n\nCo-authored-by: github-actions[bot] <41898282+github-actions[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-15T10:36:37Z",
          "tree_id": "85124d5513003fe8a1a2dbe0f61336dd26605bbd",
          "url": "https://github.com/slnc/ifchange/commit/648f920060f1cdafa87d6859d4f62468b51d8b29"
        },
        "date": 1773571193014,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4360794,
            "range": "± 54620",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7539674,
            "range": "± 357003",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 40724566,
            "range": "± 1586265",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 61216269,
            "range": "± 302888",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "55686c86234007bf1be0e8c6fe21fee596a49006",
          "message": "docs: include README in PyPI and npm packages (#27)\n\n## Why\nPyPI and npm package pages are empty because neither package includes\nthe project README.\n\n## What\n- Add `readme` field to `pypi/pyproject.toml` pointing to root README\n- Copy root README into `npm/` before publish in CI workflow\n\n## Verify\n- [ ] Next release publishes with README visible on both package pages",
          "timestamp": "2026-03-16T14:20:44+01:00",
          "tree_id": "cdd752f7223aefeec7ffac7f4587c5f50f99e020",
          "url": "https://github.com/slnc/ifchange/commit/55686c86234007bf1be0e8c6fe21fee596a49006"
        },
        "date": 1773667449053,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4299772,
            "range": "± 75473",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7505021,
            "range": "± 271347",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37050463,
            "range": "± 1463108",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 58224789,
            "range": "± 481172",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "aac4af8efd377e72c638d98773a542b3299acc8a",
          "message": "fix: platform-specific npm packages for binary distribution (#33)\n\n## Why\nThe `postinstall` script downloads binaries from GitHub releases at\n`yarn install` time. GitHub `ETIMEDOUT` on CI runners causes\nintermittent install failures that block entire CI pipelines.\n\n## What\n- Replace postinstall GitHub download with platform-specific npm\npackages (same pattern as biome/esbuild/swc)\n- 5 platform packages:\n`@slnc/ifchange-{linux-x64,linux-arm64,darwin-x64,darwin-arm64,win32-x64}`\n- Each declares `os`, `cpu`, `libc`, `files`, and `preferUnplugged`\nconstraints\n- Binaries come from the npm registry alongside all other packages (no\nseparate GitHub download)\n- Thin `bin/ifchange` resolver script with `IFCHANGE_BINARY` env\noverride\n- Release workflow: idempotent publish + registry propagation check\nbefore main package\n\n## Verify / Risk\n- [x] 55 Node.js tests pass (package consistency, resolver, signal\nhandling, e2e)\n- [x] Workflow YAML validated\n- [ ] First release will publish 5 new `@slnc/*` packages to npm\n\n## Other notes\n- Consumers on `^0.2.x` will get this on next install; resolver\ngracefully errors if platform package is missing\n- Yarn PnP: `preferUnplugged: true` ensures binary is extracted from zip\n- Partial publish recovery: idempotent publish step allows workflow\nre-runs",
          "timestamp": "2026-03-21T08:54:34+01:00",
          "tree_id": "b5a6ad5124eb0cd1273703edcc0e683593ddfcb2",
          "url": "https://github.com/slnc/ifchange/commit/aac4af8efd377e72c638d98773a542b3299acc8a"
        },
        "date": 1774079972075,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4266718,
            "range": "± 45710",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7655310,
            "range": "± 335470",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 39982680,
            "range": "± 1615777",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 60310546,
            "range": "± 1121857",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "8bcb8bf3e37be058dd861551a745712db3fc8c04",
          "message": "feat: add go.mod support (#30)\n\n## Summary\n- Add `go.mod` as a recognized special filename with `//` line-only\ncomment support\n- Include README in PyPI and npm packages\n\n## What\n- Handle `go.mod` in `effective_extension()` (same pattern as\nDockerfile)\n- Add to `C_LINE_ONLY_EXTS` so only `//` comments are recognized (no `/*\n*/`)\n- Update README supported-languages special files list\n- Copy README into pypi/ for PyPI package distribution\n- Remove `go.sum` support: go.sum files don't support comments\n\n## Test plan\n- [x] Unit tests for comment extraction, directive parsing,\neffective_extension\n- [x] Full test suite passes (146 unit + 115 integration)\n- [x] `cargo fmt` + `cargo clippy` clean",
          "timestamp": "2026-03-21T09:22:53+01:00",
          "tree_id": "6c3d5d08be0cc127f7acb70512eed642cf541f85",
          "url": "https://github.com/slnc/ifchange/commit/8bcb8bf3e37be058dd861551a745712db3fc8c04"
        },
        "date": 1774081582483,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4423359,
            "range": "± 27495",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7486070,
            "range": "± 46336",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37148729,
            "range": "± 1649810",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 58769540,
            "range": "± 377806",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "af149f581ecce4cdf63263fe871789890cd3039e",
          "message": "feat: support multi-line ThenChange (#31)\n\n## Why\nMulti-line `LINT.ThenChange(` spanning consecutive single-line comments\nonly worked with bracket syntax `[...]`. Users want the bracket-free\nstyle:\n```\n// LINT.ThenChange(\n//   'apps/marketplace/app.config.ts#version',\n//   'apps/marketplace/public/version.json',\n//   'apps/marketplace/package.json',\n// )\n```\n\n## What\n- Add fallback path in multi-line accumulation to parse bracket-free\nquoted/unquoted targets via `parse_array_targets`\n- Fix off-by-one in `comment_idx` advancement that skipped directives\nimmediately following a multi-line block\n- Add 15 unit tests covering `//`, `#`, `--` comments, mixed quotes,\nsingle target, close-on-same-line, unclosed errors, and regression for\nexisting bracket syntax\n- Add 4 integration tests for lint engine behavior with multi-line\nThenChange\n\n## Verify\n- [x] All 236 tests pass\n- [x] `just perf` shows no regressions\n- [x] `just check_fix` passes (fmt + clippy clean)",
          "timestamp": "2026-03-21T09:58:37+01:00",
          "tree_id": "9621f6d4cb8aec5ddb4ff534a061c6d9ab0d842c",
          "url": "https://github.com/slnc/ifchange/commit/af149f581ecce4cdf63263fe871789890cd3039e"
        },
        "date": 1774083711747,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4252579,
            "range": "± 44451",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7559566,
            "range": "± 61651",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37631872,
            "range": "± 1963306",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 58865037,
            "range": "± 416719",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "685adddea6dfb57cf6abbc1bf75a6fddd247aedb",
          "message": "feat: validate ThenChange targets and support directory targets (#32)\n\n## Why\nThenChange target files were never validated during scan, so dangling\nreferences (after renames/deletes) went undetected. Additionally,\ndirectory targets like `ThenChange(lib/)` silently passed `.exists()`\nchecks but produced no useful enforcement.\n\n## What\n\n### Validate ThenChange targets exist during scan\n- Resolve each ThenChange target path and report an error if the file is\nmissing\n- Handle both relative and repo-root-absolute (`/`) target paths\n- Bare directories without trailing `/` produce an error with a\nsuggestion\n- Extract `validate_thenchange_targets` helper for clarity\n\n### Support ThenChange directory targets\n- Trailing slash convention (like `.gitignore`): `ThenChange(lib/)` =\ndirectory target\n- Lint mode: prefix-matches changed files against dir path (recursive)\n- Scan mode: validates directory exists, rejects bare dirs without `/`\n- Labels rejected for directory targets (`ThenChange(lib/#label)` is an\nerror)\n- Deleted directory targets error (consistent with deleted file targets)\n- Mixed targets supported: `ThenChange(lib/, config.py)`\n\n### Fix scan repo root resolution for remote `-s` paths\n- When `-s /abs/path` is used, discover repo root from the scan target\ninstead of the launcher CWD\n- Fixes absolute ThenChange targets resolving against the wrong repo\n\n### Other\n- Add pre-commit scenario test for deleted target files\n- Update README with directory target syntax and rules\n\n## Verify / Risk\n- [x] 306 tests pass (42 new)\n- [x] No performance regression (benchmarks unchanged)\n- [x] `cargo fmt` + `cargo clippy` clean\n- Low risk: scan validation is additive; directory targets are a new\nsyntax",
          "timestamp": "2026-03-21T11:30:06+01:00",
          "tree_id": "9ef65956d32977d32e88f1252cfafae899d38bd5",
          "url": "https://github.com/slnc/ifchange/commit/685adddea6dfb57cf6abbc1bf75a6fddd247aedb"
        },
        "date": 1774089242076,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4179369,
            "range": "± 90327",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7573661,
            "range": "± 322128",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37280261,
            "range": "± 1692468",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 57749469,
            "range": "± 1310528",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "c28d832556c19ff8d2ec3ef2da396210096b8e4c",
          "message": "fix: scan validates pairing, labels, and orphans (#36)\n\n## Why\nScan mode only checked for parse errors, duplicate labels, and missing\ntarget files. Orphan directives, missing labels in targets, and\nself-reference label errors went undetected until lint time.\n\n## What\n- Add `validate_directive_pairing` to detect orphan IfChange/ThenChange\nand consecutive IfChange without intervening ThenChange\n- Scan now validates that referenced labels exist in target files\n- Scan validates self-reference labels (`#label`) exist in the same file\n- Lint test helpers (`run_lint`, `run_lint_stdin`) pass `--no-scan` to\nisolate lint tests from scan-phase side effects\n- 16 new integration tests covering all identified gaps\n\n## Verify\n- [x] `just test`: 322 passed (vs 306 on origin/main), 0 failed\n- [x] `just check`: fmt + clippy clean",
          "timestamp": "2026-03-21T14:12:45+01:00",
          "tree_id": "39d0d0ebdb5a81522a852e01c06cf3854eb61724",
          "url": "https://github.com/slnc/ifchange/commit/c28d832556c19ff8d2ec3ef2da396210096b8e4c"
        },
        "date": 1774098951286,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4394936,
            "range": "± 98187",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6441828,
            "range": "± 283989",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37469367,
            "range": "± 979568",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 37685623,
            "range": "± 1094225",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "9bc38783b8d50647084110d8b6eb09dbba1a0de2",
          "message": "chore(main): release 0.3.0 (#35)\n\n## [0.3.0](https://github.com/slnc/ifchange/compare/v0.2.1...v0.3.0)\n(2026-03-21)\n\n\n### Features\n\n* add go.mod support ([#30](https://github.com/slnc/ifchange/issues/30))\n([8bcb8bf](https://github.com/slnc/ifchange/commit/8bcb8bf3e37be058dd861551a745712db3fc8c04))\n* support multi-line ThenChange\n([#31](https://github.com/slnc/ifchange/issues/31))\n([af149f5](https://github.com/slnc/ifchange/commit/af149f581ecce4cdf63263fe871789890cd3039e))\n* validate ThenChange targets and support directory targets\n([#32](https://github.com/slnc/ifchange/issues/32))\n([685addd](https://github.com/slnc/ifchange/commit/685adddea6dfb57cf6abbc1bf75a6fddd247aedb))\n\n\n### Bug Fixes\n\n* platform-specific npm packages for binary distribution\n([#33](https://github.com/slnc/ifchange/issues/33))\n([aac4af8](https://github.com/slnc/ifchange/commit/aac4af8efd377e72c638d98773a542b3299acc8a))\n* scan validates pairing, labels, and orphans\n([#36](https://github.com/slnc/ifchange/issues/36))\n([c28d832](https://github.com/slnc/ifchange/commit/c28d832556c19ff8d2ec3ef2da396210096b8e4c))\n\n---\nThis PR was generated with [Release\nPlease](https://github.com/googleapis/release-please). See\n[documentation](https://github.com/googleapis/release-please#release-please).\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-21T14:28:08+01:00",
          "tree_id": "16342c3f2c165cc43aca8d715a6dd40ab63c106e",
          "url": "https://github.com/slnc/ifchange/commit/9bc38783b8d50647084110d8b6eb09dbba1a0de2"
        },
        "date": 1774099895139,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4288129,
            "range": "± 41636",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7952407,
            "range": "± 410322",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 41847883,
            "range": "± 1723048",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 62628898,
            "range": "± 348942",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0430ff258abc9762230705ea606c626d7036866d",
          "message": "refactor: clean up tests + stop doing redundant CI runs (#37)\n\n## Why\nCI runs on push to main duplicate the PR checks, wasting resources.\n\n## What\n- Remove `push` trigger from `ci.yml` (PR-only now)\n- Extract benchmark publish and sonarqube main-branch scan into new\n`post-merge.yml`\n- Simplify `if` conditions now that push events are gone\n- Drop unnecessary permissions from PR benchmark job\n- Point release-please trigger to `Post-merge` workflow\n\n## Verify\n- [x] CI passes on this PR\n- [ ] After merge, `post-merge.yml` runs benchmark publish + sonarqube\n- [ ] After merge, release-please triggers from `Post-merge` workflow",
          "timestamp": "2026-03-21T17:19:09+01:00",
          "tree_id": "46702a928e537583f000213c133263e518857e72",
          "url": "https://github.com/slnc/ifchange/commit/0430ff258abc9762230705ea606c626d7036866d"
        },
        "date": 1774110066955,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4474825,
            "range": "± 27549",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7609050,
            "range": "± 38229",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 39184663,
            "range": "± 1377763",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 60658555,
            "range": "± 1103919",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "86e6e598c7b3e989b821e0d36cca6a39524fe407",
          "message": "chore(deps): update all non-security dependencies (#38)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change | Pending |\n|---|---|---|---|---|\n| [Swatinem/rust-cache](https://redirect.github.com/Swatinem/rust-cache)\n([changelog](https://redirect.github.com/Swatinem/rust-cache/compare/c19371144df3bb44fab255c43d04cbc2ab54d1c4..e18b497796c12c097a38f9edb9d0641fb99eee32))\n| action | digest | `c193711` → `e18b497` | |\n| [clap](https://redirect.github.com/clap-rs/clap) | dependencies |\nminor | `4.5.60` → `4.6.0` | |\n|\n[codecov/codecov-action](https://redirect.github.com/codecov/codecov-action)\n([changelog](https://redirect.github.com/codecov/codecov-action/compare/1af58845a975a7985b0beb0cbe6fbbb71a41dbad..75cd11691c0faa626561e295848008c8a7dddffe))\n| action | digest | `1af5884` → `75cd116` | |\n|\n[dtolnay/rust-toolchain](https://redirect.github.com/dtolnay/rust-toolchain)\n| action | digest | `efa25f7` → `29eef33` | |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | patch | `v46.1.5` → `v46.1.6` | `v46.1.7` |\n| [rstest](https://redirect.github.com/la10736/rstest) |\ndev-dependencies | minor | `0.24` → `0.26` | |\n|\n[rust-lang/crates-io-auth-action](https://redirect.github.com/rust-lang/crates-io-auth-action)\n| action | patch | `v1.0.3` → `v1.0.4` | |\n|\n[sigstore/cosign-installer](https://redirect.github.com/sigstore/cosign-installer)\n| action | patch | `v4.1.0` → `v4.1.1` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n| action | digest | `a7e592b` → `c92986c` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n| action | digest | `a7e592b` → `af0933f` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n| action | digest | `a7e592b` → `be536a1` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n| action | digest | `a7e592b` → `2205112` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n| action | digest | `a7e592b` → `2ab0b06` | |\n| [tempfile](https://stebalien.com/projects/tempfile-rs/)\n([source](https://redirect.github.com/Stebalien/tempfile)) |\ndev-dependencies | minor | `3.26.0` → `3.27.0` | |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>clap-rs/clap (clap)</summary>\n\n###\n[`v4.6.0`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#460---2026-03-12)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.5.61...v4.6.0)\n\n##### Compatibility\n\n- Update MSRV to 1.85\n\n###\n[`v4.5.61`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#4561---2026-03-12)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.5.60...v4.5.61)\n\n##### Internal\n\n- Update dependencies\n\n</details>\n\n<details>\n<summary>renovatebot/github-action (renovatebot/github-action)</summary>\n\n###\n[`v46.1.6`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.6)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.5...v46.1.6)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.5\n([f73dab3](https://redirect.github.com/renovatebot/github-action/commit/f73dab362b50de913592fbc629e60358fb20189a))\n\n##### Miscellaneous Chores\n\n- **deps:** update actions/cache action to v5.0.4\n([5d78527](https://redirect.github.com/renovatebot/github-action/commit/5d785279ab3b77c0332cc94f632be0ab6304a25b))\n- **deps:** update commitlint monorepo to v20.4.4\n([797b143](https://redirect.github.com/renovatebot/github-action/commit/797b1434a8740960b925aa73e0594ef2ad81bf0a))\n- **deps:** update commitlint monorepo to v20.5.0\n([1f1c4d0](https://redirect.github.com/renovatebot/github-action/commit/1f1c4d0325b8fa8417e67faba7545c988789725e))\n- **deps:** update dependency esbuild to v0.27.4\n([f5e1677](https://redirect.github.com/renovatebot/github-action/commit/f5e1677a888c5ac11e512e28059979cf5b1769df))\n- **deps:** update dependency lint-staged to v16.3.3\n([a40b316](https://redirect.github.com/renovatebot/github-action/commit/a40b31673d1d53672f7cf3e5dcd053ab15361d00))\n- **deps:** update dependency lint-staged to v16.3.4\n([db5bf53](https://redirect.github.com/renovatebot/github-action/commit/db5bf53077b38b60039f82ed2424f77e1b85fff7))\n- **deps:** update dependency lint-staged to v16.4.0\n([24e6832](https://redirect.github.com/renovatebot/github-action/commit/24e6832a0e1a72db47a60c51231b5816da564745))\n- **deps:** update dependency typescript-eslint to v8.57.0\n([5c3cd2d](https://redirect.github.com/renovatebot/github-action/commit/5c3cd2d069fe625dd1d6430adc1fdb22fd1fa37d))\n- **deps:** update pnpm to v10.32.0\n([f8ce6e7](https://redirect.github.com/renovatebot/github-action/commit/f8ce6e7946c9300a8f19df4aa8ece07d3c4327de))\n- **deps:** update pnpm to v10.32.1\n([75912db](https://redirect.github.com/renovatebot/github-action/commit/75912db4646e8d56249b8ab9f0c28c518cf6fb4d))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([f21c5d7](https://redirect.github.com/renovatebot/github-action/commit/f21c5d739ee5f458e5f4415042ab5e962fda3ac1))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.76.3\n([c2bf9c6](https://redirect.github.com/renovatebot/github-action/commit/c2bf9c6a4ab438b904cfb7d066501d5da61f2f88))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.76.4\n([85642ee](https://redirect.github.com/renovatebot/github-action/commit/85642eefff81c01d8bb260dd60b885654c8591ba))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.76.5\n([5455749](https://redirect.github.com/renovatebot/github-action/commit/5455749f783c665462187f25d268f9595f777c94))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.77.0\n([85690d1](https://redirect.github.com/renovatebot/github-action/commit/85690d1bd26d70719be880186f7955e5e6011ae6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.77.2\n([ac501fb](https://redirect.github.com/renovatebot/github-action/commit/ac501fb1e4e6b5bd571c41a34b353e332e69fcc8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.77.3\n([0ef243b](https://redirect.github.com/renovatebot/github-action/commit/0ef243bf6fc5099de9c92f0b62393cd513032ffb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.77.7\n([c8dff7c](https://redirect.github.com/renovatebot/github-action/commit/c8dff7c136c705caaad71e00d4f5590680d282cb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.77.8\n([79f4351](https://redirect.github.com/renovatebot/github-action/commit/79f43511d36fad5d0ceaa7168ef9fb68d341f090))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.78.0\n([8235b3d](https://redirect.github.com/renovatebot/github-action/commit/8235b3d65ea121d767efd73b2a0c9cf36861996f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.80.0\n([d443207](https://redirect.github.com/renovatebot/github-action/commit/d4432070f48d9311c9b7eeabd3a263780e83e597))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.82.0\n([a397fd4](https://redirect.github.com/renovatebot/github-action/commit/a397fd48db962f4b1d03ef095c4610a052253e2f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.83.0\n([c026742](https://redirect.github.com/renovatebot/github-action/commit/c026742984bd484f00804c91c57bb0a31e3b0c76))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.83.1\n([2efa726](https://redirect.github.com/renovatebot/github-action/commit/2efa7267f125b2c5f1ec9a5a05f1a75a21d71403))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.84.0\n([c7f12c5](https://redirect.github.com/renovatebot/github-action/commit/c7f12c5f94ce13bf1fcdc7b8bd189db51dbdbea6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.84.1\n([d9cd99e](https://redirect.github.com/renovatebot/github-action/commit/d9cd99e12b5a66ddbe3ff9c92b74438b10a4fc52))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.84.2\n([72d5379](https://redirect.github.com/renovatebot/github-action/commit/72d5379cc600b3fc69dde90d8456b4c171a55e82))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.85.0\n([12252d0](https://redirect.github.com/renovatebot/github-action/commit/12252d0ffb7a0904d44a01bada897b3f0c26cb07))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.86.0\n([6bf1d8f](https://redirect.github.com/renovatebot/github-action/commit/6bf1d8f3aa24a079d3bb0b20246a977ad4c661f4))\n\n</details>\n\n<details>\n<summary>la10736/rstest (rstest)</summary>\n\n###\n[`v0.26.1`](https://redirect.github.com/la10736/rstest/blob/HEAD/CHANGELOG.md#0261-2025727)\n\n[Compare\nSource](https://redirect.github.com/la10736/rstest/compare/v0.26.0...v0.26.1)\n\n##### Fixed\n\n- Docs\n\n###\n[`v0.26.0`](https://redirect.github.com/la10736/rstest/blob/HEAD/CHANGELOG.md#0260-2025726)\n\n[Compare\nSource](https://redirect.github.com/la10736/rstest/compare/v0.25.0...v0.26.0)\n\n##### Changed\n\n- The `#[files(...)]` attribute now ignores matched directory paths by\ndefault.\nSee [#&#8203;306](https://redirect.github.com/la10736/rstest/pull/306)\nthanks to [@&#8203;Obito-git](https://redirect.github.com/Obito-git).\n\n##### Add\n\n- Introduced the `#[dirs]` attribute, which can be used with\n`#[files(...)]` to explicitly include directory paths.\nSee [#&#8203;306](https://redirect.github.com/la10736/rstest/pull/306)\nthanks to [@&#8203;Obito-git](https://redirect.github.com/Obito-git).\n- The CI now runs builds and tests on Windows, as well.\n- `#[test_attr]` to define test attribute explicit and also enable the\nuse of\n  `#[macro_rules_attribute::apply(<macro>)]`: naw also `smol` works. See\n  [#&#8203;303](https://redirect.github.com/la10736/rstest/pull/303)\n  [#&#8203;311](https://redirect.github.com/la10736/rstest/pull/311)\n  [#&#8203;315](https://redirect.github.com/la10736/rstest/pull/315)\nthanks to [@&#8203;coriolinus](https://redirect.github.com/coriolinus).\n\n##### Fixed\n\n- Removed unsued trait and impl spotted out on `1.89.0-nightly`\n- Add missed tests about ignore attribute's args in `rstest` expansion.\n  See [#&#8203;313](https://redirect.github.com/la10736/rstest/pull/313)\n- The `#[files(...)]` attribute now works reliably on Windows.\n- Now global attributes can go everywhere in the list also where case is\nused\n\n###\n[`v0.25.0`](https://redirect.github.com/la10736/rstest/blob/HEAD/CHANGELOG.md#0250-202532)\n\n[Compare\nSource](https://redirect.github.com/la10736/rstest/compare/v0.24.0...v0.25.0)\n\n##### Changed\n\n- Append generated test macro so next test macros are aware of it\n(see [#&#8203;291](https://redirect.github.com/la10736/rstest/pull/291)\nthanks to [@&#8203;kezhuw](https://redirect.github.com/kezhuw)).\n\n##### Add\n\n- Added a `#[mode = ...]` attribute to be used with the `#[files(...)]`\nattribute to change the way\n  the files get passed to the test.\n(see\n[#&#8203;295](https://redirect.github.com/la10736/rstest/issues/295)\nthanks to\n[@&#8203;lucascool12](https://redirect.github.com/lucascool12))\n\n</details>\n\n<details>\n<summary>rust-lang/crates-io-auth-action\n(rust-lang/crates-io-auth-action)</summary>\n\n###\n[`v1.0.4`](https://redirect.github.com/rust-lang/crates-io-auth-action/releases/tag/v1.0.4)\n\n[Compare\nSource](https://redirect.github.com/rust-lang/crates-io-auth-action/compare/v1.0.3...v1.0.4)\n\n#### What's Changed\n\n- Update Renovate GitHub Action digest pinning configuration by\n[@&#8203;marcoieni](https://redirect.github.com/marcoieni) in\n[#&#8203;205](https://redirect.github.com/rust-lang/crates-io-auth-action/pull/205)\n- update tsdown to v0.21 by\n[@&#8203;marcoieni](https://redirect.github.com/marcoieni) in\n[#&#8203;211](https://redirect.github.com/rust-lang/crates-io-auth-action/pull/211)\n- update to node 24 by\n[@&#8203;marcoieni](https://redirect.github.com/marcoieni) in\n[#&#8203;212](https://redirect.github.com/rust-lang/crates-io-auth-action/pull/212)\n- update to actions core 3 by\n[@&#8203;marcoieni](https://redirect.github.com/marcoieni) in\n[#&#8203;213](https://redirect.github.com/rust-lang/crates-io-auth-action/pull/213)\n- Other dependencies updates\n\n**Full Changelog**:\n<https://github.com/rust-lang/crates-io-auth-action/compare/v1.0.3...v1.0.4>\n\n</details>\n\n<details>\n<summary>sigstore/cosign-installer (sigstore/cosign-installer)</summary>\n\n###\n[`v4.1.1`](https://redirect.github.com/sigstore/cosign-installer/releases/tag/v4.1.1)\n\n[Compare\nSource](https://redirect.github.com/sigstore/cosign-installer/compare/v4.1.0...v4.1.1)\n\n#### What's Changed\n\n- chore: update default cosign-release to v3.0.5 in\n[#&#8203;223](https://redirect.github.com/sigstore/cosign-installer/pull/223)\n\n**Full Changelog**:\n<https://github.com/sigstore/cosign-installer/compare/v4.1.0...v4.1.1>\n\n</details>\n\n<details>\n<summary>Stebalien/tempfile (tempfile)</summary>\n\n###\n[`v3.27.0`](https://redirect.github.com/Stebalien/tempfile/blob/HEAD/CHANGELOG.md#3270)\n\n[Compare\nSource](https://redirect.github.com/Stebalien/tempfile/compare/v3.26.0...v3.27.0)\n\nThis release adds `TempPath::try_from_path` and deprecates\n`TempPath::from_path`.\n\nPrior to this release, `TempPath::from_path` made no attempts to convert\nrelative paths into absolute paths. The following code would have\ndeleted the wrong file:\n\n```rust\nlet tmp_path = TempPath::from_path(\"foo\")\nstd::env::set_current_dir(\"/some/other/path\").unwrap();\ndrop(tmp_path);\n```\n\nNow:\n\n1. `TempPath::from_path` will attempt to convert relative paths into\nabsolute paths. However, this isn't always possible as we need to call\n`std::env::current_dir`, which can fail. If we fail to convert the\nrelative path to an absolute path, we simply keep the relative path.\n2. The `TempPath::try_from_path` behaves exactly like\n`TempPath::from_path`, except that it returns an error if we fail to\nconvert a relative path into an absolute path (or if the passed path is\nempty).\n\nNeither function attempt to verify the existence of the file in\nquestion.\n\nThanks to [@&#8203;meng-xu-cs](https://redirect.github.com/meng-xu-cs)\nfor reporting this issue.\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: Branch creation - \"on monday\" in timezone UTC, Automerge\n- At any time (no schedule defined).\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Renovate\nBot](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0My44Ni4wIiwidXBkYXRlZEluVmVyIjoiNDMuMTAxLjIiLCJ0YXJnZXRCcmFuY2giOiJtYWluIiwibGFiZWxzIjpbXX0=-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-03-31T19:38:22+02:00",
          "tree_id": "6a6e5a59eaeb24ce5009da0a617b1c0de34b4c0e",
          "url": "https://github.com/slnc/ifchange/commit/86e6e598c7b3e989b821e0d36cca6a39524fe407"
        },
        "date": 1774978837992,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4455631,
            "range": "± 32131",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6978640,
            "range": "± 167502",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 35491194,
            "range": "± 794496",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 52006101,
            "range": "± 594103",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0daa25ea9bb8e48bef723c1df357f555ff3fdf83",
          "message": "chore(deps): update all non-security dependencies (#39)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change | Pending |\n|---|---|---|---|---|\n|\n[SonarSource/sonarqube-scan-action](https://redirect.github.com/SonarSource/sonarqube-scan-action)\n([changelog](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/a31c9398be7ace6bbfaf30c0bd5d415f843d45e9..299e4b793aaa83bf2aba7c9c14bedbb485688ec4))\n| action | digest | `a31c939` → `299e4b7` | |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | patch | `v46.1.6` → `v46.1.7` | `v46.1.8` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n| action | digest | `c92986c` → `67ba421` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n| action | digest | `af0933f` → `c2eca42` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n| action | digest | `be536a1` → `bb8b1ba` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n| action | digest | `2205112` → `68f3344` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n| action | digest | `2ab0b06` → `7c918e4` | |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>renovatebot/github-action (renovatebot/github-action)</summary>\n\n###\n[`v46.1.7`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.7)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.6...v46.1.7)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.6\n([3afa29f](https://redirect.github.com/renovatebot/github-action/commit/3afa29f3bacded0f3a8194151e51c09e06c74a06))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency typescript-eslint to v8.57.1\n([3a47fac](https://redirect.github.com/renovatebot/github-action/commit/3a47faccdec3530f8dbbfe76ce2f34538a3cfbfe))\n- **deps:** update node.js to v24.14.1\n([28bb013](https://redirect.github.com/renovatebot/github-action/commit/28bb013b092ff7122af047f9b120c360620e8d29))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([be2fc08](https://redirect.github.com/renovatebot/github-action/commit/be2fc0808e1a260d5bc8007799cfb101e39bad4c))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.86.1\n([8795f0b](https://redirect.github.com/renovatebot/github-action/commit/8795f0bb9f436068f48f1fa0063c00fe8c0fd8f4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.86.2\n([9853f69](https://redirect.github.com/renovatebot/github-action/commit/9853f690fa09cdc8e71f7dc2d6d070c604d6d345))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.87.0\n([f43553b](https://redirect.github.com/renovatebot/github-action/commit/f43553b66b5a31917185e319d54b543e5ffe6a56))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.87.1\n([266e52c](https://redirect.github.com/renovatebot/github-action/commit/266e52c849d9142e6ea54b705139cdf7b62d713c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.89.0\n([15d8db4](https://redirect.github.com/renovatebot/github-action/commit/15d8db463f3dd951f349ad5e45e0b43a380ef2ef))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.89.1\n([b711f08](https://redirect.github.com/renovatebot/github-action/commit/b711f088eca6b9ed15159f21c6ea4d577411be83))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.89.2\n([06c1ac0](https://redirect.github.com/renovatebot/github-action/commit/06c1ac0e886948214e40190f68507fac183b5a91))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.89.3\n([4509fbc](https://redirect.github.com/renovatebot/github-action/commit/4509fbc16b3781a900a999554df2ba5a5e523780))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.89.4\n([8dd874b](https://redirect.github.com/renovatebot/github-action/commit/8dd874b6532383a8c7298eafe9ff01357e18fc2e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.89.5\n([908aecf](https://redirect.github.com/renovatebot/github-action/commit/908aecfd19e0925aae759c3e16b801663c21aed1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.89.6\n([1a40ecc](https://redirect.github.com/renovatebot/github-action/commit/1a40ecc29a17caa1adb718a6b295517a9bc54113))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.89.8\n([82662d1](https://redirect.github.com/renovatebot/github-action/commit/82662d1770556f248643f0fe296a4d0b1326a144))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.91.1\n([40328d7](https://redirect.github.com/renovatebot/github-action/commit/40328d7e613335eb23db339081b7d6127753fa22))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.91.4\n([977b086](https://redirect.github.com/renovatebot/github-action/commit/977b086a6ccfc1bdbcef357eaf9c7e9c64c7234d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.91.5\n([398a399](https://redirect.github.com/renovatebot/github-action/commit/398a3994fb642171a0af715dda9fa6e537af318b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.91.6\n([a416aeb](https://redirect.github.com/renovatebot/github-action/commit/a416aebb8071878818e0befb5c5da3397853e176))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.92.1\n([8c59289](https://redirect.github.com/renovatebot/github-action/commit/8c59289af20bffcdc0c36f2c79f03a331c317e32))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.95.0\n([5312d97](https://redirect.github.com/renovatebot/github-action/commit/5312d97f8aeda49f74d4ff943807c8c509b856c0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.96.0\n([6016202](https://redirect.github.com/renovatebot/github-action/commit/601620233fecdefc057851a1d91a7bb0056d7d3c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.98.0\n([d4812c2](https://redirect.github.com/renovatebot/github-action/commit/d4812c218043a1edcd62eebafd3d74d93325e315))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.99.0\n([47f20b6](https://redirect.github.com/renovatebot/github-action/commit/47f20b6cd111a5cf9f5dd1575329614b69105ac6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.99.1\n([dadfa2f](https://redirect.github.com/renovatebot/github-action/commit/dadfa2fcc3c1cbadeac6869d9aeba7f815a47f31))\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Renovate\nBot](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0My4xMDQuNSIsInVwZGF0ZWRJblZlciI6IjQzLjEwNC44IiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-08T03:58:59+02:00",
          "tree_id": "b7e3cf3ba880547453f93d31cd45bd8cef832347",
          "url": "https://github.com/slnc/ifchange/commit/0daa25ea9bb8e48bef723c1df357f555ff3fdf83"
        },
        "date": 1775613640359,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4470895,
            "range": "± 74759",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6954822,
            "range": "± 259472",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 38113373,
            "range": "± 1904339",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 53679588,
            "range": "± 736580",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "91c953a9d68e35624f34a00384428a77123e2ad2",
          "message": "chore(deps): update codecov/codecov-action action to v6 (#40)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change |\n|---|---|---|---|\n|\n[codecov/codecov-action](https://redirect.github.com/codecov/codecov-action)\n| action | major | `v5` → `v6` |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>codecov/codecov-action (codecov/codecov-action)</summary>\n\n###\n[`v6`](https://redirect.github.com/codecov/codecov-action/compare/v5...v6)\n\n[Compare\nSource](https://redirect.github.com/codecov/codecov-action/compare/v5...v6)\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n🔕 **Ignore**: Close this PR and you won't be reminded about this update\nagain.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Renovate\nBot](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0My4xMDQuNSIsInVwZGF0ZWRJblZlciI6IjQzLjEwNC41IiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>\nCo-authored-by: slnc <69429+slnc@users.noreply.github.com>",
          "timestamp": "2026-04-08T02:00:45Z",
          "tree_id": "d86b250a7c5d2be75283c382eac88619331d0d4d",
          "url": "https://github.com/slnc/ifchange/commit/91c953a9d68e35624f34a00384428a77123e2ad2"
        },
        "date": 1775613755799,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4485025,
            "range": "± 33415",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7231306,
            "range": "± 344133",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37513885,
            "range": "± 2013558",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 54317521,
            "range": "± 437206",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "4003569f14465c36c1b010438248f6f2cb5da315",
          "message": "chore(deps): update all non-security dependencies (#41)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change | Pending |\n|---|---|---|---|---|\n|\n[SonarSource/sonarqube-scan-action](https://redirect.github.com/SonarSource/sonarqube-scan-action)\n([changelog](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/299e4b793aaa83bf2aba7c9c14bedbb485688ec4..55e44800a8f495208cce6e4e82f5dedb45fcf0ef))\n| action | digest | `299e4b7` → `55e4480` | |\n|\n[actions/create-github-app-token](https://redirect.github.com/actions/create-github-app-token)\n([changelog](https://redirect.github.com/actions/create-github-app-token/compare/f8d387b68d61c58ab83c6c016672934102569859..1b10c78c7865c340bc4f6099eb2f838309f1e8c3))\n| action | digest | `f8d387b` → `1b10c78` | |\n| [actions/setup-node](https://redirect.github.com/actions/setup-node)\n([changelog](https://redirect.github.com/actions/setup-node/compare/53b83947a5a98c8d113130e565377fae1a50d02f..48b55a011bda9f5d6aeb4c2d9c7362e8dae4041e))\n| action | digest | `53b8394` → `48b55a0` | |\n|\n[actions/upload-artifact](https://redirect.github.com/actions/upload-artifact)\n([changelog](https://redirect.github.com/actions/upload-artifact/compare/bbbca2ddaa5d8feaa63e36b76fdaad77386f024f..043fb46d1a93c77aae656e7c1c64a875d1fc6a0a))\n| action | digest | `bbbca2d` → `043fb46` | |\n| [clap](https://redirect.github.com/clap-rs/clap) | dependencies |\npatch | `4.6.0` → `4.6.1` | |\n|\n[googleapis/release-please-action](https://redirect.github.com/googleapis/release-please-action)\n([changelog](https://redirect.github.com/googleapis/release-please-action/compare/16a9c90856f42705d54a6fda1823352bdc62cf38..5c625bfb5d1ff62eadeeb3772007f7f66fdcf071))\n| action | digest | `16a9c90` → `5c625bf` | |\n|\n[pypa/gh-action-pypi-publish](https://redirect.github.com/pypa/gh-action-pypi-publish)\n([changelog](https://redirect.github.com/pypa/gh-action-pypi-publish/compare/ed0c53931b1dc9bd32cbe73a98c7f6766f8a527e..cef221092ed1bacb1cc03d23a2d87d1d172e277b))\n| action | digest | `ed0c539` → `cef2210` | |\n| [rayon](https://redirect.github.com/rayon-rs/rayon) | dependencies |\nminor | `1.11.0` → `1.12.0` | |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | patch | `v46.1.7` → `v46.1.10` | `v46.1.12` (+1) |\n|\n[softprops/action-gh-release](https://redirect.github.com/softprops/action-gh-release)\n([changelog](https://redirect.github.com/softprops/action-gh-release/compare/153bb8e04406b158c6c84fc1615b65b24149a1fe..3bb12739c298aeb8a4eeaf626c5b8d85266b0e65))\n| action | digest | `153bb8e` → `3bb1273` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/67ba421220842957ca0cd55182d4b2cf3e7c0614..ff869c26e4a7acc3087d9d6c1163a80d3957bca7))\n| action | digest | `67ba421` → `ff869c2` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/c2eca42f131dcb54826dc4165d271d34154a5641..3727a22028e8880324c709d651489ab3b1360e13))\n| action | digest | `c2eca42` → `3727a22` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/bb8b1bac045647fa8c87711be1f5b9a84d81086a..f212ee79f9324d678b0d9270422b8800f0a3f002))\n| action | digest | `bb8b1ba` → `f212ee7` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/68f3344b4246e8381afe2c161fd15efa0cbfbd66..11706c4fa057f0949e593c636f1d948f143d3eb1))\n| action | digest | `68f3344` → `11706c4` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/7c918e486f4a18284b47a7f0718a1816a897706b..9ed832ec9b05207a87c28eab74dbfb661ff969d3))\n| action | digest | `7c918e4` → `9ed832e` | |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>clap-rs/clap (clap)</summary>\n\n###\n[`v4.6.1`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#461---2026-04-15)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.6.0...v4.6.1)\n\n##### Fixes\n\n- *(derive)* Ensure rebuilds happen when an read env variable is changed\n\n</details>\n\n<details>\n<summary>rayon-rs/rayon (rayon)</summary>\n\n###\n[`v1.12.0`](https://redirect.github.com/rayon-rs/rayon/blob/HEAD/RELEASES.md#Release-rayon-1120-2026-04-13)\n\n[Compare\nSource](https://redirect.github.com/rayon-rs/rayon/compare/v1.11.0...v1.12.0)\n\n- Fixed a bug in parallel `Range<char>` when the end is 0xE000, just\npast the\nsurrogate boundary, which was unsafely producing invalid `char` values.\n- The new method `ParallelSlice::par_array_windows` works like\n`par_windows`\n  but with a constant length, producing `&[T; N]` items.\n\n</details>\n\n<details>\n<summary>renovatebot/github-action (renovatebot/github-action)</summary>\n\n###\n[`v46.1.10`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.10)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.9...v46.1.10)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.9\n([ed96e8a](https://redirect.github.com/renovatebot/github-action/commit/ed96e8aad810082cbb5e478524fbb7c31346e155))\n\n##### Miscellaneous Chores\n\n- **deps:** update actions/cache action to v5.0.5\n([0b43175](https://redirect.github.com/renovatebot/github-action/commit/0b43175137ace0f8fc8c429013c40e9e7813b15a))\n- **deps:** update dependency globals to v17.5.0\n([429b645](https://redirect.github.com/renovatebot/github-action/commit/429b645cc1dbadef8d85c409b9f35270e277613c))\n- **deps:** update dependency prettier to v3.8.2\n([8bfc8a3](https://redirect.github.com/renovatebot/github-action/commit/8bfc8a3287f61140adf470199644b7885ebb7326))\n- **deps:** update dependency typescript-eslint to v8.58.1\n([#&#8203;1026](https://redirect.github.com/renovatebot/github-action/issues/1026))\n([f0c5d61](https://redirect.github.com/renovatebot/github-action/commit/f0c5d61b2b12e14618383ff7067f123216db1e95))\n- **deps:** update node.js to v24.15.0\n([c493ede](https://redirect.github.com/renovatebot/github-action/commit/c493ede7571b32f51ac3de55f088f9d408f2868d))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([5f318b8](https://redirect.github.com/renovatebot/github-action/commit/5f318b89bb2322a09b40ffa65843a00807301a4f))\n\n##### Continuous Integration\n\n- add Zizmor for GitHub Actions linting\n([#&#8203;1025](https://redirect.github.com/renovatebot/github-action/issues/1025))\n([3ce6ef9](https://redirect.github.com/renovatebot/github-action/commit/3ce6ef9ac426901e6e081dda07fd4704b50cc8ad))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.111.1\n([77016cf](https://redirect.github.com/renovatebot/github-action/commit/77016cf243c8ee988d767a4f09f2dfe676ac2fb3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.111.2\n([d4ee47a](https://redirect.github.com/renovatebot/github-action/commit/d4ee47aa28260db405bc067c68b323c0aebe5ba3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.111.3\n([9533edc](https://redirect.github.com/renovatebot/github-action/commit/9533edc2bae9d6fa58aff66ae320998b5101c3b6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.113.0\n([7028a3e](https://redirect.github.com/renovatebot/github-action/commit/7028a3e61a3c103e0905e7cab1081766178cc05e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.115.1\n([00ae40b](https://redirect.github.com/renovatebot/github-action/commit/00ae40bc962c14f3acf69d82d4cde48ea1bea09a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.123.0\n([4d39d22](https://redirect.github.com/renovatebot/github-action/commit/4d39d2285e31f24af18a76dcb406d03ec603b1c9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.123.3\n([06b71b8](https://redirect.github.com/renovatebot/github-action/commit/06b71b8eb552f8a0d58ee67dc4e94f32f51814a1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.123.4\n([bd145c9](https://redirect.github.com/renovatebot/github-action/commit/bd145c9b3f53b0abf9deb4a3c5c3e5f3d2c20565))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.123.5\n([59cbcc3](https://redirect.github.com/renovatebot/github-action/commit/59cbcc3737f7e1d6d9860d437b7c579fc86fb2cf))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.123.6\n([195ddbe](https://redirect.github.com/renovatebot/github-action/commit/195ddbe0ac336dcbe00b7899ea53e128b3222935))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.123.8\n([9286cb7](https://redirect.github.com/renovatebot/github-action/commit/9286cb7107e487a5e125560531d69456530a7481))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.124.1\n([dbcd02c](https://redirect.github.com/renovatebot/github-action/commit/dbcd02c8a04a7063a10327b98723b3c46bc8e260))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.125.0\n([754b499](https://redirect.github.com/renovatebot/github-action/commit/754b499321fdc55253594dc0630b816f1e78097f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.125.1\n([5ee1022](https://redirect.github.com/renovatebot/github-action/commit/5ee10227800b184edae258b8dfa3016fc5475af7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.126.0\n([a4188be](https://redirect.github.com/renovatebot/github-action/commit/a4188bea7dc4a67edad79afa3ae90336d5ec1468))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.127.2\n([#&#8203;1027](https://redirect.github.com/renovatebot/github-action/issues/1027))\n([b962e40](https://redirect.github.com/renovatebot/github-action/commit/b962e40a50c4d371afaad961eb7402b94f099f50))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.127.3\n([6e1df28](https://redirect.github.com/renovatebot/github-action/commit/6e1df286c9ea8c4f6dbdc5757faff8c9e10c628c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.128.1\n([5429eaa](https://redirect.github.com/renovatebot/github-action/commit/5429eaa122afe4ff9b9e00fe6f746b0d47d71b52))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.129.0\n([9f025e5](https://redirect.github.com/renovatebot/github-action/commit/9f025e58a7ee9ba1ca4f08883e63b9deb590218f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.130.1\n([#&#8203;1028](https://redirect.github.com/renovatebot/github-action/issues/1028))\n([0f49bd4](https://redirect.github.com/renovatebot/github-action/commit/0f49bd4d34596cff71f02a4f5d982cce90949526))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.131.0\n([8c3b0ff](https://redirect.github.com/renovatebot/github-action/commit/8c3b0ff0daae9b35a2684151c82808ea0dfbfde0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.132.0\n([81c8ffb](https://redirect.github.com/renovatebot/github-action/commit/81c8ffbe0dd325fdd298929a082d96a5ec8515c2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.132.1\n([f84cc28](https://redirect.github.com/renovatebot/github-action/commit/f84cc284f41e89f83c6f74d7a1035596efa86c1b))\n\n###\n[`v46.1.9`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.9)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.8...v46.1.9)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.8\n([65fadb1](https://redirect.github.com/renovatebot/github-action/commit/65fadb148a0cb437ed338150090bcc6918283314))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.12.1\n([574fb8e](https://redirect.github.com/renovatebot/github-action/commit/574fb8eb0fe7ade9347753a2d6df62873727e1e8))\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.12.2\n([8eec7f0](https://redirect.github.com/renovatebot/github-action/commit/8eec7f01f329bc8953da1ce36d1c3cda2b1ade9b))\n- **deps:** update dependency esbuild to v0.27.5\n([fb75c7e](https://redirect.github.com/renovatebot/github-action/commit/fb75c7e565ec08a0a9017ea6684a5d0630b629d5))\n- **deps:** update dependency esbuild to v0.27.7\n([709e29c](https://redirect.github.com/renovatebot/github-action/commit/709e29c55b6390e4262ba7d4d8b6f62e7c880152))\n- **deps:** update dependency esbuild to v0.28.0\n([143a7fb](https://redirect.github.com/renovatebot/github-action/commit/143a7fb7db0606e8d68bebdd6ac4008334324723))\n- **deps:** update dependency typescript-eslint to v8.58.0\n([20ecf26](https://redirect.github.com/renovatebot/github-action/commit/20ecf269993fe34f21814bba3bb99484ffa26df1))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([646e9b0](https://redirect.github.com/renovatebot/github-action/commit/646e9b0ef5960bc4a1a3784632530cabf5a20820))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.104.6\n([e6e6157](https://redirect.github.com/renovatebot/github-action/commit/e6e6157846f5cb6e0f038935d504d7ad10831061))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.104.7\n([38c3a5d](https://redirect.github.com/renovatebot/github-action/commit/38c3a5dd5dca35cf7ef74fcb72f186a9df30699a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.104.8\n([34a118b](https://redirect.github.com/renovatebot/github-action/commit/34a118b05750b2c5baee87e942313d579bf895b5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.108.1\n([d946ea8](https://redirect.github.com/renovatebot/github-action/commit/d946ea817d1175eff63d8d64e4ff0826822356f3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.109.0\n([16020af](https://redirect.github.com/renovatebot/github-action/commit/16020af9fcbb8259ebf2cba1a8bec8c4f2cc129f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.109.1\n([22a6725](https://redirect.github.com/renovatebot/github-action/commit/22a6725add733583afe0044f8b5a9cc4859aaead))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.109.3\n([f9ce60c](https://redirect.github.com/renovatebot/github-action/commit/f9ce60c6dfa1eafad8149863f39bbdce2340a1ea))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.110.10\n([8e63580](https://redirect.github.com/renovatebot/github-action/commit/8e6358061d367838da878a6e42ce8b6d2b01bf09))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.110.12\n([4700a42](https://redirect.github.com/renovatebot/github-action/commit/4700a42f8132eb9307f291e1153d3c5729d373b2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.110.13\n([2155516](https://redirect.github.com/renovatebot/github-action/commit/21555169861b801e638b6cbe9172689a12a3d9de))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.110.14\n([747253b](https://redirect.github.com/renovatebot/github-action/commit/747253b8ae605cd3b86aaf5954c834936d0405fe))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.110.16\n([84e3bcc](https://redirect.github.com/renovatebot/github-action/commit/84e3bcc357c4cf02f654ec826765cce4ecf46ab0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.110.17\n([b649498](https://redirect.github.com/renovatebot/github-action/commit/b649498283ba48017f739021e5adb56b56699246))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.110.2\n([c149fdf](https://redirect.github.com/renovatebot/github-action/commit/c149fdf55c303e4be9ef3fd8c295b1a2474156a3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.110.4\n([9deca28](https://redirect.github.com/renovatebot/github-action/commit/9deca28377446413f5e1289e923fee31453f7662))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.110.7\n([eb7409a](https://redirect.github.com/renovatebot/github-action/commit/eb7409a9ca79446d22bc7c440c207b78d3165cf1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.110.8\n([2e39b3e](https://redirect.github.com/renovatebot/github-action/commit/2e39b3e1871afb67b246ecb0d3501a5792507e4c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.110.9\n([b45c6e7](https://redirect.github.com/renovatebot/github-action/commit/b45c6e706b7cc4c5d8d98ad23c980b3d8e2e41f3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.111.0\n([9feb404](https://redirect.github.com/renovatebot/github-action/commit/9feb404915492a6a1ef5537b50d51b61192ca142))\n\n###\n[`v46.1.8`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.8)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.7...v46.1.8)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.7\n([784cabc](https://redirect.github.com/renovatebot/github-action/commit/784cabc08e71c4644c95607166d9df479af679c1))\n\n##### Miscellaneous Chores\n\n- configure pnpm\n([42adbac](https://redirect.github.com/renovatebot/github-action/commit/42adbacebc5dc4bc52dc1ad297be82261663cf3a))\n- **deps:** update dependency conventional-changelog-conventionalcommits\nto v9.3.1\n([0dd322f](https://redirect.github.com/renovatebot/github-action/commit/0dd322f719ce87efc20d031a746000777a630832))\n- **deps:** update dependency typescript-eslint to v8.57.2\n([91d6038](https://redirect.github.com/renovatebot/github-action/commit/91d6038948a3a0725f646c81828fd571140b3f11))\n- **deps:** update pnpm to v10.33.0\n([10556c1](https://redirect.github.com/renovatebot/github-action/commit/10556c14cfb2dc7934f175599eae87cdd1b5b16c))\n- **deps:** update pnpm/action-setup action to v5\n([#&#8203;1022](https://redirect.github.com/renovatebot/github-action/issues/1022))\n([97c4175](https://redirect.github.com/renovatebot/github-action/commit/97c4175c4ed077aadd1779306d0e130a87e5055f))\n- update lodash to v4.18.1\n([8a6b3d7](https://redirect.github.com/renovatebot/github-action/commit/8a6b3d79d0def4affa1e38541f3b8a882066fb0d))\n- update lodash-es to v4.18.1\n([b99db03](https://redirect.github.com/renovatebot/github-action/commit/b99db037c99445b0da44f5967d9fdfacd5b666bd))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([768a348](https://redirect.github.com/renovatebot/github-action/commit/768a348db8272c8871d6bbb7fc2c7b0339ad380b))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.100.0\n([9cf5ad2](https://redirect.github.com/renovatebot/github-action/commit/9cf5ad26d66142061dfd458def096300481aef5f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.101.1\n([b404d85](https://redirect.github.com/renovatebot/github-action/commit/b404d853ec8442df7c8dc619ca3be83c62b3f055))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.101.2\n([7045453](https://redirect.github.com/renovatebot/github-action/commit/7045453f7f0c94551b1e4b5ae195d86c3b42cc16))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.101.4\n([b48791f](https://redirect.github.com/renovatebot/github-action/commit/b48791f189886a363c957b92fca90cddf3a7399a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.101.7\n([e606f42](https://redirect.github.com/renovatebot/github-action/commit/e606f429ea1c44341037462d71265236988c38cf))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.102.0\n([4ec3adc](https://redirect.github.com/renovatebot/github-action/commit/4ec3adc1fe417cb91cc46dcbbfd68741f99556bf))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.102.10\n([a064167](https://redirect.github.com/renovatebot/github-action/commit/a064167f89f1cdef7160ba29d8e2d7221bb5484a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.102.11\n([5bae778](https://redirect.github.com/renovatebot/github-action/commit/5bae7781fbde0f432e9db9d28be120e7117db6d6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.102.2\n([9d053ec](https://redirect.github.com/renovatebot/github-action/commit/9d053ec3a19109b06c0e0428aca8d3261d5babcc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.102.3\n([641d4cb](https://redirect.github.com/renovatebot/github-action/commit/641d4cb043cc30a53b31f0b1835ef98fd715f0d8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.102.6\n([e59ffc6](https://redirect.github.com/renovatebot/github-action/commit/e59ffc6a1fb44dbffc090f8480f76105624d5ff7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.102.8\n([234aba7](https://redirect.github.com/renovatebot/github-action/commit/234aba7af67c0ba7727c214a66d6105051d8480d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.103.0\n([36d2aba](https://redirect.github.com/renovatebot/github-action/commit/36d2abac4eb00848538e78e35613de2d09e0480a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.104.0\n([4cea95b](https://redirect.github.com/renovatebot/github-action/commit/4cea95ba050ba5385ea7cc02596e422292dd5254))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.104.1\n([5274e54](https://redirect.github.com/renovatebot/github-action/commit/5274e542658d0cd09a34fd127ecb7f0950d9d224))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.104.2\n([2ef116f](https://redirect.github.com/renovatebot/github-action/commit/2ef116f6f2aad70822f53cbc8dd3f74ee7b26982))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.104.3\n([db16b25](https://redirect.github.com/renovatebot/github-action/commit/db16b25e58b044a36fa8a74191aaf8674667e478))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.104.4\n([a45eeac](https://redirect.github.com/renovatebot/github-action/commit/a45eeace37522319a6e7c9b47f5878f8fe8d6489))\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend\nRenovate](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0My4xMTEuMCIsInVwZGF0ZWRJblZlciI6IjQzLjE1MC4wIiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-04-30T05:35:21+02:00",
          "tree_id": "e98f267ced7dfa0f93db92abdb49c98dfd371bec",
          "url": "https://github.com/slnc/ifchange/commit/4003569f14465c36c1b010438248f6f2cb5da315"
        },
        "date": 1777520256987,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3493689,
            "range": "± 18457",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 5360550,
            "range": "± 171326",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 29956612,
            "range": "± 1075340",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 47578522,
            "range": "± 461553",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f342f5924dd3a7d61b276c993b86f8df435cbc43",
          "message": "chore(deps): update all non-security dependencies (#43)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change | Pending |\n|---|---|---|---|---|\n|\n[SonarSource/sonarqube-scan-action](https://redirect.github.com/SonarSource/sonarqube-scan-action)\n([changelog](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/55e44800a8f495208cce6e4e82f5dedb45fcf0ef..c7ee0f9df90b7aa20e8dcf9695dcfe2e7da5b4f2))\n| action | digest | `55e4480` → `c7ee0f9` | |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | patch | `v46.1.10` → `v46.1.12` | `v46.1.13` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/ff869c26e4a7acc3087d9d6c1163a80d3957bca7..1c95de87e1be659ee8db85275ffcf7b0ddaf320b))\n| action | digest | `ff869c2` → `1c95de8` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/3727a22028e8880324c709d651489ab3b1360e13..94cf54928bb4181ff5cb48ff27304503c9db4050))\n| action | digest | `3727a22` → `94cf549` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/f212ee79f9324d678b0d9270422b8800f0a3f002..c883cf2e122b1a3caf2f74c7aa62527685828fde))\n| action | digest | `f212ee7` → `c883cf2` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/11706c4fa057f0949e593c636f1d948f143d3eb1..d4c2ca7660e25ec0bb6ef4422b6c623acab477cd))\n| action | digest | `11706c4` → `d4c2ca7` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/9ed832ec9b05207a87c28eab74dbfb661ff969d3..f7e9f60cbb6fd0974db97e1044fe80439a7d98a5))\n| action | digest | `9ed832e` → `f7e9f60` | |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>renovatebot/github-action (renovatebot/github-action)</summary>\n\n###\n[`v46.1.12`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.12)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.11...v46.1.12)\n\n##### Bug Fixes\n\n- **deps:** update dependency\n[@&#8203;actions/core](https://redirect.github.com/actions/core) to\nv3.0.1\n([e8a6055](https://redirect.github.com/renovatebot/github-action/commit/e8a6055d6d0dc2ca2280adc33c7b58f3fb124d12))\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.11\n([317011a](https://redirect.github.com/renovatebot/github-action/commit/317011a6efe6b58d6056f58ca8b431233eb718ab))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency typescript-eslint to v8.59.0\n([8e3560a](https://redirect.github.com/renovatebot/github-action/commit/8e3560ab95742bc3c7aaec7c2dd1cc3d0d276ae5))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.142.0\n([0fee00d](https://redirect.github.com/renovatebot/github-action/commit/0fee00dc59830af7f44ea0636b251550e54f5003))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.142.1\n([c7cfc88](https://redirect.github.com/renovatebot/github-action/commit/c7cfc8825059e6fa4bd036b39a06e0477d58f403))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.144.0\n([39e7d09](https://redirect.github.com/renovatebot/github-action/commit/39e7d09c7b2ce19c8c834ffe556e9965c119c885))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.145.0\n([0bbd415](https://redirect.github.com/renovatebot/github-action/commit/0bbd415a9c49a001a228460b287027d8a3739e8a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.146.0\n([889c739](https://redirect.github.com/renovatebot/github-action/commit/889c7399cadabbf2657b872978141f03c9376640))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.147.0\n([7addce6](https://redirect.github.com/renovatebot/github-action/commit/7addce6f1e02342b36c2cb1a66db30345a2f109d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.150.0\n([804ce16](https://redirect.github.com/renovatebot/github-action/commit/804ce1618f0c132478fd9c086d6febd009a723d0))\n\n###\n[`v46.1.11`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.11)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.10...v46.1.11)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.10\n([0b264d2](https://redirect.github.com/renovatebot/github-action/commit/0b264d27f89fd1eb163fba418b0dbfe86c041395))\n\n##### Miscellaneous Chores\n\n- **deps:** update actions/setup-node action to v6.4.0\n([951a814](https://redirect.github.com/renovatebot/github-action/commit/951a81487afda3e08b127fef395e29498fd9d06c))\n- **deps:** update dependency prettier to v3.8.3\n([a763833](https://redirect.github.com/renovatebot/github-action/commit/a763833a7d8da309d202e5fc67bc794efc7dc115))\n- **deps:** update dependency typescript-eslint to v8.58.2\n([119d68e](https://redirect.github.com/renovatebot/github-action/commit/119d68e8f6114a37630c0a3a61aac696d593aa52))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([f82feed](https://redirect.github.com/renovatebot/github-action/commit/f82feedb561edc809d01476b568febf8d256a51a))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.132.3\n([99cc805](https://redirect.github.com/renovatebot/github-action/commit/99cc805d7583672991fd1bfe2ce488eac225f8f0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.133.0\n([a63d39b](https://redirect.github.com/renovatebot/github-action/commit/a63d39be1e95f4aaa26c72acbdf1c65673468261))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.135.0\n([955b000](https://redirect.github.com/renovatebot/github-action/commit/955b0000ba399f944be088f7a4409a4c8fc0b699))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.136.0\n([65167cd](https://redirect.github.com/renovatebot/github-action/commit/65167cdb3f2b345241ea67249f4b238934933bcc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.136.1\n([7b21b86](https://redirect.github.com/renovatebot/github-action/commit/7b21b86cedd4f06966dca17027c7c67625e599cd))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.136.3\n([28a2dc0](https://redirect.github.com/renovatebot/github-action/commit/28a2dc07b816f5893a6496d35b4b02742445c3c4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.137.0\n([b0cf2a4](https://redirect.github.com/renovatebot/github-action/commit/b0cf2a4c9132b74c57aae8fcbb45a6aacd414022))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.138.0\n([3700882](https://redirect.github.com/renovatebot/github-action/commit/3700882c45d6eda087650c0edc72ba408f5b7a2e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.138.1\n([f516ce2](https://redirect.github.com/renovatebot/github-action/commit/f516ce2f9261f68e96edd1499111ddb5077033bb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.138.3\n([3411548](https://redirect.github.com/renovatebot/github-action/commit/3411548d9c9b822a7473c563535824c03a19df6a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.139.0\n([5201886](https://redirect.github.com/renovatebot/github-action/commit/5201886b45291615a4f0b21fd08181cfe8123ba6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.139.1\n([5856263](https://redirect.github.com/renovatebot/github-action/commit/5856263af8004562a8d50daf5c18b7a1a71920f8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.139.4\n([999691d](https://redirect.github.com/renovatebot/github-action/commit/999691d7f3780b09bcd4e90e081bbce6b452ab25))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.139.5\n([f703a54](https://redirect.github.com/renovatebot/github-action/commit/f703a541309bb776377323a91735fa747d6efc39))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.139.6\n([3ba85c2](https://redirect.github.com/renovatebot/github-action/commit/3ba85c2979436007460d9ccf3f87bd0a4ef5e1ea))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.139.7\n([96f2f09](https://redirect.github.com/renovatebot/github-action/commit/96f2f09b9d7c8e6946b489aab3ca6f713a3bfbdc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.139.8\n([5af45e5](https://redirect.github.com/renovatebot/github-action/commit/5af45e5b84b145ee1e14929493f8f054d922b441))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.140.0\n([01e9139](https://redirect.github.com/renovatebot/github-action/commit/01e91393d3c71fe95aec074539d4a0d9dc57068b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.141.0\n([814a2a4](https://redirect.github.com/renovatebot/github-action/commit/814a2a47c0d23dad8d1f7302ade33a5bd966a8c7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.141.1\n([fb3abdf](https://redirect.github.com/renovatebot/github-action/commit/fb3abdf7fa349ce51fd43364aa917f213f4d476c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.141.2\n([e3a9af5](https://redirect.github.com/renovatebot/github-action/commit/e3a9af55ac512810165fe6f630d88fa4b02f0dca))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.141.5\n([4f14b2f](https://redirect.github.com/renovatebot/github-action/commit/4f14b2f81dd01dfd999aed7088db38a5e8042f08))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.141.6\n([2357784](https://redirect.github.com/renovatebot/github-action/commit/23577849552717b7ae5cdbb05082e5cc99e25dce))\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend\nRenovate](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0My4xNjAuNyIsInVwZGF0ZWRJblZlciI6IjQzLjE2NC4wIiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-05T20:45:06+02:00",
          "tree_id": "633ee212f1327d3eb0ff706db2f496f9355652c3",
          "url": "https://github.com/slnc/ifchange/commit/f342f5924dd3a7d61b276c993b86f8df435cbc43"
        },
        "date": 1778006825341,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4344642,
            "range": "± 26230",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6895542,
            "range": "± 58888",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 36705910,
            "range": "± 1557485",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 52434378,
            "range": "± 766865",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5399fb14c3df89feae24f44c802e7d73c077f520",
          "message": "chore(deps): update all non-security dependencies (major) (#42)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change |\n|---|---|---|---|\n|\n[SonarSource/sonarqube-scan-action](https://redirect.github.com/SonarSource/sonarqube-scan-action)\n| action | major | `v7` → `v8` |\n|\n[googleapis/release-please-action](https://redirect.github.com/googleapis/release-please-action)\n| action | major | `v4` → `v5` |\n|\n[softprops/action-gh-release](https://redirect.github.com/softprops/action-gh-release)\n| action | major | `v2` → `v3` |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>SonarSource/sonarqube-scan-action\n(SonarSource/sonarqube-scan-action)</summary>\n\n###\n[`v8`](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v8.0.0...v8.0.0)\n\n[Compare\nSource](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v8.0.0...v8.0.0)\n\n###\n[`v8.0`](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v8.0.0...v8.0.0)\n\n[Compare\nSource](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v8.0.0...v8.0.0)\n\n###\n[`v8.0.0`](https://redirect.github.com/SonarSource/sonarqube-scan-action/releases/tag/v8.0.0)\n\n[Compare\nSource](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v7.2.1...v8.0.0)\n\n##### What's Changed\n\n##### Breaking change\n\n- SQSCANGHA-145 Set skipSignatureVerification default value to false by\n[@&#8203;antoine-vinot-sonarsource](https://redirect.github.com/antoine-vinot-sonarsource)\nin\n[#&#8203;241](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/241)\n\n**Full Changelog**:\n<https://github.com/SonarSource/sonarqube-scan-action/compare/v7...v8.0.0>\n\n###\n[`v7.2.1`](https://redirect.github.com/SonarSource/sonarqube-scan-action/releases/tag/v7.2.1)\n\n[Compare\nSource](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v7.2...v7.2.1)\n\n##### What's Changed\n\n- SQSCANGHA-140 Set skipSignatureVerification default value to true to\navoid breaking change by\n[@&#8203;gmmcal](https://redirect.github.com/gmmcal) in\n[#&#8203;240](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/240)\n\n**Full Changelog**:\n<https://github.com/SonarSource/sonarqube-scan-action/compare/v7...v7.2.1>\n\n###\n[`v7.2.0`](https://redirect.github.com/SonarSource/sonarqube-scan-action/releases/tag/v7.2.0)\n\n[Compare\nSource](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v7.2...v7.2)\n\n##### What's Changed\n\n- SQSCANGHA-133 Upgrade the Node version used in UTs + contribution\nguide by\n[@&#8203;claire-villard-sonarsource](https://redirect.github.com/claire-villard-sonarsource)\nin\n[#&#8203;226](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/226)\n- SC-45750 Migrate to dateless license headers by\n[@&#8203;claire-villard-sonarsource](https://redirect.github.com/claire-villard-sonarsource)\nin\n[#&#8203;229](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/229)\n- SQSCANGHA-134 Upgrade the libraries to latest version by\n[@&#8203;claire-villard-sonarsource](https://redirect.github.com/claire-villard-sonarsource)\nin\n[#&#8203;227](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/227)\n- SQSCANGHA-138 Update dist and add ci test by\n[@&#8203;antoine-vinot-sonarsource](https://redirect.github.com/antoine-vinot-sonarsource)\nin\n[#&#8203;233](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/233)\n- SQSCANGHA-140 Add OpenPGP signature verification for scanner downloads\nby\n[@&#8203;claire-villard-sonarsource](https://redirect.github.com/claire-villard-sonarsource)\nin\n[#&#8203;235](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/235)\n\n**Full Changelog**:\n<https://github.com/SonarSource/sonarqube-scan-action/compare/v7...v7.2.0>\n\n###\n[`v7.2`](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v7.1.0...v7.2)\n\n[Compare\nSource](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v7.1.0...v7.2)\n\n###\n[`v7.1`](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v7.1.0...v7.1.0)\n\n[Compare\nSource](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v7.1.0...v7.1.0)\n\n###\n[`v7.1.0`](https://redirect.github.com/SonarSource/sonarqube-scan-action/releases/tag/v7.1.0)\n\n[Compare\nSource](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v7...v7.1.0)\n\n##### What's Changed\n\n- SQSCANGHA-128 NO-JIRA Bump actions/cache from 4 to 5 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;219](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/219)\n- SQSCANGHA-130 Bump rollup from 4.50.1 to 4.59.0 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;221](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/221)\n- SQSCANGHA-131 Bump picomatch from 4.0.3 to 4.0.4 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;223](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/223)\n- SQSCANGHA-132 Upgrade Node to 24 by\n[@&#8203;claire-villard-sonarsource](https://redirect.github.com/claire-villard-sonarsource)\nin\n[#&#8203;224](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/224)\n\n**Full Changelog**:\n<https://github.com/SonarSource/sonarqube-scan-action/compare/v7...v7.1.0>\n\n</details>\n\n<details>\n<summary>googleapis/release-please-action\n(googleapis/release-please-action)</summary>\n\n###\n[`v5`](https://redirect.github.com/googleapis/release-please-action/compare/v5.0.0...v5.0.0)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v5.0.0...v5.0.0)\n\n###\n[`v5.0`](https://redirect.github.com/googleapis/release-please-action/compare/v5.0.0...v5.0.0)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v5.0.0...v5.0.0)\n\n###\n[`v5.0.0`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v5.0.0)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.4.1...v5.0.0)\n\n##### ⚠ BREAKING CHANGES\n\n- upgrade to node24\n([#&#8203;1188](https://redirect.github.com/googleapis/release-please-action/issues/1188))\n\n##### Features\n\n- upgrade to node24\n([#&#8203;1188](https://redirect.github.com/googleapis/release-please-action/issues/1188))\n([46dfc01](https://redirect.github.com/googleapis/release-please-action/commit/46dfc01594fc6ec99626bc73e479c52bdf554f88))\n\n##### Bug Fixes\n\n- bump release-please from 17.3.0 to 17.6.0\n([#&#8203;1199](https://redirect.github.com/googleapis/release-please-action/issues/1199))\n([f533c26](https://redirect.github.com/googleapis/release-please-action/commit/f533c26b74c2778db7edc90c96b63a7d08035765))\n\n###\n[`v4.4.1`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.4.1)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.4...v4.4.1)\n\n##### Bug Fixes\n\n- bump release-please from 17.1.3 to 17.3.0\n([#&#8203;1183](https://redirect.github.com/googleapis/release-please-action/issues/1183))\n([ef9c274](https://redirect.github.com/googleapis/release-please-action/commit/ef9c2745dbfb629d38ebfafa3347a81ab2d51409))\n\n###\n[`v4.4.0`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.4.0)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.4...v4.4)\n\n##### Features\n\n- add ability to select versioning-strategy and release-as\n([#&#8203;1121](https://redirect.github.com/googleapis/release-please-action/issues/1121))\n([ee0f5ba](https://redirect.github.com/googleapis/release-please-action/commit/ee0f5bae453367755be0c4340193531b3f538374))\n\n##### Bug Fixes\n\n- `changelog-host` parameter ignored when using manifest configuration\n([#&#8203;1151](https://redirect.github.com/googleapis/release-please-action/issues/1151))\n([535c413](https://redirect.github.com/googleapis/release-please-action/commit/535c4130c1030110bdacd1b3076f98c046c3a227))\n- bump mocha from 11.7.1 to 11.7.2 in the npm\\_and\\_yarn group across 1\ndirectory\n([#&#8203;1149](https://redirect.github.com/googleapis/release-please-action/issues/1149))\n([3612a99](https://redirect.github.com/googleapis/release-please-action/commit/3612a99d75bd7a010bb03d6e2ee3e2392b7392fb))\n- bump release-please from 17.1.2 to 17.1.3\n([#&#8203;1158](https://redirect.github.com/googleapis/release-please-action/issues/1158))\n([66fbfe9](https://redirect.github.com/googleapis/release-please-action/commit/66fbfe9439cb7a3660ecdc00d42573ef0bd00764))\n\n###\n[`v4.4`](https://redirect.github.com/googleapis/release-please-action/compare/v4.3.0...v4.4)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.3.0...v4.4)\n\n###\n[`v4.3`](https://redirect.github.com/googleapis/release-please-action/compare/v4.3.0...v4.3.0)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.3.0...v4.3.0)\n\n###\n[`v4.3.0`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.3.0)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.2.0...v4.3.0)\n\n##### Features\n\n- **deps:** update release-please to 17.1.2\n([f07192c](https://redirect.github.com/googleapis/release-please-action/commit/f07192c046b10acd083f4665a3d8b6350526f9df))\n\n###\n[`v4.2`](https://redirect.github.com/googleapis/release-please-action/compare/v4.2.0...v4.2.0)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.2.0...v4.2.0)\n\n###\n[`v4.2.0`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.2.0)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.1.5...v4.2.0)\n\n##### Features\n\n- support for skip-labeling parameter for GitHub action\n([#&#8203;1066](https://redirect.github.com/googleapis/release-please-action/issues/1066))\n([fb7f385](https://redirect.github.com/googleapis/release-please-action/commit/fb7f385da2046f35c544011bc27c9f809122ad2c))\n\n###\n[`v4.1.5`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.1.5)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.1.4...v4.1.5)\n\n##### Bug Fixes\n\n- **deps:** update release-please to 16.18.0\n([#&#8203;1083](https://redirect.github.com/googleapis/release-please-action/issues/1083))\n([aeb7f8d](https://redirect.github.com/googleapis/release-please-action/commit/aeb7f8d38402d856532f7c879373d8116956b1c8))\n\n###\n[`v4.1.4`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.1.4)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.1.3...v4.1.4)\n\n##### Bug Fixes\n\n- bump braces from 3.0.2 to 3.0.3 in the npm\\_and\\_yarn group\n([#&#8203;1015](https://redirect.github.com/googleapis/release-please-action/issues/1015))\n([5ec1cbd](https://redirect.github.com/googleapis/release-please-action/commit/5ec1cbd9cb73c9d06637313bec5e3d6788e6a5f1))\n- bump release-please from 16.12.0 to 16.13.0\n([#&#8203;1030](https://redirect.github.com/googleapis/release-please-action/issues/1030))\n([caa0464](https://redirect.github.com/googleapis/release-please-action/commit/caa04646d19fbb163bb853d276be1877fd092e90))\n- bump release-please from 16.13.0 to 16.14.0\n([#&#8203;1032](https://redirect.github.com/googleapis/release-please-action/issues/1032))\n([b2a986c](https://redirect.github.com/googleapis/release-please-action/commit/b2a986c7e2f041e21005c546b2e03e9722e45bad))\n- **deps:** update release-please to 16.14.1\n([#&#8203;1036](https://redirect.github.com/googleapis/release-please-action/issues/1036))\n([2942e51](https://redirect.github.com/googleapis/release-please-action/commit/2942e515c92f10850cc891e4900fb50eb62eba74))\n\n###\n[`v4.1.3`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.1.3)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.1.2...v4.1.3)\n\n##### Bug Fixes\n\n- correct log output when creating releases\n([#&#8203;933](https://redirect.github.com/googleapis/release-please-action/issues/933))\n([2725132](https://redirect.github.com/googleapis/release-please-action/commit/2725132cd346852cc752c1619637c864deda8440))\n\n###\n[`v4.1.2`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.1.2)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.1.1...v4.1.2)\n\n##### Bug Fixes\n\n- bump release-please from 16.10.2 to 16.12.0\n([#&#8203;1005](https://redirect.github.com/googleapis/release-please-action/issues/1005))\n([cb03961](https://redirect.github.com/googleapis/release-please-action/commit/cb039616703c3396df96b9a92e81bab1c17cbaa7))\n\n###\n[`v4.1.1`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.1.1)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.1...v4.1.1)\n\n##### Bug Fixes\n\n- bump release-please from 16.10.0 to 16.10.2\n([#&#8203;969](https://redirect.github.com/googleapis/release-please-action/issues/969))\n([aa764e0](https://redirect.github.com/googleapis/release-please-action/commit/aa764e0b5db70af7b607fa690b4d1799ceb802d6))\n- bump the npm\\_and\\_yarn group with 1 update\n([#&#8203;967](https://redirect.github.com/googleapis/release-please-action/issues/967))\n([ce529d4](https://redirect.github.com/googleapis/release-please-action/commit/ce529d4a4014c4760ec75d3ba6482e3b80d58862))\n\n###\n[`v4.1.0`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.1.0)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.1...v4.1)\n\n##### Features\n\n- add `changelog-host` input to `action.yml`\n([#&#8203;948](https://redirect.github.com/google-github-actions/release-please-action/issues/948))\n([863b06f](https://redirect.github.com/google-github-actions/release-please-action/commit/863b06fd1cd7f36c1d74d697ddebe3cf5be4c6b0))\n\n###\n[`v4.1`](https://redirect.github.com/googleapis/release-please-action/compare/v4.0.3...v4.1)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.0.3...v4.1)\n\n###\n[`v4.0.3`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.0.3)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.0.2...v4.0.3)\n\n##### Bug Fixes\n\n- bump release-please from 16.5.0 to 16.10.0\n([#&#8203;953](https://redirect.github.com/google-github-actions/release-please-action/issues/953))\n([d7e88e0](https://redirect.github.com/google-github-actions/release-please-action/commit/d7e88e0fd9e1a56d1075f610183d571f8347ff9b))\n\n###\n[`v4.0.2`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.0.2)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4.0.1...v4.0.2)\n\n##### Bug Fixes\n\n- bump release-please from 16.4.0 to 16.5.0\n([#&#8203;905](https://redirect.github.com/google-github-actions/release-please-action/issues/905))\n([df71963](https://redirect.github.com/google-github-actions/release-please-action/commit/df719633a752e335dfde3e62e037315a25ecf6fc))\n- log release-please version\n([#&#8203;910](https://redirect.github.com/google-github-actions/release-please-action/issues/910))\n([2a496d1](https://redirect.github.com/google-github-actions/release-please-action/commit/2a496d1db5f8860ae46f6066f5dcb73490a99d02)),\ncloses\n[#&#8203;325](https://redirect.github.com/google-github-actions/release-please-action/issues/325)\n\n###\n[`v4.0.1`](https://redirect.github.com/googleapis/release-please-action/releases/tag/v4.0.1)\n\n[Compare\nSource](https://redirect.github.com/googleapis/release-please-action/compare/v4...v4.0.1)\n\n##### Bug Fixes\n\n- bump release-please from 16.3.1 to 16.4.0\n([#&#8203;897](https://redirect.github.com/google-github-actions/release-please-action/issues/897))\n([2463dad](https://redirect.github.com/google-github-actions/release-please-action/commit/2463dad9b20163a40708db720b9fde34c2a2ab0e))\n\n</details>\n\n<details>\n<summary>softprops/action-gh-release\n(softprops/action-gh-release)</summary>\n\n###\n[`v3`](https://redirect.github.com/softprops/action-gh-release/compare/v3.0.0...v3.0.0)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v3.0.0...v3.0.0)\n\n###\n[`v3.0.0`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v3.0.0)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.6.2...v3.0.0)\n\n`3.0.0` is a major release that moves the action runtime from Node 20 to\nNode 24.\nUse `v3` on GitHub-hosted runners and self-hosted fleets that already\nsupport the\nNode 24 Actions runtime. If you still need the last Node 20-compatible\nline, stay on\n`v2.6.2`.\n\n#### What's Changed\n\n##### Other Changes 🔄\n\n- Move the action runtime and bundle target to Node 24\n- Update `@types/node` to the Node 24 line and allow future Dependabot\nupdates\n- Keep the floating major tag on `v3`; `v2` remains pinned to the latest\n`2.x` release\n\n###\n[`v2.6.2`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.6.2)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.6.1...v2.6.2)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Other Changes 🔄\n\n- chore(deps): bump picomatch from 4.0.3 to 4.0.4 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;775](https://redirect.github.com/softprops/action-gh-release/pull/775)\n- chore(deps): bump brace-expansion from 5.0.4 to 5.0.5 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;777](https://redirect.github.com/softprops/action-gh-release/pull/777)\n- chore(deps): bump vite from 8.0.0 to 8.0.5 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;781](https://redirect.github.com/softprops/action-gh-release/pull/781)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2...v2.6.2>\n\n###\n[`v2.6.1`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.6.1)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.6.0...v2.6.1)\n\n`2.6.1` is a patch release focused on restoring linked discussion thread\ncreation when\n`discussion_category_name` is set. It fixes `#764`, where the\ndraft-first publish flow\nstopped carrying the discussion category through the final publish step.\n\nIf you still hit an issue after upgrading, please open a report with the\nbug template and include a minimal repro or sanitized workflow snippet\nwhere possible.\n\n#### What's Changed\n\n##### Bug fixes 🐛\n\n- fix: preserve discussion category on publish by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;765](https://redirect.github.com/softprops/action-gh-release/pull/765)\n\n###\n[`v2.6.0`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.6.0)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.5.3...v2.6.0)\n\n`2.6.0` is a minor release centered on `previous_tag` support for\n`generate_release_notes`,\nwhich lets workflows pin GitHub's comparison base explicitly instead of\nrelying on the default range.\nIt also includes the recent concurrent asset upload recovery fix, a\n`working_directory` docs sync,\na checked-bundle freshness guard for maintainers, and clearer\nimmutable-prerelease guidance where\nGitHub platform behavior imposes constraints on how prerelease asset\nuploads can be published.\n\nIf you still hit an issue after upgrading, please open a report with the\nbug template and include a minimal repro or sanitized workflow snippet\nwhere possible.\n\n#### What's Changed\n\n##### Exciting New Features 🎉\n\n- feat: support previous\\_tag for generate\\_release\\_notes by\n[@&#8203;pocesar](https://redirect.github.com/pocesar) in\n[#&#8203;372](https://redirect.github.com/softprops/action-gh-release/pull/372)\n\n##### Bug fixes 🐛\n\n- fix: recover concurrent asset metadata 404s by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;760](https://redirect.github.com/softprops/action-gh-release/pull/760)\n\n##### Other Changes 🔄\n\n- docs: clarify reused draft release behavior by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;759](https://redirect.github.com/softprops/action-gh-release/pull/759)\n- docs: clarify working\\_directory input by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;761](https://redirect.github.com/softprops/action-gh-release/pull/761)\n- ci: verify dist bundle freshness by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;762](https://redirect.github.com/softprops/action-gh-release/pull/762)\n- fix: clarify immutable prerelease uploads by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;763](https://redirect.github.com/softprops/action-gh-release/pull/763)\n\n###\n[`v2.5.3`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.5.3)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.5.2...v2.5.3)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n`2.5.3` is a patch release focused on the remaining path-handling and\nrelease-selection bugs uncovered after `2.5.2`.\nIt fixes `#639`, `#571`, `#280`, `#614`, `#311`, `#403`, and `#368`.\nIt also adds documentation clarifications for `#541`, `#645`, `#542`,\n`#393`, and `#411`,\nwhere the current behavior is either usage-sensitive or constrained by\nGitHub platform limits rather than an action-side runtime bug.\n\nIf you still hit an issue after upgrading, please open a report with the\nbug template and include a minimal repro or sanitized workflow snippet\nwhere possible.\n\n#### What's Changed\n\n##### Bug fixes 🐛\n\n- fix: prefer token input over GITHUB\\_TOKEN by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;751](https://redirect.github.com/softprops/action-gh-release/pull/751)\n- fix: clean up duplicate drafts after canonicalization by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;753](https://redirect.github.com/softprops/action-gh-release/pull/753)\n- fix: support Windows-style file globs by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;754](https://redirect.github.com/softprops/action-gh-release/pull/754)\n- fix: normalize refs-tag inputs by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;755](https://redirect.github.com/softprops/action-gh-release/pull/755)\n- fix: expand tilde file paths by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;756](https://redirect.github.com/softprops/action-gh-release/pull/756)\n\n##### Other Changes 🔄\n\n- docs: clarify token precedence by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;752](https://redirect.github.com/softprops/action-gh-release/pull/752)\n- docs: clarify GitHub release limits by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;758](https://redirect.github.com/softprops/action-gh-release/pull/758)\n- documentation clarifications for empty-token handling,\n`preserve_order`, and special-character asset filename behavior\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2...v2.5.3>\n\n###\n[`v2.5.2`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.5.2)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.5.1...v2.5.2)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n`2.5.2` is a patch release focused on the remaining release-creation and\nprerelease regressions in the `2.5.x` bug-fix cycle.\nIt fixes `#705`, fixes `#708`, fixes `#740`, fixes `#741`, and fixes\n`#722`.\nRegression testing covers the shared-tag race, prerelease event\nbehavior, dotfile asset labels,\nsame-filename concurrent uploads, and blocked-tag cleanup behavior.\n\nIf you still hit an issue after upgrading, please open a report with the\nbug template and include a minimal repro or sanitized workflow snippet\nwhere possible.\n\n#### What's Changed\n\n##### Bug fixes 🐛\n\n- fix: canonicalize releases after concurrent create by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;746](https://redirect.github.com/softprops/action-gh-release/pull/746)\n- fix: preserve prereleased events for prereleases by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;748](https://redirect.github.com/softprops/action-gh-release/pull/748)\n- fix: restore dotfile asset labels by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;749](https://redirect.github.com/softprops/action-gh-release/pull/749)\n- fix: handle upload already\\_exists races across workflows by\n[@&#8203;api2062](https://redirect.github.com/api2062) in\n[#&#8203;745](https://redirect.github.com/softprops/action-gh-release/pull/745)\n- fix: clean up orphan drafts when tag creation is blocked by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;750](https://redirect.github.com/softprops/action-gh-release/pull/750)\n\n#### New Contributors\n\n- [@&#8203;api2062](https://redirect.github.com/api2062) made their\nfirst contribution in\n[#&#8203;745](https://redirect.github.com/softprops/action-gh-release/pull/745)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2...v2.5.2>\n\n###\n[`v2.5.1`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.5.1)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.5.0...v2.5.1)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n`2.5.1` is a patch release focused on regressions introduced in `2.5.0`\nand on release lookup reliability.\nIt fixes `#713`, addresses `#703`, and fixes `#724`. Regression testing\nshows that\ncurrent `master` no longer reproduces the finalize-race behavior\nreported in `#704` and `#709`.\n\n#### What's Changed\n\n##### Bug fixes 🐛\n\n- fix: fetch correct asset URL after finalization; test; some\nrefactoring by\n[@&#8203;pzhlkj6612](https://redirect.github.com/pzhlkj6612) in\n[#&#8203;738](https://redirect.github.com/softprops/action-gh-release/pull/738)\n- fix: release marked as 'latest' despite make\\_latest: false by\n[@&#8203;Boshen](https://redirect.github.com/Boshen) in\n[#&#8203;715](https://redirect.github.com/softprops/action-gh-release/pull/715)\n- fix: use getReleaseByTag API instead of iterating all releases by\n[@&#8203;kim-em](https://redirect.github.com/kim-em) in\n[#&#8203;725](https://redirect.github.com/softprops/action-gh-release/pull/725)\n\n##### Other Changes 🔄\n\n- dependency updates, including the ESM/runtime compatibility refresh in\n[#&#8203;731](https://redirect.github.com/softprops/action-gh-release/pull/731)\n\n#### New Contributors\n\n- [@&#8203;autarch](https://redirect.github.com/autarch) made their\nfirst contribution in\n[#&#8203;716](https://redirect.github.com/softprops/action-gh-release/pull/716)\n- [@&#8203;pzhlkj6612](https://redirect.github.com/pzhlkj6612) made\ntheir first contribution in\n[#&#8203;738](https://redirect.github.com/softprops/action-gh-release/pull/738)\n- [@&#8203;Boshen](https://redirect.github.com/Boshen) made their first\ncontribution in\n[#&#8203;715](https://redirect.github.com/softprops/action-gh-release/pull/715)\n- [@&#8203;kim-em](https://redirect.github.com/kim-em) made their first\ncontribution in\n[#&#8203;725](https://redirect.github.com/softprops/action-gh-release/pull/725)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2...v2.5.1>\n\n###\n[`v2.5.0`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.5.0)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.4.2...v2.5.0)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Exciting New Features 🎉\n\n- feat: mark release as draft until all artifacts are uploaded by\n[@&#8203;dumbmoron](https://redirect.github.com/dumbmoron) in\n[#&#8203;692](https://redirect.github.com/softprops/action-gh-release/pull/692)\n\n##### Other Changes 🔄\n\n- chore(deps): bump the npm group across 1 directory with 5 updates by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;697](https://redirect.github.com/softprops/action-gh-release/pull/697)\n- chore(deps): bump actions/checkout from 5.0.0 to 5.0.1 in the\ngithub-actions group by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;689](https://redirect.github.com/softprops/action-gh-release/pull/689)\n\n#### New Contributors\n\n- [@&#8203;dumbmoron](https://redirect.github.com/dumbmoron) made their\nfirst contribution in\n[#&#8203;692](https://redirect.github.com/softprops/action-gh-release/pull/692)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2.4.2...v2.5.0>\n\n###\n[`v2.4.2`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.4.2)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.4.1...v2.4.2)\n\n#### What's Changed\n\n##### Exciting New Features 🎉\n\n- feat: Ensure generated release notes cannot be over 125000 characters\nby [@&#8203;BeryJu](https://redirect.github.com/BeryJu) in\n[#&#8203;684](https://redirect.github.com/softprops/action-gh-release/pull/684)\n\n##### Other Changes 🔄\n\n- dependency updates\n\n#### New Contributors\n\n- [@&#8203;BeryJu](https://redirect.github.com/BeryJu) made their first\ncontribution in\n[#&#8203;684](https://redirect.github.com/softprops/action-gh-release/pull/684)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2.4.1...v2.4.2>\n\n###\n[`v2.4.1`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.4.1)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.4.0...v2.4.1)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Other Changes 🔄\n\n- fix(util): support brace expansion globs containing commas in\nparseInputFiles by\n[@&#8203;Copilot](https://redirect.github.com/Copilot) in\n[#&#8203;672](https://redirect.github.com/softprops/action-gh-release/pull/672)\n- fix: gracefully fallback to body when body\\_path cannot be read by\n[@&#8203;Copilot](https://redirect.github.com/Copilot) in\n[#&#8203;671](https://redirect.github.com/softprops/action-gh-release/pull/671)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2...v2.4.1>\n\n###\n[`v2.4.0`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.4.0)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.3.4...v2.4.0)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Exciting New Features 🎉\n\n- feat(action): respect working\\_directory for files globs by\n[@&#8203;stephenway](https://redirect.github.com/stephenway) in\n[#&#8203;667](https://redirect.github.com/softprops/action-gh-release/pull/667)\n\n##### Other Changes 🔄\n\n- chore(deps): bump the npm group with 2 updates by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;668](https://redirect.github.com/softprops/action-gh-release/pull/668)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2.3.4...v2.4.0>\n\n###\n[`v2.3.4`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.3.4)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.3.3...v2.3.4)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Bug fixes 🐛\n\n- fix(action): handle 422 already\\_exists race condition by\n[@&#8203;stephenway](https://redirect.github.com/stephenway) in\n[#&#8203;665](https://redirect.github.com/softprops/action-gh-release/pull/665)\n\n##### Other Changes 🔄\n\n- chore(deps): bump actions/setup-node from 4.4.0 to 5.0.0 in the\ngithub-actions group by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;656](https://redirect.github.com/softprops/action-gh-release/pull/656)\n- chore(deps): bump\n[@&#8203;types/node](https://redirect.github.com/types/node) from\n20.19.11 to 20.19.13 in the npm group by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;655](https://redirect.github.com/softprops/action-gh-release/pull/655)\n- chore(deps): bump vite from 7.0.0 to 7.1.5 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;657](https://redirect.github.com/softprops/action-gh-release/pull/657)\n- chore(deps): bump the npm group across 1 directory with 2 updates by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;662](https://redirect.github.com/softprops/action-gh-release/pull/662)\n- chore(deps): bump the npm group with 3 updates by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;666](https://redirect.github.com/softprops/action-gh-release/pull/666)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2...v2.3.4>\n\n###\n[`v2.3.3`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.3.3)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.3.2...v2.3.3)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Exciting New Features 🎉\n\n- feat: add input option `overwrite_files` by\n[@&#8203;asfernandes](https://redirect.github.com/asfernandes) in\n[#&#8203;343](https://redirect.github.com/softprops/action-gh-release/pull/343)\n\n##### Other Changes 🔄\n\n- dependency updates\n\n#### New Contributors\n\n- [@&#8203;asfernandes](https://redirect.github.com/asfernandes) made\ntheir first contribution in\n[#&#8203;343](https://redirect.github.com/softprops/action-gh-release/pull/343)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2...v2.3.3>\n\n###\n[`v2.3.2`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.3.2)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.3.1...v2.3.2)\n\n- fix: revert fs `readableWebStream` change\n\n###\n[`v2.3.1`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.3.1)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.3.0...v2.3.1)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Bug fixes 🐛\n\n- fix: fix file closing issue by\n[@&#8203;WailGree](https://redirect.github.com/WailGree) in\n[#&#8203;629](https://redirect.github.com/softprops/action-gh-release/pull/629)\n\n#### New Contributors\n\n- [@&#8203;WailGree](https://redirect.github.com/WailGree) made their\nfirst contribution in\n[#&#8203;629](https://redirect.github.com/softprops/action-gh-release/pull/629)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2.3.0...v2.3.1>\n\n###\n[`v2.3.0`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.3.0)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.2.2...v2.3.0)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n- Migrate from jest to vitest\n- Replace `mime` with `mime-types`\n- Bump to use node 24\n- Dependency updates\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2.2.2...v2.3.0>\n\n###\n[`v2.2.2`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.2.2)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.2.1...v2.2.2)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Bug fixes 🐛\n\n- fix: updating release draft status from true to false by\n[@&#8203;galargh](https://redirect.github.com/galargh) in\n[#&#8203;316](https://redirect.github.com/softprops/action-gh-release/pull/316)\n\n##### Other Changes 🔄\n\n- chore: simplify ref\\_type test by\n[@&#8203;steinybot](https://redirect.github.com/steinybot) in\n[#&#8203;598](https://redirect.github.com/softprops/action-gh-release/pull/598)\n- fix(docs): clarify the default for tag\\_name by\n[@&#8203;muzimuzhi](https://redirect.github.com/muzimuzhi) in\n[#&#8203;599](https://redirect.github.com/softprops/action-gh-release/pull/599)\n- test(release): add unit tests when searching for a release by\n[@&#8203;rwaskiewicz](https://redirect.github.com/rwaskiewicz) in\n[#&#8203;603](https://redirect.github.com/softprops/action-gh-release/pull/603)\n- dependency updates\n\n#### New Contributors\n\n- [@&#8203;steinybot](https://redirect.github.com/steinybot) made their\nfirst contribution in\n[#&#8203;598](https://redirect.github.com/softprops/action-gh-release/pull/598)\n- [@&#8203;muzimuzhi](https://redirect.github.com/muzimuzhi) made their\nfirst contribution in\n[#&#8203;599](https://redirect.github.com/softprops/action-gh-release/pull/599)\n- [@&#8203;galargh](https://redirect.github.com/galargh) made their\nfirst contribution in\n[#&#8203;316](https://redirect.github.com/softprops/action-gh-release/pull/316)\n- [@&#8203;rwaskiewicz](https://redirect.github.com/rwaskiewicz) made\ntheir first contribution in\n[#&#8203;603](https://redirect.github.com/softprops/action-gh-release/pull/603)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2.2.1...v2.2.2>\n\n###\n[`v2.2.1`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.2.1)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.2.0...v2.2.1)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Bug fixes 🐛\n\n- fix: big file uploads by\n[@&#8203;xen0n](https://redirect.github.com/xen0n) in\n[#&#8203;562](https://redirect.github.com/softprops/action-gh-release/pull/562)\n\n##### Other Changes 🔄\n\n- chore(deps): bump\n[@&#8203;types/node](https://redirect.github.com/types/node) from\n22.10.1 to 22.10.2 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;559](https://redirect.github.com/softprops/action-gh-release/pull/559)\n- chore(deps): bump\n[@&#8203;types/node](https://redirect.github.com/types/node) from\n22.10.2 to 22.10.5 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;569](https://redirect.github.com/softprops/action-gh-release/pull/569)\n- chore: update error and warning messages for not matching files in\nfiles field by [@&#8203;ytimocin](https://redirect.github.com/ytimocin)\nin\n[#&#8203;568](https://redirect.github.com/softprops/action-gh-release/pull/568)\n\n#### New Contributors\n\n- [@&#8203;ytimocin](https://redirect.github.com/ytimocin) made their\nfirst contribution in\n[#&#8203;568](https://redirect.github.com/softprops/action-gh-release/pull/568)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2.2.0...v2.2.1>\n\n###\n[`v2.2.0`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.2.0)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.1.0...v2.2.0)\n\n#### What's Changed\n\n##### Exciting New Features 🎉\n\n- feat: read the release assets asynchronously by\n[@&#8203;xen0n](https://redirect.github.com/xen0n) in\n[#&#8203;552](https://redirect.github.com/softprops/action-gh-release/pull/552)\n\n##### Bug fixes 🐛\n\n- fix(docs): clarify the default for tag\\_name by\n[@&#8203;alexeagle](https://redirect.github.com/alexeagle) in\n[#&#8203;544](https://redirect.github.com/softprops/action-gh-release/pull/544)\n\n##### Other Changes 🔄\n\n- chore(deps): bump typescript from 5.6.3 to 5.7.2 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;548](https://redirect.github.com/softprops/action-gh-release/pull/548)\n- chore(deps): bump\n[@&#8203;types/node](https://redirect.github.com/types/node) from 22.9.0\nto 22.9.4 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;547](https://redirect.github.com/softprops/action-gh-release/pull/547)\n- chore(deps): bump cross-spawn from 7.0.3 to 7.0.6 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;545](https://redirect.github.com/softprops/action-gh-release/pull/545)\n- chore(deps): bump\n[@&#8203;vercel/ncc](https://redirect.github.com/vercel/ncc) from 0.38.2\nto 0.38.3 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;543](https://redirect.github.com/softprops/action-gh-release/pull/543)\n- chore(deps): bump prettier from 3.3.3 to 3.4.1 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;550](https://redirect.github.com/softprops/action-gh-release/pull/550)\n- chore(deps): bump\n[@&#8203;types/node](https://redirect.github.com/types/node) from 22.9.4\nto 22.10.1 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;551](https://redirect.github.com/softprops/action-gh-release/pull/551)\n- chore(deps): bump prettier from 3.4.1 to 3.4.2 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;554](https://redirect.github.com/softprops/action-gh-release/pull/554)\n\n#### New Contributors\n\n- [@&#8203;alexeagle](https://redirect.github.com/alexeagle) made their\nfirst contribution in\n[#&#8203;544](https://redirect.github.com/softprops/action-gh-release/pull/544)\n- [@&#8203;xen0n](https://redirect.github.com/xen0n) made their first\ncontribution in\n[#&#8203;552](https://redirect.github.com/softprops/action-gh-release/pull/552)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2.1.0...v2.2.0>\n\n###\n[`v2.1.0`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.1.0)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.0.9...v2.1.0)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Exciting New Features 🎉\n\n- feat: add support for release assets with multiple spaces within the\nname by [@&#8203;dukhine](https://redirect.github.com/dukhine) in\n[#&#8203;518](https://redirect.github.com/softprops/action-gh-release/pull/518)\n- feat: preserve upload order by\n[@&#8203;richarddd](https://redirect.github.com/richarddd) in\n[#&#8203;500](https://redirect.github.com/softprops/action-gh-release/pull/500)\n\n##### Other Changes 🔄\n\n- chore(deps): bump\n[@&#8203;types/node](https://redirect.github.com/types/node) from 22.8.2\nto 22.8.7 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;539](https://redirect.github.com/softprops/action-gh-release/pull/539)\n\n#### New Contributors\n\n- [@&#8203;dukhine](https://redirect.github.com/dukhine) made their\nfirst contribution in\n[#&#8203;518](https://redirect.github.com/softprops/action-gh-release/pull/518)\n- [@&#8203;richarddd](https://redirect.github.com/richarddd) made their\nfirst contribution in\n[#&#8203;500](https://redirect.github.com/softprops/action-gh-release/pull/500)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2...v2.1.0>\n\n###\n[`v2.0.9`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.0.9)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.0.8...v2.0.9)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n- maintenance release with updated dependencies\n\n#### New Contributors\n\n- [@&#8203;kbakdev](https://redirect.github.com/kbakdev) made their\nfirst contribution in\n[#&#8203;521](https://redirect.github.com/softprops/action-gh-release/pull/521)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2...v2.0.9>\n\n###\n[`v2.0.8`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.0.8)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.0.7...v2.0.8)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Other Changes 🔄\n\n- chore(deps): bump prettier from 2.8.0 to 3.3.3 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;480](https://redirect.github.com/softprops/action-gh-release/pull/480)\n- chore(deps): bump\n[@&#8203;types/node](https://redirect.github.com/types/node) from\n20.14.9 to 20.14.11 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;483](https://redirect.github.com/softprops/action-gh-release/pull/483)\n- chore(deps): bump\n[@&#8203;octokit/plugin-throttling](https://redirect.github.com/octokit/plugin-throttling)\nfrom 9.3.0 to 9.3.1 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;484](https://redirect.github.com/softprops/action-gh-release/pull/484)\n- chore(deps): bump glob from 10.4.2 to 11.0.0 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;477](https://redirect.github.com/softprops/action-gh-release/pull/477)\n- refactor: write jest config in ts by\n[@&#8203;chenrui333](https://redirect.github.com/chenrui333) in\n[#&#8203;485](https://redirect.github.com/softprops/action-gh-release/pull/485)\n- chore(deps): bump\n[@&#8203;actions/github](https://redirect.github.com/actions/github)\nfrom 5.1.1 to 6.0.0 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;470](https://redirect.github.com/softprops/action-gh-release/pull/470)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2...v2.0.8>\n\n###\n[`v2.0.7`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.0.7)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.0.6...v2.0.7)\n\n<!-- Release notes generated using configuration in .github/release.yml\nat master -->\n\n#### What's Changed\n\n##### Bug fixes 🐛\n\n- Fix missing update release body by\n[@&#8203;FirelightFlagboy](https://redirect.github.com/FirelightFlagboy)\nin\n[#&#8203;365](https://redirect.github.com/softprops/action-gh-release/pull/365)\n\n##### Other Changes 🔄\n\n- Bump\n[@&#8203;octokit/plugin-retry](https://redirect.github.com/octokit/plugin-retry)\nfrom 4.0.3 to 7.1.1 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;443](https://redirect.github.com/softprops/action-gh-release/pull/443)\n- Bump typescript from 4.9.5 to 5.5.2 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;467](https://redirect.github.com/softprops/action-gh-release/pull/467)\n- Bump [@&#8203;types/node](https://redirect.github.com/types/node) from\n20.14.6 to 20.14.8 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;469](https://redirect.github.com/softprops/action-gh-release/pull/469)\n- Bump [@&#8203;types/node](https://redirect.github.com/types/node) from\n20.14.8 to 20.14.9 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;473](https://redirect.github.com/softprops/action-gh-release/pull/473)\n- Bump typescript from 5.5.2 to 5.5.3 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;472](https://redirect.github.com/softprops/action-gh-release/pull/472)\n- Bump ts-jest from 29.1.5 to 29.2.2 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot) in\n[#&#8203;479](https://redirect.github.com/softprops/action-gh-release/pull/479)\n- docs: document that existing releases are updated by\n[@&#8203;jvanbruegge](https://redirect.github.com/jvanbruegge) in\n[#&#8203;474](https://redirect.github.com/softprops/action-gh-release/pull/474)\n\n#### New Contributors\n\n- [@&#8203;jvanbruegge](https://redirect.github.com/jvanbruegge) made\ntheir first contribution in\n[#&#8203;474](https://redirect.github.com/softprops/action-gh-release/pull/474)\n-\n[@&#8203;FirelightFlagboy](https://redirect.github.com/FirelightFlagboy)\nmade their first contribution in\n[#&#8203;365](https://redirect.github.com/softprops/action-gh-release/pull/365)\n\n**Full Changelog**:\n<https://github.com/softprops/action-gh-release/compare/v2.0.6...v2.0.7>\n\n###\n[`v2.0.6`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.0.6)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.0.5...v2.0.6)\n\nmaintenance release with updated dependencies\n\n###\n[`v2.0.5`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.0.5)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.0.4...v2.0.5)\n\n- Factor in file names with spaces when upserting files\n[#&#8203;446](https://redirect.github.com/softprops/action-gh-release/pull/446)\nvia [@&#8203;MystiPanda](https://redirect.github.com/MystiPanda)\n- Improvements to error handling\n[#&#8203;449](https://redirect.github.com/softprops/action-gh-release/pull/449)\nvia [@&#8203;till](https://redirect.github.com/till)\n\n###\n[`v2.0.4`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.0.4)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.0.3...v2.0.4)\n\n- Minor follow up to\n[#&#8203;417](https://redirect.github.com/softprops/action-gh-release/pull/417).\n[#&#8203;425](https://redirect.github.com/softprops/action-gh-release/pull/425)\n\n###\n[`v2.0.3`](https://redirect.github.com/softprops/action-gh-release/compare/v2.0.2...v2.0.3)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.0.2...v2.0.3)\n\n###\n[`v2.0.2`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.0.2)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2.0.1...v2.0.2)\n\n- Revisit approach to\n[#&#8203;384](https://redirect.github.com/softprops/action-gh-release/pull/384)\nmaking unresolved pattern failures opt-in\n[#&#8203;417](https://redirect.github.com/softprops/action-gh-release/pull/417)\n\n###\n[`v2.0.1`](https://redirect.github.com/softprops/action-gh-release/releases/tag/v2.0.1)\n\n[Compare\nSource](https://redirect.github.com/softprops/action-gh-release/compare/v2...v2.0.1)\n\n- Add support for make\\_latest property\n[#&#8203;304](https://redirect.github.com/softprops/action-gh-release/pull/304)\nvia [@&#8203;samueljseay](https://redirect.github.com/samueljseay)\n- Fail run if files setting contains invalid patterns\n[#&#8203;384](https://redirect.github.com/softprops/action-gh-release/pull/384)\nvia [@&#8203;rpdelaney](https://redirect.github.com/rpdelaney)\n- Add support for proxy env variables (don't use node-fetch)\n[#&#8203;386/](https://redirect.github.com/softprops/action-gh-release/pull/386/)\nvia [@&#8203;timor-raiman](https://redirect.github.com/timor-raiman)\n- Suppress confusing warning when input\\_files is empty\n[#&#8203;389](https://redirect.github.com/softprops/action-gh-release/pull/389)\nvia [@&#8203;Drowze](https://redirect.github.com/Drowze)\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend\nRenovate](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0My4xMzIuMSIsInVwZGF0ZWRJblZlciI6IjQzLjE2MC43IiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-05T20:57:16+02:00",
          "tree_id": "cc1439d2840a68625f64a68892db2f31edf17433",
          "url": "https://github.com/slnc/ifchange/commit/5399fb14c3df89feae24f44c802e7d73c077f520"
        },
        "date": 1778007542305,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3492586,
            "range": "± 64953",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 5352871,
            "range": "± 38646",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 28110436,
            "range": "± 933839",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 45520755,
            "range": "± 445471",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "5b95f0c8037291d6d6c073460e86bceb5081fac3",
          "message": "chore(deps): update all non-security dependencies (#44)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change |\n|---|---|---|---|\n|\n[actions/create-github-app-token](https://redirect.github.com/actions/create-github-app-token)\n([changelog](https://redirect.github.com/actions/create-github-app-token/compare/1b10c78c7865c340bc4f6099eb2f838309f1e8c3..bcd2ba49218906704ab6c1aa796996da409d3eb1))\n| action | digest | `1b10c78` → `bcd2ba4` |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | patch | `v46.1.12` → `v46.1.14` |\n|\n[sigstore/cosign-installer](https://redirect.github.com/sigstore/cosign-installer)\n| action | patch | `v4.1.1` → `v4.1.2` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/1c95de87e1be659ee8db85275ffcf7b0ddaf320b..db5f2b269964e5b65b66c95c5abab5f79a135fc3))\n| action | digest | `1c95de8` → `db5f2b2` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/94cf54928bb4181ff5cb48ff27304503c9db4050..f7ae479469b4c4fb5c1818615346605e61b5dc27))\n| action | digest | `94cf549` → `f7ae479` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/c883cf2e122b1a3caf2f74c7aa62527685828fde..71c7db9362a5b16f046b8df34ae2c654b1575139))\n| action | digest | `c883cf2` → `71c7db9` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/d4c2ca7660e25ec0bb6ef4422b6c623acab477cd..d6b20027cf9855c62d123264e9b666cc5dd73b19))\n| action | digest | `d4c2ca7` → `d6b2002` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/f7e9f60cbb6fd0974db97e1044fe80439a7d98a5..ea85faa6acd705ad6d40586db99f1a70b09c2929))\n| action | digest | `f7e9f60` → `ea85faa` |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>renovatebot/github-action (renovatebot/github-action)</summary>\n\n###\n[`v46.1.14`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.14)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.13...v46.1.14)\n\n##### Documentation\n\n- Revise Fine-grained Personal Access Tokens section\n([#&#8203;1030](https://redirect.github.com/renovatebot/github-action/issues/1030))\n([fef7882](https://redirect.github.com/renovatebot/github-action/commit/fef7882e2c7377fd438898944dd399f6d7be271e))\n- set `RENOVATE_PLATFORM_COMMIT` to `enabled`\n([#&#8203;1029](https://redirect.github.com/renovatebot/github-action/issues/1029))\n([9d07dfa](https://redirect.github.com/renovatebot/github-action/commit/9d07dfa4f7a8ee66518d1b08f33ae9814d244dda))\n- update references to renovatebot/github-action to v46.1.13\n([9a41b99](https://redirect.github.com/renovatebot/github-action/commit/9a41b990c5902829643afc33fd4d5a6f536b36cf))\n\n##### Miscellaneous Chores\n\n- cleanup\n([8abcd0e](https://redirect.github.com/renovatebot/github-action/commit/8abcd0e9f084bb83d0df844052c4b31b39f60ef2))\n- **deps:** update commitlint monorepo to v20.5.3\n([a4e124d](https://redirect.github.com/renovatebot/github-action/commit/a4e124de37c0841853e802687889d3ddb86e4f54))\n- **deps:** update dependency globals to v17.6.0\n([d5ca6d4](https://redirect.github.com/renovatebot/github-action/commit/d5ca6d4cf379c9db32366fd12dfb619d7baffa36))\n- **deps:** update dependency typescript-eslint to v8.59.1\n([1dd2319](https://redirect.github.com/renovatebot/github-action/commit/1dd2319cb41680fb027ac17b8703e7fdb3f35e35))\n- enable pnpm `minimumReleaseAge`\n([00a8327](https://redirect.github.com/renovatebot/github-action/commit/00a83273b5ee2973abb913a7bc81e3ee6cbcebd2))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([f6821a2](https://redirect.github.com/renovatebot/github-action/commit/f6821a23ac87497dc0625f5c60001d5eb85d23ef))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.160.7\n([1189f69](https://redirect.github.com/renovatebot/github-action/commit/1189f69d1f9835d1c90b27a3b0f679e21f0e1d20))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.162.0\n([43d0a48](https://redirect.github.com/renovatebot/github-action/commit/43d0a48b2590acc66b04f9c04fe44d8b66210d76))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.163.0\n([61a1654](https://redirect.github.com/renovatebot/github-action/commit/61a1654b1a1e4ce5e9bb0905af986b1357b0d427))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.163.1\n([4226876](https://redirect.github.com/renovatebot/github-action/commit/42268768581691fe71bebc5d4a54e979b343d643))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.163.2\n([b3318e0](https://redirect.github.com/renovatebot/github-action/commit/b3318e0a24aa6e5849ee6e2783ae9d048b8ffb3e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.163.4\n([09fe3e9](https://redirect.github.com/renovatebot/github-action/commit/09fe3e9361ed5b46f5871b3d3d30b89138fb8cd7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.164.0\n([5736585](https://redirect.github.com/renovatebot/github-action/commit/5736585dd1f36606bb51e36580751eb8b2f927aa))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.164.1\n([8b164cc](https://redirect.github.com/renovatebot/github-action/commit/8b164cce79c2d3e1b0378b414055aa32c2e2396b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.164.2\n([44728cc](https://redirect.github.com/renovatebot/github-action/commit/44728cc6496f5d57c674def5fe4437bf43dfb744))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.165.0\n([bde1da1](https://redirect.github.com/renovatebot/github-action/commit/bde1da1de34c74300c4145d5d36145ab0ac403a3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.166.0\n([#&#8203;1031](https://redirect.github.com/renovatebot/github-action/issues/1031))\n([4b957d1](https://redirect.github.com/renovatebot/github-action/commit/4b957d1cabe8967b8d3d4d1d5e72c336f93acc2c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.166.2\n([499cfeb](https://redirect.github.com/renovatebot/github-action/commit/499cfeb9d6d64e295dbabdc03d6811302dfb44d0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.166.3\n([fe8a943](https://redirect.github.com/renovatebot/github-action/commit/fe8a9436e271c3ae9d0134419fbbbf57fe901665))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.167.0\n([f8ca6db](https://redirect.github.com/renovatebot/github-action/commit/f8ca6db77039c7b2df300bf1c0008bb6ca48feb9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.168.4\n([2e15d66](https://redirect.github.com/renovatebot/github-action/commit/2e15d66203e5e5669337f080d41d707e2e30245c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.168.5\n([a87ee3d](https://redirect.github.com/renovatebot/github-action/commit/a87ee3d8ae59775aeabb41bff8b9dffa2a9850dd))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.168.6\n([683e7dd](https://redirect.github.com/renovatebot/github-action/commit/683e7dd082e83899dad9e727c8b22e9c472523eb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.169.0\n([f6166e7](https://redirect.github.com/renovatebot/github-action/commit/f6166e7f7b6e4e444589ac774306a55697362bed))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.169.4\n([f1f81f9](https://redirect.github.com/renovatebot/github-action/commit/f1f81f959e2f65dfc38f6a71c5720914ad73c37c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.0\n([5473f54](https://redirect.github.com/renovatebot/github-action/commit/5473f54a8f760978d6a2cec08a5e261ce8f0b35e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.12\n([b47aa13](https://redirect.github.com/renovatebot/github-action/commit/b47aa135111049a8f220c25f98f281cac991a585))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.13\n([7e8834d](https://redirect.github.com/renovatebot/github-action/commit/7e8834d80efbe46cdcd336f7d8335e94bf5d85e6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.14\n([9b5f9e6](https://redirect.github.com/renovatebot/github-action/commit/9b5f9e6c8f97c2064cef2ba7b7459f424722c8f6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.15\n([98631e8](https://redirect.github.com/renovatebot/github-action/commit/98631e88b8dfa52ea1da739e21e1969f04e88051))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.16\n([ab997a9](https://redirect.github.com/renovatebot/github-action/commit/ab997a9588a5a8c80507974d19166d0db4087947))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.17\n([24a51e0](https://redirect.github.com/renovatebot/github-action/commit/24a51e0fd8b1677ce32e8c45c661af3f0b5680c6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.18\n([f82d2cd](https://redirect.github.com/renovatebot/github-action/commit/f82d2cd716eb8043a8f8d8458cdcff924d64e4a1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.19\n([3d684f2](https://redirect.github.com/renovatebot/github-action/commit/3d684f2e0788a79e4b276480aaf841539b1899de))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.20\n([d7afc6b](https://redirect.github.com/renovatebot/github-action/commit/d7afc6be62e2f314c2e76e6310125bf53563e19d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.3\n([306f0c9](https://redirect.github.com/renovatebot/github-action/commit/306f0c9105ab6cd95a0d354b1539d51731646012))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.8\n([f0eea19](https://redirect.github.com/renovatebot/github-action/commit/f0eea19bf3bb50cd26effe5e04e7d78d4c7f56b3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.170.9\n([f3af74e](https://redirect.github.com/renovatebot/github-action/commit/f3af74eb2fa5d6b11658e5b26cf601faf2963d37))\n\n###\n[`v46.1.13`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.13)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.12...v46.1.13)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.12\n([a871d4d](https://redirect.github.com/renovatebot/github-action/commit/a871d4d5460d222ef1b9b6d9c7c9a9224e582780))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency\n[@&#8203;commitlint/cli](https://redirect.github.com/commitlint/cli) to\nv20.5.2\n([67a74d1](https://redirect.github.com/renovatebot/github-action/commit/67a74d123d2876d138af089da96b130b49963b52))\n- **deps:** update pnpm to v10.33.1\n([5932d6c](https://redirect.github.com/renovatebot/github-action/commit/5932d6c4e6423886397f74fa3e1f43f75d08b639))\n- **deps:** update pnpm to v10.33.2\n([580c97f](https://redirect.github.com/renovatebot/github-action/commit/580c97f45b94ac6c4cf344cae6557fa67ffcf1e6))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([d044e7d](https://redirect.github.com/renovatebot/github-action/commit/d044e7df57b284a83ba0184247f960f00ca99d19))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.159.1\n([a7db9c3](https://redirect.github.com/renovatebot/github-action/commit/a7db9c38fdfec235881c95a3f634d0e98351a897))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.159.2\n([f9133ef](https://redirect.github.com/renovatebot/github-action/commit/f9133ef80db08316ae9064a6639804e2781bf4ac))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.160.0\n([212d525](https://redirect.github.com/renovatebot/github-action/commit/212d52574e89808037dd90d27dad2a1ea2f69f22))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.160.1\n([e3443ce](https://redirect.github.com/renovatebot/github-action/commit/e3443ceef9af4bfb10853b55f8a23c5625289bb8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.160.2\n([833041b](https://redirect.github.com/renovatebot/github-action/commit/833041bb68593fa1d2e2704abedd40037914481b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.160.4\n([60cc865](https://redirect.github.com/renovatebot/github-action/commit/60cc8654e18da2e1d7164c13b1437fcf26a1dce8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.160.5\n([2c7567a](https://redirect.github.com/renovatebot/github-action/commit/2c7567a8f829497ca73badab029c722f61e0c561))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.160.6\n([35caad2](https://redirect.github.com/renovatebot/github-action/commit/35caad2c6a948000e0be2215db7dcdbf0c183541))\n\n</details>\n\n<details>\n<summary>sigstore/cosign-installer (sigstore/cosign-installer)</summary>\n\n###\n[`v4.1.2`](https://redirect.github.com/sigstore/cosign-installer/releases/tag/v4.1.2)\n\n[Compare\nSource](https://redirect.github.com/sigstore/cosign-installer/compare/v4.1.1...v4.1.2)\n\n#### What's Changed\n\n- Bump cosign to 3.0.6 in\n[#&#8203;232](https://redirect.github.com/sigstore/cosign-installer/pull/232)\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend\nRenovate](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0My4xNzAuMjIiLCJ1cGRhdGVkSW5WZXIiOiI0My4xODIuMiIsInRhcmdldEJyYW5jaCI6Im1haW4iLCJsYWJlbHMiOltdfQ==-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-05-18T11:32:20+02:00",
          "tree_id": "9092f2f20c1e45235403cddf2f15524b846ec59e",
          "url": "https://github.com/slnc/ifchange/commit/5b95f0c8037291d6d6c073460e86bceb5081fac3"
        },
        "date": 1779096854006,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4359692,
            "range": "± 99336",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6883497,
            "range": "± 256017",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 34905040,
            "range": "± 1111409",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 51771847,
            "range": "± 589140",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3e86ff6016a4b22b28891d0070dbbd3f1fc4e4c2",
          "message": "chore(deps): update all non-security dependencies (#45)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change |\n|---|---|---|---|\n|\n[SonarSource/sonarqube-scan-action](https://redirect.github.com/SonarSource/sonarqube-scan-action)\n([changelog](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/59db25f34e16620e48ab4bb9e4a5dce155cb5432..713881670b6b3676cda39549040e2d88c70d582e))\n| action | digest | `59db25f` → `7138816` |\n| [actions/checkout](https://redirect.github.com/actions/checkout)\n([changelog](https://redirect.github.com/actions/checkout/compare/de0fac2e4500dabe0009e67214ff5f5447ce83dd..df4cb1c069e1874edd31b4311f1884172cec0e10))\n| action | digest | `de0fac2` → `df4cb1c` |\n|\n[codecov/codecov-action](https://redirect.github.com/codecov/codecov-action)\n([changelog](https://redirect.github.com/codecov/codecov-action/compare/57e3a136b779b570ffcdbf80b3bdc90e7fab3de2..fb8b3582c8e4def4969c97caa2f19720cb33a72f))\n| action | digest | `57e3a13` → `fb8b358` |\n|\n[ignore](https://redirect.github.com/BurntSushi/ripgrep/tree/master/crates/ignore)\n([source](https://redirect.github.com/BurntSushi/ripgrep/tree/HEAD/crates/ignore))\n| dependencies | patch | `0.4.25` → `0.4.26` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/db5f2b269964e5b65b66c95c5abab5f79a135fc3..492cad282ff2bc751208d9bdcbbcce57c3a90925))\n| action | digest | `db5f2b2` → `492cad2` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/f7ae479469b4c4fb5c1818615346605e61b5dc27..08b635a8ab62d28d92494f1a6ebd22feeb2be229))\n| action | digest | `f7ae479` → `08b635a` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/71c7db9362a5b16f046b8df34ae2c654b1575139..207db25e3309ba77fd341011e025bea05ac3707d))\n| action | digest | `71c7db9` → `207db25` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/d6b20027cf9855c62d123264e9b666cc5dd73b19..d56616f1be134d33d513c59d577b2c0142b64a83))\n| action | digest | `d6b2002` → `d56616f` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/ea85faa6acd705ad6d40586db99f1a70b09c2929..7592c42bf2ad6c1ec310b104c6d38c635cd4ece9))\n| action | digest | `ea85faa` → `7592c42` |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>BurntSushi/ripgrep (ignore)</summary>\n\n###\n[`v0.4.26`](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.25...ignore-0.4.26)\n\n[Compare\nSource](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.25...ignore-0.4.26)\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend\nRenovate](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0My4xOTUuMyIsInVwZGF0ZWRJblZlciI6IjQzLjIxOC4wIiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-06-10T12:04:21+02:00",
          "tree_id": "f84f84be2476b58e458eb6d5554bb203275add3a",
          "url": "https://github.com/slnc/ifchange/commit/3e86ff6016a4b22b28891d0070dbbd3f1fc4e4c2"
        },
        "date": 1781086005470,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4538245,
            "range": "± 42064",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6975247,
            "range": "± 122557",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37773902,
            "range": "± 1695676",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 58418715,
            "range": "± 436230",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd8ec2cb3f1b40bbb48da06985d2924aaa9ef1d7",
          "message": "chore(deps): update all non-security dependencies to v7 (#47)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change |\n|---|---|---|---|\n| [actions/checkout](https://redirect.github.com/actions/checkout) |\naction | major | `v6` → `v7` |\n|\n[codecov/codecov-action](https://redirect.github.com/codecov/codecov-action)\n| action | major | `v6` → `v7` |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>actions/checkout (actions/checkout)</summary>\n\n###\n[`v7.0.0`](https://redirect.github.com/actions/checkout/blob/HEAD/CHANGELOG.md#v700)\n\n[Compare\nSource](https://redirect.github.com/actions/checkout/compare/v7.0.0...v7.0.0)\n\n- Block checking out fork PR for pull\\_request\\_target and workflow\\_run\nby [@&#8203;aiqiaoy](https://redirect.github.com/aiqiaoy) in\n[#&#8203;2454](https://redirect.github.com/actions/checkout/pull/2454)\n- Bump actions/publish-immutable-action from 0.0.3 to 0.0.4 in the\nminor-actions-dependencies group across 1 directory by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;2458](https://redirect.github.com/actions/checkout/pull/2458)\n- Bump flatted from 3.3.1 to 3.4.2 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;2460](https://redirect.github.com/actions/checkout/pull/2460)\n- Bump js-yaml from 4.1.0 to 4.2.0 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;2461](https://redirect.github.com/actions/checkout/pull/2461)\n- Bump [@&#8203;actions/core](https://redirect.github.com/actions/core)\nand\n[@&#8203;actions/tool-cache](https://redirect.github.com/actions/tool-cache)\nand Remove uuid by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;2459](https://redirect.github.com/actions/checkout/pull/2459)\n- upgrade module to esm and update dependencies by\n[@&#8203;aiqiaoy](https://redirect.github.com/aiqiaoy) in\n[#&#8203;2463](https://redirect.github.com/actions/checkout/pull/2463)\n- Bump the minor-npm-dependencies group across 1 directory with 3\nupdates by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;2462](https://redirect.github.com/actions/checkout/pull/2462)\n\n###\n[`v7`](https://redirect.github.com/actions/checkout/blob/HEAD/CHANGELOG.md#v700)\n\n[Compare\nSource](https://redirect.github.com/actions/checkout/compare/v6.0.3...v7.0.0)\n\n- Block checking out fork PR for pull\\_request\\_target and workflow\\_run\nby [@&#8203;aiqiaoy](https://redirect.github.com/aiqiaoy) in\n[#&#8203;2454](https://redirect.github.com/actions/checkout/pull/2454)\n- Bump actions/publish-immutable-action from 0.0.3 to 0.0.4 in the\nminor-actions-dependencies group across 1 directory by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;2458](https://redirect.github.com/actions/checkout/pull/2458)\n- Bump flatted from 3.3.1 to 3.4.2 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;2460](https://redirect.github.com/actions/checkout/pull/2460)\n- Bump js-yaml from 4.1.0 to 4.2.0 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;2461](https://redirect.github.com/actions/checkout/pull/2461)\n- Bump [@&#8203;actions/core](https://redirect.github.com/actions/core)\nand\n[@&#8203;actions/tool-cache](https://redirect.github.com/actions/tool-cache)\nand Remove uuid by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;2459](https://redirect.github.com/actions/checkout/pull/2459)\n- upgrade module to esm and update dependencies by\n[@&#8203;aiqiaoy](https://redirect.github.com/aiqiaoy) in\n[#&#8203;2463](https://redirect.github.com/actions/checkout/pull/2463)\n- Bump the minor-npm-dependencies group across 1 directory with 3\nupdates by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;2462](https://redirect.github.com/actions/checkout/pull/2462)\n\n</details>\n\n<details>\n<summary>codecov/codecov-action (codecov/codecov-action)</summary>\n\n###\n[`v7.0.0`](https://redirect.github.com/codecov/codecov-action/releases/tag/v7.0.0)\n\n[Compare\nSource](https://redirect.github.com/codecov/codecov-action/compare/v7.0.0...v7.0.0)\n\n⚠️ Due to migration issues with keybase, we are unable to update our\nkeys under the `codecovsecurity` account. We have deleted the account\nand are using `codecovsecops` with the original gpg key\n\n#### What's Changed\n\n- ci: remove Enforce License Compliance workflow by\n[@&#8203;thomasrockhu-codecov](https://redirect.github.com/thomasrockhu-codecov)\nin\n[#&#8203;1950](https://redirect.github.com/codecov/codecov-action/pull/1950)\n- chore(release): 7.0.0 by\n[@&#8203;thomasrockhu-codecov](https://redirect.github.com/thomasrockhu-codecov)\nin\n[#&#8203;1957](https://redirect.github.com/codecov/codecov-action/pull/1957)\n\n**Full Changelog**:\n<https://github.com/codecov/codecov-action/compare/v6.0.1...v7.0.0>\n\n###\n[`v7`](https://redirect.github.com/codecov/codecov-action/compare/v6.0.2...v7.0.0)\n\n[Compare\nSource](https://redirect.github.com/codecov/codecov-action/compare/v6.0.2...v7.0.0)\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n🔕 **Ignore**: Close this PR and you won't be reminded about these\nupdates again.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend\nRenovate](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0My4yMjMuMCIsInVwZGF0ZWRJblZlciI6IjQzLjIzNi4wIiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-17T04:53:01+02:00",
          "tree_id": "91163b82e8476ff78e0b3a9a4b482e851d891730",
          "url": "https://github.com/slnc/ifchange/commit/bd8ec2cb3f1b40bbb48da06985d2924aaa9ef1d7"
        },
        "date": 1784256935430,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4334439,
            "range": "± 73658",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7023376,
            "range": "± 288379",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 38050617,
            "range": "± 2474597",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 55418100,
            "range": "± 949570",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cd7efd7d0fde568d47b8121324fa2a2d4dc12cd8",
          "message": "fix(deps): bump crossbeam-epoch and anyhow to clear RUSTSEC advisories (#49)\n\n## Problem\n\nThe `Security audit` CI job (`cargo audit`) fails on `main` and\ntherefore on every open PR, including the Renovate PRs #46 and #48.\nBecause `cargo audit` fetches the advisory DB live, this started failing\nwithout any code change on our side.\n\nReproduced locally on the current `main`:\n\n- **RUSTSEC-2026-0204** - `crossbeam-epoch` 0.9.18, invalid pointer\ndereference in the `fmt::Pointer` impl for `Atomic`/`Shared`. Classed as\na *vulnerability*, so it fails the job. Requires `>=0.9.20`.\n- **RUSTSEC-2026-0190** - `anyhow` 1.0.102, unsoundness in\n`Error::downcast_mut()`. Only a warning, non-fatal, but cleared here\ntoo.\n\nBoth crates are transitive-only (`crossbeam-epoch` via `ignore` and\n`rayon`), so no manifest change is needed.\n\n## Change\n\nLockfile-only bumps:\n\n- `crossbeam-epoch` 0.9.18 -> 0.9.20\n- `anyhow` 1.0.102 -> 1.0.104\n\n## Verification\n\n- `cargo audit` - clean, no vulnerabilities and no warnings\n- `cargo fmt --check` - clean\n- `cargo clippy --all-targets --all-features -- -D warnings` - clean\n- `cargo test` - 39 passed, 0 failed\n\n## Note\n\nThis unblocks #46 and #48, whose `Security audit` failures were caused\nby this and not by anything in those PRs (both only change GitHub\nActions pin SHAs).",
          "timestamp": "2026-07-29T21:20:43+02:00",
          "tree_id": "effb058ee99431ecb81141722676cb1c43bcab3b",
          "url": "https://github.com/slnc/ifchange/commit/cd7efd7d0fde568d47b8121324fa2a2d4dc12cd8"
        },
        "date": 1785352973307,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4353126,
            "range": "± 37815",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7043682,
            "range": "± 103767",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 36731714,
            "range": "± 1554300",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 52543736,
            "range": "± 642534",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6153e9ce349bdf7b7d67775e81da7c45219588bb",
          "message": "chore(deps): update all non-security dependencies (#46)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change | Pending |\n|---|---|---|---|---|\n|\n[SonarSource/sonarqube-scan-action](https://redirect.github.com/SonarSource/sonarqube-scan-action)\n([changelog](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/713881670b6b3676cda39549040e2d88c70d582e..22918119ff8e1ca75a623e15c8296b6ea4fbe28f))\n| action | digest | `7138816` → `2291811` | |\n| [actions/setup-node](https://redirect.github.com/actions/setup-node)\n([changelog](https://redirect.github.com/actions/setup-node/compare/48b55a011bda9f5d6aeb4c2d9c7362e8dae4041e..249970729cb0ef3589644e2896645e5dc5ba9c38))\n| action | digest | `48b55a0` → `2499707` | |\n|\n[actions/setup-python](https://redirect.github.com/actions/setup-python)\n([changelog](https://redirect.github.com/actions/setup-python/compare/a309ff8b426b58ec0e2a45f0f869d46889d02405..ece7cb06caefa5fff74198d8649806c4678c61a1))\n| action | digest | `a309ff8` → `ece7cb0` | |\n|\n[dtolnay/rust-toolchain](https://redirect.github.com/dtolnay/rust-toolchain)\n([changelog](https://redirect.github.com/dtolnay/rust-toolchain/compare/29eef336d9b2848a0b548edc03f92a220660cdb8..4be7066ada62dd38de10e7b70166bc74ed198c30))\n| action | digest | `29eef33` → `4be7066` | |\n|\n[ignore](https://redirect.github.com/BurntSushi/ripgrep/tree/master/crates/ignore)\n([source](https://redirect.github.com/BurntSushi/ripgrep/tree/HEAD/crates/ignore))\n| dependencies | patch | `0.4.26` → `0.4.28` | `0.4.29` |\n| [regex](https://redirect.github.com/rust-lang/regex) | dependencies |\nminor | `1.12.3` → `1.13.0` | `1.13.1` |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | patch | `v46.1.14` → `v46.1.18` | `v46.1.19` |\n|\n[rust-lang/crates-io-auth-action](https://redirect.github.com/rust-lang/crates-io-auth-action)\n| action | patch | `v1.0.4` → `v1.0.5` | |\n|\n[softprops/action-gh-release](https://redirect.github.com/softprops/action-gh-release)\n([changelog](https://redirect.github.com/softprops/action-gh-release/compare/b4309332981a82ec1c5618f44dd2e27cc8bfbfda..3d0d9888cb7fd7b750713d6e236d1fcb99157228))\n| action | digest | `b430933` → `3d0d988` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/492cad282ff2bc751208d9bdcbbcce57c3a90925..9458fed45835344deb5e69e06e831be047c96abf))\n| action | digest | `492cad2` → `9458fed` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/08b635a8ab62d28d92494f1a6ebd22feeb2be229..b3acd5417a6eccf7e7f11042455fe275eebb2fb9))\n| action | digest | `08b635a` → `b3acd54` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/207db25e3309ba77fd341011e025bea05ac3707d..bc3b09ae238e71582e6bee12598253941ac0845a))\n| action | digest | `207db25` → `bc3b09a` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/d56616f1be134d33d513c59d577b2c0142b64a83..dd8818a5aa91f719916df68d974dfd9c95d29899))\n| action | digest | `d56616f` → `dd8818a` | |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/7592c42bf2ad6c1ec310b104c6d38c635cd4ece9..782607f383d1c9d72a26177e2594cd8dad0f3840))\n| action | digest | `7592c42` → `782607f` | |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>BurntSushi/ripgrep (ignore)</summary>\n\n###\n[`v0.4.28`](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.27...ignore-0.4.28)\n\n[Compare\nSource](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.27...ignore-0.4.28)\n\n###\n[`v0.4.27`](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.26...ignore-0.4.27)\n\n[Compare\nSource](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.26...ignore-0.4.27)\n\n</details>\n\n<details>\n<summary>rust-lang/regex (regex)</summary>\n\n###\n[`v1.13.0`](https://redirect.github.com/rust-lang/regex/blob/HEAD/CHANGELOG.md#1130-2026-07-09)\n\n[Compare\nSource](https://redirect.github.com/rust-lang/regex/compare/1.12.4...1.13.0)\n\n\\===================\nThis release includes a new API, a `regex!` macro, for lazy compilation\nof\na regex from a string literal. If you use regexes a lot, it's likely\nyou've\nalready written one exactly like it. The new macro can be used like\nthis:\n\n```rust\nuse regex::regex;\n\nfn is_match(line: &str) -> bool {\n    // The regex will be compiled approximately once and reused automatically.\n    // This avoids the footgun of using `Regex::new` here, which would\n    // guarantee that it would be compiled every time this routine is called.\n    // This would likely make this routine much slower than it needs to be.\n    regex!(r\"bar|baz\").is_match(line)\n}\n\nlet hay = \"\\\npath/to/foo:54:Blue Harvest\npath/to/bar:90:Something, Something, Something, Dark Side\npath/to/baz:3:It's a Trap!\n\";\n\nlet matches = hay.lines().filter(|line| is_match(line)).count();\nassert_eq!(matches, 2);\n```\n\nImprovements:\n\n- [#&#8203;709](https://redirect.github.com/rust-lang/regex/issues/709):\nAdd a new `regex!` macro for efficient and automatic reuse of a compiled\nregex.\n\n###\n[`v1.12.4`](https://redirect.github.com/rust-lang/regex/blob/HEAD/CHANGELOG.md#1124-2026-06-09)\n\n[Compare\nSource](https://redirect.github.com/rust-lang/regex/compare/1.12.3...1.12.4)\n\n\\===================\nThis release includes a performance optimization for compilation of\nregexes\nwith very large character classes.\n\nImprovements:\n\n- [#&#8203;1308](https://redirect.github.com/rust-lang/regex/pull/1308):\nAvoid re-canonicalizing the entire interval set when pushing new class\nranges.\n\n</details>\n\n<details>\n<summary>renovatebot/github-action (renovatebot/github-action)</summary>\n\n###\n[`v46.1.18`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.18)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.17...v46.1.18)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.17\n([e08f9b5](https://redirect.github.com/renovatebot/github-action/commit/e08f9b5f51990fb5e7915b73a4183667ffdebff2))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency globals to v17.7.0\n([9cd2f5f](https://redirect.github.com/renovatebot/github-action/commit/9cd2f5f3e0d39bce4e8f2341b0c422aef6fe5510))\n- **deps:** update dependency prettier to v3.8.5\n([543e0b8](https://redirect.github.com/renovatebot/github-action/commit/543e0b80377c8e3e178a52d7ae1c61e394ac3dee))\n- **deps:** update dependency prettier to v3.9.0\n([7a83661](https://redirect.github.com/renovatebot/github-action/commit/7a836616f2e192c0c82e749f84f9a897ab8d7fe0))\n- **deps:** update dependency prettier to v3.9.1\n([e40b9a5](https://redirect.github.com/renovatebot/github-action/commit/e40b9a5a900d094f22243488bb8170c8b172438e))\n- **deps:** update dependency typescript-eslint to v8.62.0\n([7a04bbb](https://redirect.github.com/renovatebot/github-action/commit/7a04bbbd989ae8fc224ba5ddd0d1a30610b4d6ac))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([e8d6d1f](https://redirect.github.com/renovatebot/github-action/commit/e8d6d1f6538b8996807f6f3b5f9be6b02f3e288c))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.247.0\n([543ac30](https://redirect.github.com/renovatebot/github-action/commit/543ac303c77c26081274970b9dd6a3824dafc181))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.247.1\n([3977f4c](https://redirect.github.com/renovatebot/github-action/commit/3977f4c75959218a2411981caaa6bda597c386d2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.248.0\n([e840948](https://redirect.github.com/renovatebot/github-action/commit/e84094888b47434d3a7b62a57a40c53ee1ac23b9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.249.0\n([66be7e2](https://redirect.github.com/renovatebot/github-action/commit/66be7e2434b3440d251ebd9053f2064a4af1feef))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.249.1\n([07b88f7](https://redirect.github.com/renovatebot/github-action/commit/07b88f7f4d5d27654e489c96eb1901f0e30295a1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.249.2\n([f331b5b](https://redirect.github.com/renovatebot/github-action/commit/f331b5bd728058317d9ea243a490b095b8f481f3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.249.3\n([ef1c310](https://redirect.github.com/renovatebot/github-action/commit/ef1c310a6aa77c10f44fbc8f3fa362fbb94ca056))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.249.4\n([8c1700a](https://redirect.github.com/renovatebot/github-action/commit/8c1700aaef321b15fb7e1b3e5d4726311dfe107f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.249.5\n([eab8eef](https://redirect.github.com/renovatebot/github-action/commit/eab8eef329647a5019ed31e84321dcade511430e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.249.6\n([7d1c9d9](https://redirect.github.com/renovatebot/github-action/commit/7d1c9d9894c17879f2a09fc8dce6ef0b096ee01f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.249.7\n([a778e07](https://redirect.github.com/renovatebot/github-action/commit/a778e0735df5241a421dcc951f7e8439782e05a3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.250.0\n([0a2d444](https://redirect.github.com/renovatebot/github-action/commit/0a2d444482a4400b2608b8aa27bccd5490d98b0f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.251.0\n([8678e9a](https://redirect.github.com/renovatebot/github-action/commit/8678e9a5198646f2380465096535a3fc877879d6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.251.1\n([889c7a7](https://redirect.github.com/renovatebot/github-action/commit/889c7a737313a3fec1e94ff44aa29bf4db11309c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.251.2\n([d62cde9](https://redirect.github.com/renovatebot/github-action/commit/d62cde9796bd0d4a9f4234d08d16493ea383edf1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.251.3\n([46435a6](https://redirect.github.com/renovatebot/github-action/commit/46435a65822d1c5cc00ab23089dbd9c97f82c48e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.252.0\n([2814191](https://redirect.github.com/renovatebot/github-action/commit/2814191f422f4546bd95bfa3190ef5b2095c3f7f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.252.1\n([6ad9815](https://redirect.github.com/renovatebot/github-action/commit/6ad98152fbdd85a6fde1885e71f8b08d8a383b0a))\n\n###\n[`v46.1.17`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.17)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.16...v46.1.17)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.16\n([fe5fe9b](https://redirect.github.com/renovatebot/github-action/commit/fe5fe9b7c2917fa7acfe053ceba30f93ced41c7f))\n\n##### Miscellaneous Chores\n\n- **deps:** update actions/cache action to v5.1.0\n([68d0678](https://redirect.github.com/renovatebot/github-action/commit/68d0678bac999df1153d9cd44ab14e9fdcad6553))\n- **deps:** update dependency lint-staged to v17.0.8\n([3596cfc](https://redirect.github.com/renovatebot/github-action/commit/3596cfc5599e0686b41b6ac7fbfbb26082fbf64b))\n- **deps:** update linters\n([db46956](https://redirect.github.com/renovatebot/github-action/commit/db469564c99670e3e691d4ea205fc4270fe860c7))\n- **deps:** update node.js to v24.18.0\n([8e54d20](https://redirect.github.com/renovatebot/github-action/commit/8e54d20b6816c30cf3c5517bb4260159e7edade7))\n- **deps:** update pnpm to v10.34.4\n([d1252f8](https://redirect.github.com/renovatebot/github-action/commit/d1252f8ab68c180aeecca824bffcb451ed49d408))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([732b1ba](https://redirect.github.com/renovatebot/github-action/commit/732b1baa8833bc4073a57618408e206ef7589888))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.234.1\n([9eec991](https://redirect.github.com/renovatebot/github-action/commit/9eec991cfc401c04d4e23d3807031a93e116fa27))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.235.0\n([25a2109](https://redirect.github.com/renovatebot/github-action/commit/25a2109f096ffa17d6a0e2d1e0eec924e99ee611))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.235.1\n([0b81c4e](https://redirect.github.com/renovatebot/github-action/commit/0b81c4e741aadac3d91d62de065f81e186c12725))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.235.2\n([b9dd808](https://redirect.github.com/renovatebot/github-action/commit/b9dd8083772f56195dd638c62e4e5e3d30995513))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.236.0\n([a637622](https://redirect.github.com/renovatebot/github-action/commit/a637622c423eff3db4ba665408a082a901a09518))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.237.0\n([27d53a3](https://redirect.github.com/renovatebot/github-action/commit/27d53a31fcf7c0ad37399c88f5c21eeead616d9b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.237.1\n([a51e52e](https://redirect.github.com/renovatebot/github-action/commit/a51e52e0ee7dfe59c167316945417e82fbba1836))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.239.0\n([d472559](https://redirect.github.com/renovatebot/github-action/commit/d47255935a267b170ec7ac5c408a7990f5b98ffb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.240.0\n([2738a4c](https://redirect.github.com/renovatebot/github-action/commit/2738a4c33cb1707b76577d9f5ed23585e2683693))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.241.1\n([61f9c07](https://redirect.github.com/renovatebot/github-action/commit/61f9c07c36f1808a0183a14ed3488452c9cbe4ea))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.241.5\n([fc1a7e3](https://redirect.github.com/renovatebot/github-action/commit/fc1a7e355732f681d3fa83eb79fb156d9f185d3a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.242.0\n([279d0b5](https://redirect.github.com/renovatebot/github-action/commit/279d0b5c479b419567b2ef31a61c32560d5db893))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.242.1\n([aca194e](https://redirect.github.com/renovatebot/github-action/commit/aca194ebc4ad8c81453a3fff8213fe17ce828ef6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.242.2\n([747d234](https://redirect.github.com/renovatebot/github-action/commit/747d234400c0a1fa21d9284be4ab8c6287226078))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.243.0\n([cd474ba](https://redirect.github.com/renovatebot/github-action/commit/cd474ba66fc2673124cd873f23eddb0c761ef8d0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.243.1\n([90faa1a](https://redirect.github.com/renovatebot/github-action/commit/90faa1a13dd6d34d9ea7811dc7c6d8ba5b728113))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.243.2\n([16cb7c4](https://redirect.github.com/renovatebot/github-action/commit/16cb7c453e4c9c389e68b6766d65234dbb79ce9c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.244.1\n([6edf840](https://redirect.github.com/renovatebot/github-action/commit/6edf840ee2db1beb13dd431477049bd304cd729b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.244.3\n([f463e40](https://redirect.github.com/renovatebot/github-action/commit/f463e40481f635c91f10dd3834c3c69fb3dcf7c6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.244.4\n([759a191](https://redirect.github.com/renovatebot/github-action/commit/759a19148e40714fe31e72d8236b37d1217d2934))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.245.0\n([7625a0a](https://redirect.github.com/renovatebot/github-action/commit/7625a0af5b8a9b5f8be81beabe34648596870697))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.246.0\n([0400fab](https://redirect.github.com/renovatebot/github-action/commit/0400fab8b21ab867bf8a6a7c9d6fc4be17112b39))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.246.1\n([1837166](https://redirect.github.com/renovatebot/github-action/commit/18371663918e6e6e0406f0f118e57eeed8d1af56))\n\n###\n[`v46.1.16`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.16)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.15...v46.1.16)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.15\n([0013591](https://redirect.github.com/renovatebot/github-action/commit/00135917fdbb8f382071ce3f27c8432ad0f75c2a))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.13.0\n([358d0a4](https://redirect.github.com/renovatebot/github-action/commit/358d0a480c37ecd2b23ab66dcd5170452917642c))\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.13.1\n([783fe90](https://redirect.github.com/renovatebot/github-action/commit/783fe90b5a88b8a02d5d6c9bb65c01e36b110545))\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.13.2\n([74b1acf](https://redirect.github.com/renovatebot/github-action/commit/74b1acf27101775dfaf2793c89c214898cd33520))\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.13.2\n([#&#8203;1049](https://redirect.github.com/renovatebot/github-action/issues/1049))\n([23dcba0](https://redirect.github.com/renovatebot/github-action/commit/23dcba0a91738a6e394d2e991c307937406b6587))\n- **deps:** update dependency esbuild to v0.28.1 \\[security]\n([#&#8203;1041](https://redirect.github.com/renovatebot/github-action/issues/1041))\n([54012bd](https://redirect.github.com/renovatebot/github-action/commit/54012bd29e2a1a395bbffede3e46a836aebc3e47))\n- **deps:** update dependency lint-staged to v17\n([#&#8203;1051](https://redirect.github.com/renovatebot/github-action/issues/1051))\n([6a9f6dc](https://redirect.github.com/renovatebot/github-action/commit/6a9f6dc5beb03977800c57cd92b5ca15bfc67439))\n- **deps:** update dependency npm-run-all2 to v9\n([#&#8203;1052](https://redirect.github.com/renovatebot/github-action/issues/1052))\n([8757a4e](https://redirect.github.com/renovatebot/github-action/commit/8757a4e574f6d5c0ba3fd6a6706c420c5c96e1c9))\n- **deps:** update dependency npm-run-all2 to v9.0.2\n([2c2c4e5](https://redirect.github.com/renovatebot/github-action/commit/2c2c4e5c89b4c5bfdd31288b8f30d8acf0a3c4a3))\n- **deps:** update linters to v8.60.1\n([d40e1b7](https://redirect.github.com/renovatebot/github-action/commit/d40e1b7d86f5ce052321dee875f215d0c0db3443))\n- **deps:** update linters to v8.61.0\n([#&#8203;1043](https://redirect.github.com/renovatebot/github-action/issues/1043))\n([1e06192](https://redirect.github.com/renovatebot/github-action/commit/1e061929c42cf0828b24480be6f542ba6ccf88a3))\n- **deps:** update node.js to v24.17.0\n([#&#8203;1050](https://redirect.github.com/renovatebot/github-action/issues/1050))\n([2cf33bc](https://redirect.github.com/renovatebot/github-action/commit/2cf33bc523576895fa380cf8af2e05336c943486))\n- **deps:** update pnpm to v10.34.2\n([#&#8203;1048](https://redirect.github.com/renovatebot/github-action/issues/1048))\n([63ebb9d](https://redirect.github.com/renovatebot/github-action/commit/63ebb9d84b858604f205265f37e642256bf5f295))\n- **deps:** update pnpm to v10.34.3\n([#&#8203;1054](https://redirect.github.com/renovatebot/github-action/issues/1054))\n([cd3436d](https://redirect.github.com/renovatebot/github-action/commit/cd3436d028bc86910e9cbf348b1c975a58d90135))\n- **deps:** update pnpm/action-setup action to v6\n([#&#8203;1053](https://redirect.github.com/renovatebot/github-action/issues/1053))\n([77e5805](https://redirect.github.com/renovatebot/github-action/commit/77e58054f1f031a8b4f80dcbbd00f65e45643d09))\n- **deps:** update prettier packages to v3.8.4\n([#&#8203;1045](https://redirect.github.com/renovatebot/github-action/issues/1045))\n([d688888](https://redirect.github.com/renovatebot/github-action/commit/d688888385cd5bd04a70a7889c8112b7d960512b))\n- **deps:** update semantic-release monorepo to v25.0.4\n([#&#8203;1046](https://redirect.github.com/renovatebot/github-action/issues/1046))\n([d2dacc8](https://redirect.github.com/renovatebot/github-action/commit/d2dacc89959d7963d77f06ffadf0abcf1265fdc7))\n- **deps:** update semantic-release monorepo to v25.0.5\n([#&#8203;1047](https://redirect.github.com/renovatebot/github-action/issues/1047))\n([d91f80c](https://redirect.github.com/renovatebot/github-action/commit/d91f80c864d00b0ddc134c949cf464395ef1afaa))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([26f827f](https://redirect.github.com/renovatebot/github-action/commit/26f827fdc5121b9d4fbe1cf8dcb76d6efe58b78b))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.214.6\n([f3fd163](https://redirect.github.com/renovatebot/github-action/commit/f3fd1634318528e2c0bf9402ad11ced1e2583cc4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.216.1\n([8cf15ee](https://redirect.github.com/renovatebot/github-action/commit/8cf15ee083f561ff061f991a7ae7daeef11b0243))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.216.2\n([29c9f31](https://redirect.github.com/renovatebot/github-action/commit/29c9f31e4a3ad4f169bbfaf78a3fcbba9569e275))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.216.4\n([400f75c](https://redirect.github.com/renovatebot/github-action/commit/400f75cbdb0a8ec5364c9f3f22932c79c91ec56f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.217.0\n([2aea29e](https://redirect.github.com/renovatebot/github-action/commit/2aea29ebc0bebd74676a36c246d9dffc8635aa2a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.217.1\n([268f254](https://redirect.github.com/renovatebot/github-action/commit/268f25430113d2f91e6ab0244171726aff45791d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.218.0\n([ebcc800](https://redirect.github.com/renovatebot/github-action/commit/ebcc800ccdcbca03d3939d07cd5170dcbe3fddf1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.219.0\n([a61593e](https://redirect.github.com/renovatebot/github-action/commit/a61593e15cdcaa203cdf199b01785cbde1b3393b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.220.0\n([#&#8203;1037](https://redirect.github.com/renovatebot/github-action/issues/1037))\n([0d198c1](https://redirect.github.com/renovatebot/github-action/commit/0d198c1f3cedd5d962195b498b53d23de67b3c7f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.222.0\n([46f2bd6](https://redirect.github.com/renovatebot/github-action/commit/46f2bd6ed2f60e6e68085b7ccb0d408e498ad646))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.222.1\n([90deabf](https://redirect.github.com/renovatebot/github-action/commit/90deabf8530cd43db786bef00bb6a5bbbf66e372))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.224.0\n([22d7b5c](https://redirect.github.com/renovatebot/github-action/commit/22d7b5c57aa60ca4659f5f24d368812e789f1141))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.224.1\n([39a2ba1](https://redirect.github.com/renovatebot/github-action/commit/39a2ba1236cbe85d17c776505eda386398144ed2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.225.0\n([c2f08ab](https://redirect.github.com/renovatebot/github-action/commit/c2f08ab1a1834784134b79fa3a30b83132ff5c51))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.226.1\n([75a5340](https://redirect.github.com/renovatebot/github-action/commit/75a5340ae6e848edb49abbeb7343434c84fd144c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.227.0\n([da1079a](https://redirect.github.com/renovatebot/github-action/commit/da1079ac41ddf8ac9d473f3110b9bc2d20e8c823))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.227.1\n([26a0ce7](https://redirect.github.com/renovatebot/github-action/commit/26a0ce7c73154e11c6677da35bd23ddf1c77a704))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.228.0\n([9dd450f](https://redirect.github.com/renovatebot/github-action/commit/9dd450fe094737324c6740847d34d21d0a12670e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.228.1\n([066bf0a](https://redirect.github.com/renovatebot/github-action/commit/066bf0aa9449c5bd4e2315df33f2986b10299ee7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.229.0\n([edd7e4f](https://redirect.github.com/renovatebot/github-action/commit/edd7e4f83edd2652f40ed3d13236296a75cb9d9c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.229.1\n([64e44a4](https://redirect.github.com/renovatebot/github-action/commit/64e44a4239e1eade784cf0abd54ffc4e82cb40e1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.229.2\n([dce4d1b](https://redirect.github.com/renovatebot/github-action/commit/dce4d1b6ba43914d91ab2a2a713fd384298a42fe))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.230.0\n([30fd043](https://redirect.github.com/renovatebot/github-action/commit/30fd04394d4dfe018df48314de0036334d88d119))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.230.1\n([425d313](https://redirect.github.com/renovatebot/github-action/commit/425d313d98c58c11780a712fbee72a7e35d25b92))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.231.0\n([ae939aa](https://redirect.github.com/renovatebot/github-action/commit/ae939aab83afa3d641843d1d04300091752e09a8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.231.1\n([cac502d](https://redirect.github.com/renovatebot/github-action/commit/cac502de33fd8931d15a849d8eff67d8b75d253c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.231.2\n([242a56f](https://redirect.github.com/renovatebot/github-action/commit/242a56f27d85117d4b0703ff1e381aaafdc0488e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.231.3\n([3b66329](https://redirect.github.com/renovatebot/github-action/commit/3b6632905280f6bc2656245b3916333c3c224c99))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.232.0\n([c0502ab](https://redirect.github.com/renovatebot/github-action/commit/c0502aba634bf921fa2af4eb4a052318991265bd))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.232.1\n([d46a7eb](https://redirect.github.com/renovatebot/github-action/commit/d46a7ebfc5129ac009353beed92152c3ddc4ce3b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.233.1\n([b476f30](https://redirect.github.com/renovatebot/github-action/commit/b476f3002f23f603eb89450785a8ce68037ebf20))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.233.2\n([bc50ad1](https://redirect.github.com/renovatebot/github-action/commit/bc50ad1e38f4e32bed5288aec6e9c303a5e81117))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.233.3\n([908f92d](https://redirect.github.com/renovatebot/github-action/commit/908f92dbc49eaefff1e0c8771aa41a957268baa5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.233.4\n([a48bc32](https://redirect.github.com/renovatebot/github-action/commit/a48bc32b6b570fe1fa55975fda7205bbbb98afa3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.234.0\n([c929092](https://redirect.github.com/renovatebot/github-action/commit/c929092dcc2e71fcddf23dc5c9d2cdf70ed17ed4))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.26.1\n([#&#8203;1055](https://redirect.github.com/renovatebot/github-action/issues/1055))\n([c878bfb](https://redirect.github.com/renovatebot/github-action/commit/c878bfb5430ce52efc451671e7887a2b5d755ffc))\n- **deps:** update zizmorcore/zizmor-action action to v0.5.7\n([996e7bc](https://redirect.github.com/renovatebot/github-action/commit/996e7bc84761f298cb8bc5c765895b6db953876b))\n\n###\n[`v46.1.15`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.15)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.14...v46.1.15)\n\n##### Documentation\n\n- update references to actions/checkout to v6.0.3\n([#&#8203;1033](https://redirect.github.com/renovatebot/github-action/issues/1033))\n([fb473e1](https://redirect.github.com/renovatebot/github-action/commit/fb473e186b4d3622f844c27052e93a8c5fda1717))\n- update references to renovatebot/github-action to v46.1.14\n([34e09dd](https://redirect.github.com/renovatebot/github-action/commit/34e09dd76c34de1c47342613280a76eed7409e63))\n\n##### Miscellaneous Chores\n\n- **deps:** update linters to v8.60.0\n([1abcc51](https://redirect.github.com/renovatebot/github-action/commit/1abcc518dc56e8b8dc3679e53a454e8a06f06047))\n- **deps:** update node.js to v24.16.0\n([7bbd8b1](https://redirect.github.com/renovatebot/github-action/commit/7bbd8b12ba39417da412895715d31c2304897b1c))\n- **deps:** update pnpm to v10.34.1\n([fc48fa8](https://redirect.github.com/renovatebot/github-action/commit/fc48fa8e31dd5915d2cc35558846455f271630fe))\n- **deps:** update semantic-release monorepo to v12.0.8\n([7ae9fb9](https://redirect.github.com/renovatebot/github-action/commit/7ae9fb9e94d999c8ba8b1371ffff0e5521f18f42))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([3e7e656](https://redirect.github.com/renovatebot/github-action/commit/3e7e6563b31485ac0fac48701c13e12737fec9ea))\n\n##### Continuous Integration\n\n- **deps:** update actions/checkout action to v6.0.3\n([bb87b51](https://redirect.github.com/renovatebot/github-action/commit/bb87b5131ab4a1fd5fad5b0b1a27995a99a89c61))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.171.3\n([f4736a8](https://redirect.github.com/renovatebot/github-action/commit/f4736a876f6e93d22501a6dbeebc3c79f15d954e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.173.0\n([4374486](https://redirect.github.com/renovatebot/github-action/commit/4374486206593aaf0106b4be898e4fa7dfffd670))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.214.5\n([3fbdafe](https://redirect.github.com/renovatebot/github-action/commit/3fbdafedb1c77e92a6c3a8560ab0c53aff06fad3))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.25.2\n([#&#8203;1034](https://redirect.github.com/renovatebot/github-action/issues/1034))\n([58252bc](https://redirect.github.com/renovatebot/github-action/commit/58252bce69198e9a1bdc863c40f3139fb1e6cb74))\n- **deps:** update zizmorcore/zizmor-action action to v0.5.6\n([b8cc935](https://redirect.github.com/renovatebot/github-action/commit/b8cc935bc11c1ba8e6510fa2b9782919e6bb79f5))\n\n</details>\n\n<details>\n<summary>rust-lang/crates-io-auth-action\n(rust-lang/crates-io-auth-action)</summary>\n\n###\n[`v1.0.5`](https://redirect.github.com/rust-lang/crates-io-auth-action/releases/tag/v1.0.5)\n\n[Compare\nSource](https://redirect.github.com/rust-lang/crates-io-auth-action/compare/v1.0.4...v1.0.5)\n\n#### What's Changed\n\n- update to tsdown 0.22 by\n[@&#8203;marcoieni](https://redirect.github.com/marcoieni) in\n[#&#8203;239](https://redirect.github.com/rust-lang/crates-io-auth-action/pull/239)\nand\n[#&#8203;254](https://redirect.github.com/rust-lang/crates-io-auth-action/pull/254)\n- update to typescript 6 by\n[@&#8203;marcoieni](https://redirect.github.com/marcoieni) in\n[#&#8203;256](https://redirect.github.com/rust-lang/crates-io-auth-action/pull/256)\n- other dependency updates\n\n#### Internal changes\n\n- renovate: rename updateTypes field by\n[@&#8203;marcoieni](https://redirect.github.com/marcoieni) in\n[#&#8203;219](https://redirect.github.com/rust-lang/crates-io-auth-action/pull/219)\n- renovate: don't raise individual PRs for crates non breaking changes\nby [@&#8203;marcoieni](https://redirect.github.com/marcoieni) in\n[#&#8203;220](https://redirect.github.com/rust-lang/crates-io-auth-action/pull/220)\n- use rust-lang renovate preset by\n[@&#8203;marcoieni](https://redirect.github.com/marcoieni) in\n[#&#8203;235](https://redirect.github.com/rust-lang/crates-io-auth-action/pull/235)\n- ci(links): accept 403 as success by\n[@&#8203;marcoieni](https://redirect.github.com/marcoieni) in\n[#&#8203;263](https://redirect.github.com/rust-lang/crates-io-auth-action/pull/263)\n\n**Full Changelog**:\n<https://github.com/rust-lang/crates-io-auth-action/compare/v1.0.4...v1.0.5>\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend\nRenovate](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0My4yMjMuMCIsInVwZGF0ZWRJblZlciI6IjQzLjI2NC4yIiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-29T21:36:48+02:00",
          "tree_id": "f7ac21178277ab7feeec7941e6785b8e935b8a71",
          "url": "https://github.com/slnc/ifchange/commit/6153e9ce349bdf7b7d67775e81da7c45219588bb"
        },
        "date": 1785353942131,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4341738,
            "range": "± 151225",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6982111,
            "range": "± 323896",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 35912225,
            "range": "± 1379720",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 53395477,
            "range": "± 395285",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51fa3f08377fd7f0847c026acee9c7cd0699e7a7",
          "message": "chore(deps): update actions/setup-node and actions/setup-python to v7 (#51)\n\nRenovate major update for GitHub Actions used in CI and release\nworkflows.\n\n## Changes\n\n- **`actions/setup-node` v6 → v7**\n(`820762786026740c76f36085b0efc47a31fe5020`) in three places:\n  - `.github/workflows/ci.yml` (2 occurrences)\n  - `.github/workflows/release-binaries.yml` (npm publish job)\n- **`actions/setup-python` v6 → v7**\n(`5fda3b95a4ea91299a34e894583c3862153e4b97`) in\n`.github/workflows/release-binaries.yml` (PyPI publish job)\n\nAll actions stay pinned to full commit SHAs with a version comment,\nmatching the existing convention. No changes to `node-version: '24'` or\n`python-version: '3.14'` inputs.\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-07-30T03:54:34Z",
          "tree_id": "90e681ab9fbbf7cd16a8e4a83b22f016571ac134",
          "url": "https://github.com/slnc/ifchange/commit/51fa3f08377fd7f0847c026acee9c7cd0699e7a7"
        },
        "date": 1785383782871,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4421147,
            "range": "± 23540",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7131847,
            "range": "± 78467",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37718737,
            "range": "± 1615139",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 63551213,
            "range": "± 467636",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fae9d44ce2c85ec7620532a313d6a0d9b2f0c8f6",
          "message": "chore(main): release 0.3.1 (#50)\n\n## [0.3.1](https://github.com/slnc/ifchange/compare/v0.3.0...v0.3.1)\n(2026-07-29)\n\n\n### Bug Fixes\n\n* **deps:** bump crossbeam-epoch and anyhow to clear RUSTSEC advisories\n([#49](https://github.com/slnc/ifchange/issues/49))\n([cd7efd7](https://github.com/slnc/ifchange/commit/cd7efd7d0fde568d47b8121324fa2a2d4dc12cd8))\n\n---\nThis PR was generated with [Release\nPlease](https://github.com/googleapis/release-please). See\n[documentation](https://github.com/googleapis/release-please#release-please).\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>\nCo-authored-by: slnc <69429+slnc@users.noreply.github.com>",
          "timestamp": "2026-07-30T03:58:41Z",
          "tree_id": "1f4fc30c0d053abd3d40285f396ac7907ab598d6",
          "url": "https://github.com/slnc/ifchange/commit/fae9d44ce2c85ec7620532a313d6a0d9b2f0c8f6"
        },
        "date": 1785384034442,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4394485,
            "range": "± 64540",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7026518,
            "range": "± 458482",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37731407,
            "range": "± 1257941",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 55159028,
            "range": "± 345957",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "277063ac79ea1f33d85ff44689bbe4aeb0bec1af",
          "message": "fix: recognize LINT directives in extensionless Makefiles (#53)\n\nExtensionless `Makefile`s never had their `#`-comment `LINT.*`\ndirectives recognized. With no extension, they fell through to the\nunknown-extension path, which tries C-style comments first and only\nfalls back to hash style if C-style finds nothing. Any Makefile with a\n`//` in a URL (e.g. `URL = https://...`) gave C-style a non-empty\nresult, so hash extraction never ran and the directives were invisible.\n\nFix: map `Makefile`, `makefile`, and `GNUmakefile` to the existing `mk`\nhash-style extension in `effective_extension()`, the same\nspecial-filename path already used for `Dockerfile` and `go.mod`. Tests\ncover the URL regression at both the extraction and the parse layer, and\nthe README special-files list is updated (its `LINT.ThenChange` guard\nnow points at both source files).\n\nAlso folds in three redundant-closure cleanups SonarQube flagged in the\ntouched files (`OsStr::to_str`, `str::is_empty`, `char::is_whitespace`).",
          "timestamp": "2026-08-21T13:14:43+02:00",
          "tree_id": "92c828000ec9e67bb12ef120090d4bc2a07efbe4",
          "url": "https://github.com/slnc/ifchange/commit/277063ac79ea1f33d85ff44689bbe4aeb0bec1af"
        },
        "date": 1787311022002,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4284665,
            "range": "± 58616",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6098163,
            "range": "± 93782",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 34952853,
            "range": "± 702578",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 37752739,
            "range": "± 795939",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "3bea12318efdf84a8fb8a953fdae71252751fd7b",
          "message": "chore(deps): update all non-security dependencies (#52)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change |\n|---|---|---|---|\n| [Swatinem/rust-cache](https://redirect.github.com/Swatinem/rust-cache)\n([changelog](https://redirect.github.com/Swatinem/rust-cache/compare/e18b497796c12c097a38f9edb9d0641fb99eee32..6323deb102c322ba6fcbdcafc7e3dddab59af2b6))\n| action | digest | `e18b497` → `6323deb` |\n| [actions/checkout](https://redirect.github.com/actions/checkout)\n([changelog](https://redirect.github.com/actions/checkout/compare/9c091bb21b7c1c1d1991bb908d89e4e9dddfe3e0..3d3c42e5aac5ba805825da76410c181273ba90b1))\n| action | digest | `9c091bb` → `3d3c42e` |\n| [clap](https://redirect.github.com/clap-rs/clap) | dependencies |\npatch | `4.6.1` → `4.6.6` |\n|\n[dtolnay/rust-toolchain](https://redirect.github.com/dtolnay/rust-toolchain)\n([changelog](https://redirect.github.com/dtolnay/rust-toolchain/compare/4be7066ada62dd38de10e7b70166bc74ed198c30..4360b52568e2003a75bf9bc1d59f33a8e3fc893c))\n| action | digest | `4be7066` → `4360b52` |\n|\n[globset](https://redirect.github.com/BurntSushi/ripgrep/tree/master/crates/globset)\n([source](https://redirect.github.com/BurntSushi/ripgrep/tree/HEAD/crates/globset))\n| dependencies | patch | `0.4.18` → `0.4.20` |\n|\n[ignore](https://redirect.github.com/BurntSushi/ripgrep/tree/master/crates/ignore)\n([source](https://redirect.github.com/BurntSushi/ripgrep/tree/HEAD/crates/ignore))\n| dependencies | patch | `0.4.28` → `0.4.33` |\n|\n[pypa/gh-action-pypi-publish](https://redirect.github.com/pypa/gh-action-pypi-publish)\n([changelog](https://redirect.github.com/pypa/gh-action-pypi-publish/compare/cef221092ed1bacb1cc03d23a2d87d1d172e277b..dc37677b2e1c63e2034f94d8a5b11f265b73ba33))\n| action | digest | `cef2210` → `dc37677` |\n| [regex](https://redirect.github.com/rust-lang/regex) | dependencies |\npatch | `1.13.0` → `1.13.1` |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | minor | `v46.1.18` → `v46.2.2` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/9458fed45835344deb5e69e06e831be047c96abf..98d24199e2a0e4c9619770c16072327a813b72f0))\n| action | digest | `9458fed` → `98d2419` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/b3acd5417a6eccf7e7f11042455fe275eebb2fb9..771a81ce266ebb327bcb5d45fec8ffda261f1a55))\n| action | digest | `b3acd54` → `771a81c` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/bc3b09ae238e71582e6bee12598253941ac0845a..e021bc4fce033f267d2d594125d6140235432862))\n| action | digest | `bc3b09a` → `e021bc4` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/dd8818a5aa91f719916df68d974dfd9c95d29899..d910745cf168db206f6b1eecec359d9ecdeef048))\n| action | digest | `dd8818a` → `d910745` |\n|\n[taiki-e/install-action](https://redirect.github.com/taiki-e/install-action)\n([changelog](https://redirect.github.com/taiki-e/install-action/compare/782607f383d1c9d72a26177e2594cd8dad0f3840..c516d3ca393e0ff6b84adeb1ffdf94e2bf989b42))\n| action | digest | `782607f` → `c516d3c` |\n| [thiserror](https://redirect.github.com/dtolnay/thiserror) |\ndependencies | patch | `2.0.18` → `2.0.20` |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>clap-rs/clap (clap)</summary>\n\n###\n[`v4.6.6`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#466---2026-08-06)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.6.5...v4.6.6)\n\n##### Features\n\n- Add `Command::get_overridden_usage`\n\n###\n[`v4.6.5`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#465---2026-07-31)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.6.4...v4.6.5)\n\n##### Fixes\n\n- *(help)* Correctly mark which `value_names` are optional with\n`num_args`\n\n###\n[`v4.6.4`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#464---2026-07-21)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.6.3...v4.6.4)\n\n##### Internal\n\n- Update to syn v3\n\n###\n[`v4.6.3`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#463---2026-07-20)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.6.2...v4.6.3)\n\n##### Fixes\n\n- *(derive)* Allow `\"literal\".function()` as attribute values\n\n###\n[`v4.6.2`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#462---2026-07-15)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.6.1...v4.6.2)\n\n##### Fixes\n\n- *(help)* Say `alias` when there is only one\n\n</details>\n\n<details>\n<summary>BurntSushi/ripgrep (globset)</summary>\n\n###\n[`v0.4.20`](https://redirect.github.com/BurntSushi/ripgrep/compare/globset-0.4.19...globset-0.4.20)\n\n[Compare\nSource](https://redirect.github.com/BurntSushi/ripgrep/compare/globset-0.4.19...globset-0.4.20)\n\n###\n[`v0.4.19`](https://redirect.github.com/BurntSushi/ripgrep/compare/globset-0.4.18...globset-0.4.19)\n\n[Compare\nSource](https://redirect.github.com/BurntSushi/ripgrep/compare/globset-0.4.18...globset-0.4.19)\n\n</details>\n\n<details>\n<summary>BurntSushi/ripgrep (ignore)</summary>\n\n###\n[`v0.4.33`](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.32...ignore-0.4.33)\n\n[Compare\nSource](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.32...ignore-0.4.33)\n\n###\n[`v0.4.32`](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.31...ignore-0.4.32)\n\n[Compare\nSource](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.31...ignore-0.4.32)\n\n###\n[`v0.4.31`](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.30...ignore-0.4.31)\n\n[Compare\nSource](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.30...ignore-0.4.31)\n\n###\n[`v0.4.30`](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.29...ignore-0.4.30)\n\n[Compare\nSource](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.29...ignore-0.4.30)\n\n###\n[`v0.4.29`](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.28...ignore-0.4.29)\n\n[Compare\nSource](https://redirect.github.com/BurntSushi/ripgrep/compare/ignore-0.4.28...ignore-0.4.29)\n\n</details>\n\n<details>\n<summary>rust-lang/regex (regex)</summary>\n\n###\n[`v1.13.1`](https://redirect.github.com/rust-lang/regex/blob/HEAD/CHANGELOG.md#1131-2026-07-15)\n\n[Compare\nSource](https://redirect.github.com/rust-lang/regex/compare/1.13.0...1.13.1)\n\n\\===================\nThis is a release that fixes a bug where incorrect regex match offsets\ncould be\nreported. Note that this doesn't impact whether a match occurs or not,\njust\nwhere it occurs. The match offsets are still valid for slicing, they\njust may\nnot refer to the correct leftmost-first match. See\n[#&#8203;1364](https://redirect.github.com/rust-lang/regex/pull/1364)\nfor (many) more details.\n\nBug fixes:\n\n-\n[#&#8203;1354](https://redirect.github.com/rust-lang/regex/issues/1354):\n  Fixes previously unsound reverse suffix and inner optimizations.\n\n</details>\n\n<details>\n<summary>renovatebot/github-action (renovatebot/github-action)</summary>\n\n###\n[`v46.2.2`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.2.2)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.2.1...v46.2.2)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.2.1\n([7cb7826](https://redirect.github.com/renovatebot/github-action/commit/7cb782665b6dae7a12620c118d677bae57600916))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency globals to v17.9.0\n([fe8cd8f](https://redirect.github.com/renovatebot/github-action/commit/fe8cd8f93ae0e152dcedcd03f0234d037eeaeaba))\n- **deps:** update dependency lint-staged to v17.3.0\n([0170d05](https://redirect.github.com/renovatebot/github-action/commit/0170d05bef004431fb065c86967960d66a42d9db))\n- **deps:** update dependency npm-run-all2 to v9.0.3\n([28cc32f](https://redirect.github.com/renovatebot/github-action/commit/28cc32ffe834a5138baaae4660c197139bba936f))\n- **deps:** update node.js to v24.19.0\n([7871c30](https://redirect.github.com/renovatebot/github-action/commit/7871c3038898e851b0f1f477f7115de0e90c6299))\n- **deps:** update pnpm/action-setup action to v6.0.10\n([d50b9ec](https://redirect.github.com/renovatebot/github-action/commit/d50b9ec3b4ce1917f331a4a68d1a62ecb6833484))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([aff7566](https://redirect.github.com/renovatebot/github-action/commit/aff75667026cbb13e4f6f0daeea72a1fc4fe2d32))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.10.0\n([06d3a61](https://redirect.github.com/renovatebot/github-action/commit/06d3a610350f57a89dc169364921a1ac22a7804a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.11.0\n([01f82e1](https://redirect.github.com/renovatebot/github-action/commit/01f82e13c2c47e8f66ff8a095d79bbe7203906ea))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.11.1\n([cbdd6e6](https://redirect.github.com/renovatebot/github-action/commit/cbdd6e656a75ff74e70dd803a39e4070c58bff7f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.11.3\n([b198ad1](https://redirect.github.com/renovatebot/github-action/commit/b198ad1e164aaafc24e7354149d48e9e0f997e27))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.11.4\n([08eadc2](https://redirect.github.com/renovatebot/github-action/commit/08eadc24db6bb2bf26c45b7f34e3b1de981a985e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.11.6\n([90ab0cf](https://redirect.github.com/renovatebot/github-action/commit/90ab0cfe104feb6df566a1cfee72c74d3a9b070a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.11.8\n([7450504](https://redirect.github.com/renovatebot/github-action/commit/7450504df1e1568ffe544319799ba61eba8cd7ef))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.12.0\n([7e359f7](https://redirect.github.com/renovatebot/github-action/commit/7e359f7f34b9508bb6fef5cf62e9ef6c8438d8be))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.13.1\n([8a0db28](https://redirect.github.com/renovatebot/github-action/commit/8a0db28d112e25fd2f78c5fded2e3f8aa195a6d7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.13.2\n([aaca99e](https://redirect.github.com/renovatebot/github-action/commit/aaca99eb065ed47fd542d18df0c44b0a1a5419f7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.13.3\n([a0789b3](https://redirect.github.com/renovatebot/github-action/commit/a0789b30906602055f28dbe7912e1c804c3b5283))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.14.1\n([3c34056](https://redirect.github.com/renovatebot/github-action/commit/3c340560b79f05965eb8a383509375ff194e7500))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.14.10\n([e7b39a3](https://redirect.github.com/renovatebot/github-action/commit/e7b39a339b1af73b717ef784dd537abf08a8ff0c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.14.12\n([043e499](https://redirect.github.com/renovatebot/github-action/commit/043e499bd01945b8fb986cd82cf5919e282024cf))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.14.3\n([#&#8203;1069](https://redirect.github.com/renovatebot/github-action/issues/1069))\n([c2d39c0](https://redirect.github.com/renovatebot/github-action/commit/c2d39c0970951b531741e5dbe8c001b68b1e454a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.14.5\n([ed777cd](https://redirect.github.com/renovatebot/github-action/commit/ed777cd9c1bd1c3b775e2f6139935637a51241fa))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.14.7\n([670a1df](https://redirect.github.com/renovatebot/github-action/commit/670a1dfcb6ba8f21f76f6b11df2b207b5d6c5592))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.14.8\n([b057f09](https://redirect.github.com/renovatebot/github-action/commit/b057f09ca65d30e35c050c7945348ec6a36f60ce))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.16.1\n([7b73ff6](https://redirect.github.com/renovatebot/github-action/commit/7b73ff68e8ef2c6417292adf9ac0e319c718b671))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.17.0\n([28c55b1](https://redirect.github.com/renovatebot/github-action/commit/28c55b1b9bb0a1d228e9d79c56b126775e73912d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.17.1\n([216aee1](https://redirect.github.com/renovatebot/github-action/commit/216aee15415108452cc729ba093bb29ffcc63923))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.7.4\n([9d9a18a](https://redirect.github.com/renovatebot/github-action/commit/9d9a18ab0297d69faaa1e5975cb14f0fbaaba144))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.8.0\n([a339330](https://redirect.github.com/renovatebot/github-action/commit/a339330418eb1e880910c990386af9ba69c2dd64))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.8.1\n([f82ef19](https://redirect.github.com/renovatebot/github-action/commit/f82ef19a1b60481cab2c853af73866d4dec8e8e7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.9.2\n([2a6f771](https://redirect.github.com/renovatebot/github-action/commit/2a6f771f30f4016dcc26263aa9073f37f1d4f96a))\n\n###\n[`v46.2.1`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.2.1)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.2.0...v46.2.1)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.2.0\n([b48aa6c](https://redirect.github.com/renovatebot/github-action/commit/b48aa6c21875ffa00dc6215bc4453262b81eaf73))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency globals to v17.8.0\n([3e46bd7](https://redirect.github.com/renovatebot/github-action/commit/3e46bd72790497e1894cc90581626a83e91932c3))\n- **deps:** update dependency lint-staged to v17.2.0\n([9c685f2](https://redirect.github.com/renovatebot/github-action/commit/9c685f2a9881f67e357e60b4b46e30576efcb139))\n- **deps:** update node.js to v24.18.1\n([f525256](https://redirect.github.com/renovatebot/github-action/commit/f52525626d00279a6ce548e44d82c015c2be2f79))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([3d8211a](https://redirect.github.com/renovatebot/github-action/commit/3d8211a3c37e5b20e4d27ece75eadc95d43356c7))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.0.1\n([d471d52](https://redirect.github.com/renovatebot/github-action/commit/d471d52edecc92151b1deffeb3d01a4b80b59fa1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.2.1\n([5cb64df](https://redirect.github.com/renovatebot/github-action/commit/5cb64df2a3bfd25b911705834f55758002b90753))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.2.2\n([a6b5808](https://redirect.github.com/renovatebot/github-action/commit/a6b5808d7b51494262c60fa1689b3d8f4a816e4e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.2.3\n([ab4d1eb](https://redirect.github.com/renovatebot/github-action/commit/ab4d1eb1a432926c1bf6b4255c01787ae00df16c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.3.0\n([a427843](https://redirect.github.com/renovatebot/github-action/commit/a427843f2d41af326ec66d7506b1a2513b511af9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.3.3\n([2ac8329](https://redirect.github.com/renovatebot/github-action/commit/2ac8329d950b26e8aa6f8ee6b1b686b3babd64a2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.4.0\n([7665449](https://redirect.github.com/renovatebot/github-action/commit/7665449ea26ebce5a6c734bda989ec3b42849d71))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.4.2\n([0166c9f](https://redirect.github.com/renovatebot/github-action/commit/0166c9f78c5ec89ce686465bc5442d5dbdee3940))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.4.3\n([8662b55](https://redirect.github.com/renovatebot/github-action/commit/8662b55bbc8cf88000457c38636441458d358c33))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.4.5\n([1e71262](https://redirect.github.com/renovatebot/github-action/commit/1e71262fc6711a19c74ce965b485f4aa64bde81d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.4.6\n([7bec40c](https://redirect.github.com/renovatebot/github-action/commit/7bec40cad622ea16aab5758dee8ab4ba5d2ab9fa))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.5.0\n([d146e8b](https://redirect.github.com/renovatebot/github-action/commit/d146e8b14e30ae18a8c05b8db970466d7882c240))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.5.1\n([ddd5dca](https://redirect.github.com/renovatebot/github-action/commit/ddd5dcaccd40a1bc93ec009e31caefb2c82aea61))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.5.2\n([0731dab](https://redirect.github.com/renovatebot/github-action/commit/0731dab41dcfb74c0fe073fbe697d39b35602e53))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.5.3\n([700f3b5](https://redirect.github.com/renovatebot/github-action/commit/700f3b59b9d0fc6dffce45b564ee1f58869973b1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.6.0\n([7edb80e](https://redirect.github.com/renovatebot/github-action/commit/7edb80eba67c17f75cebdf7b4259f1902b75032e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.7.0\n([127e8ef](https://redirect.github.com/renovatebot/github-action/commit/127e8ef2a0d7b2fdd66445b332d46a93fe1310b3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.7.1\n([f7532d1](https://redirect.github.com/renovatebot/github-action/commit/f7532d19871b25335df440d8029eba8f9c5e41f0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.7.2\n([0fcd35b](https://redirect.github.com/renovatebot/github-action/commit/0fcd35be09a6f0873d63680d8123a868788a1245))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.29.0\n([#&#8203;1068](https://redirect.github.com/renovatebot/github-action/issues/1068))\n([581f6ac](https://redirect.github.com/renovatebot/github-action/commit/581f6ac0a630038ab49d600de079abcbcee26c06))\n- **deps:** update zizmorcore/zizmor-action action to v0.6.2\n([e36e81c](https://redirect.github.com/renovatebot/github-action/commit/e36e81c4ca010c6d7f888593b62de0cf6c2b0162))\n\n###\n[`v46.2.0`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.2.0)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.21...v46.2.0)\n\n##### Features\n\n- **deps:** Update ghcr.io/renovatebot/renovate Docker tag to v44\n([#&#8203;1067](https://redirect.github.com/renovatebot/github-action/issues/1067))\n([efa6654](https://redirect.github.com/renovatebot/github-action/commit/efa66542b141f41a69921c360bd114828dede0d3))\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.21\n([66c62f6](https://redirect.github.com/renovatebot/github-action/commit/66c62f63f2c3421614d095425958eedf3cc04d5e))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency lint-staged to v17.1.1\n([403000c](https://redirect.github.com/renovatebot/github-action/commit/403000c150cbd7d4db2cb878ab66aa42ac6334cb))\n- **deps:** update dependency prettier to v3.9.6\n([6787cf2](https://redirect.github.com/renovatebot/github-action/commit/6787cf234f64324b859ccc5e114502d2874c3132))\n- **deps:** update dependency typescript-eslint to v8.65.0\n([656e12f](https://redirect.github.com/renovatebot/github-action/commit/656e12f088834d925552fc033316416ff08e0c64))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.283.0\n([560e916](https://redirect.github.com/renovatebot/github-action/commit/560e916d9c7cce71747db50c8a0bcc0afe51a1e0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.284.0\n([92c373e](https://redirect.github.com/renovatebot/github-action/commit/92c373e9b7513cd0f5df722cb31278ca5ba5ed90))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.284.1\n([b0f9fee](https://redirect.github.com/renovatebot/github-action/commit/b0f9fee8f9e958e395896a25fb03ca676a70d1e2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.285.0\n([bfb9d5d](https://redirect.github.com/renovatebot/github-action/commit/bfb9d5d946fb4cdf47c1cdd6ac1c862f594e9682))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.285.3\n([91ba9dc](https://redirect.github.com/renovatebot/github-action/commit/91ba9dcb5bb72c71271fc26c63091ef4cba219f9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.285.4\n([e41061b](https://redirect.github.com/renovatebot/github-action/commit/e41061becfb2ab7ec537b00b7d7551fd58ed22f9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.285.6\n([e8a7a1c](https://redirect.github.com/renovatebot/github-action/commit/e8a7a1cf58613503b896d69e0c35d616370b51d3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.285.7\n([7a22a55](https://redirect.github.com/renovatebot/github-action/commit/7a22a554ffad16018e2fa2f53d38091ba9178177))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.286.0\n([7590e1e](https://redirect.github.com/renovatebot/github-action/commit/7590e1eb8e006917e8b8a312ab6f6c254bb796fd))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.286.1\n([cae6616](https://redirect.github.com/renovatebot/github-action/commit/cae6616a21e987edd1928b477910d377d07f3c45))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.287.0\n([#&#8203;1066](https://redirect.github.com/renovatebot/github-action/issues/1066))\n([4f87158](https://redirect.github.com/renovatebot/github-action/commit/4f871588a5a0fc837cf0be6ffbad04c212656b37))\n\n###\n[`v46.1.21`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.21)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.20...v46.1.21)\n\n##### Documentation\n\n- mention that `GITHUB_TOKEN` can be used\n([#&#8203;1064](https://redirect.github.com/renovatebot/github-action/issues/1064))\n([13e8ee8](https://redirect.github.com/renovatebot/github-action/commit/13e8ee89b4e14623621c2cbb1d3728cbb7f66f9e))\n- update references to actions/checkout to v6.1.0\n([fab6a17](https://redirect.github.com/renovatebot/github-action/commit/fab6a173e5b2f00c44c8afc066eead098667defe))\n- update references to renovatebot/github-action to v46.1.20\n([9296462](https://redirect.github.com/renovatebot/github-action/commit/92964626c0369295ecfd9ce622a6503fe9a1ee3a))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency lint-staged to v17.1.0\n([f528fd4](https://redirect.github.com/renovatebot/github-action/commit/f528fd49697f048bff3e78beb78e3348c4f1f82b))\n- **deps:** update dependency semantic-release to v25.0.7\n([8771fb6](https://redirect.github.com/renovatebot/github-action/commit/8771fb6190ee4f69fc2c9fd86380183939af6eba))\n- **deps:** update dependency semantic-release to v25.0.8\n([9efb0fc](https://redirect.github.com/renovatebot/github-action/commit/9efb0fc3591ad7f115013d3172b03b034ae47791))\n- **deps:** update dependency typescript-eslint to v8.64.0\n([4eed979](https://redirect.github.com/renovatebot/github-action/commit/4eed9790e9ec35cf9873bb1ad5b36e6c6c0a89e8))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([6e7b049](https://redirect.github.com/renovatebot/github-action/commit/6e7b0490db45d668a49b4f30332574e85f9980e4))\n\n##### Continuous Integration\n\n- **deps:** update actions/checkout action to v6.1.0\n([c4fc050](https://redirect.github.com/renovatebot/github-action/commit/c4fc0503fed82cbb167925d6d56dedca82430c57))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.272.1\n([9355a07](https://redirect.github.com/renovatebot/github-action/commit/9355a07357b9cc52f1b0d7d5c81b3091302078ca))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.272.3\n([91aae03](https://redirect.github.com/renovatebot/github-action/commit/91aae033e3159f90ad5e6b2d7e2123ba04f845e7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.272.4\n([be1b582](https://redirect.github.com/renovatebot/github-action/commit/be1b5827263420e16101d4820cc358563ffc3663))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.272.5\n([1885f40](https://redirect.github.com/renovatebot/github-action/commit/1885f40b83e6a2b5d4d3b3cf9b7d783c807635f1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.272.6\n([99c53af](https://redirect.github.com/renovatebot/github-action/commit/99c53af241909d290a2386f9a22a70735f9cbbbb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.272.9\n([3946100](https://redirect.github.com/renovatebot/github-action/commit/39461003f609a8744f012ee974560d0f4918341c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.273.0\n([143ca70](https://redirect.github.com/renovatebot/github-action/commit/143ca705453c47f6d7d96d7e2e676d666cfd06d6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.274.0\n([b25398a](https://redirect.github.com/renovatebot/github-action/commit/b25398aa76e4e6b64c791571bdf014f04fc1ba70))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.275.0\n([d84cbc1](https://redirect.github.com/renovatebot/github-action/commit/d84cbc1eebc9c39765a20710713a519e221a9f8a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.275.1\n([42a4757](https://redirect.github.com/renovatebot/github-action/commit/42a4757e5ff4b75648e7dc1818e66168a541676f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.275.2\n([f53dbc7](https://redirect.github.com/renovatebot/github-action/commit/f53dbc746dd50b9bb37c7739628307e3368b3dca))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.277.0\n([091f8fd](https://redirect.github.com/renovatebot/github-action/commit/091f8fd6eb95dcd983259c82cab4aa460bda72d5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.277.1\n([c5ab157](https://redirect.github.com/renovatebot/github-action/commit/c5ab157131cb61c6d4a734181015e0bb56f79012))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.278.2\n([0ffec41](https://redirect.github.com/renovatebot/github-action/commit/0ffec41f725c2d1804e176d71078f9167f3a80aa))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.278.3\n([9586883](https://redirect.github.com/renovatebot/github-action/commit/9586883060bd23f5b1cd4df737e8e9ef06a61f73))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.278.4\n([a571ddf](https://redirect.github.com/renovatebot/github-action/commit/a571ddf5ed7adf965c5398a1faef20d2112c2c22))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.278.5\n([b018556](https://redirect.github.com/renovatebot/github-action/commit/b01855692256f96b03021c0d8d47fa92217e6449))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.279.0\n([f5099e2](https://redirect.github.com/renovatebot/github-action/commit/f5099e2e70be84cef5bb45f4b44fb8f68bc09b2b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.279.1\n([0a6a7a9](https://redirect.github.com/renovatebot/github-action/commit/0a6a7a9c0178ff43eccabbee6100982eb7a78715))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.280.0\n([c97e3db](https://redirect.github.com/renovatebot/github-action/commit/c97e3db92060fbea1c0e290e6f8f84e4551277be))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.280.2\n([b8f0962](https://redirect.github.com/renovatebot/github-action/commit/b8f09624f972544d854ba37c9f122d4964c249f9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.280.3\n([1194ce5](https://redirect.github.com/renovatebot/github-action/commit/1194ce5c21c6ee5e09d02c1dfc7ee1c59b1cac81))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.280.4\n([2fbf14d](https://redirect.github.com/renovatebot/github-action/commit/2fbf14d2b8b6b5bcfdd1cb93a50f2b7eaa03be4e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.280.5\n([9f45e34](https://redirect.github.com/renovatebot/github-action/commit/9f45e34eaf443293225c703de5c1190a480938f0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.281.0\n([e1ffcae](https://redirect.github.com/renovatebot/github-action/commit/e1ffcae52591d14f6b2b1ea82d7d817d283e533a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.281.1\n([8ebe465](https://redirect.github.com/renovatebot/github-action/commit/8ebe46564f6dd45291e0a1f4893618e4cf4b32a6))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.28.0\n([#&#8203;1065](https://redirect.github.com/renovatebot/github-action/issues/1065))\n([05b68f0](https://redirect.github.com/renovatebot/github-action/commit/05b68f08694f8378ced945d273ef6c57ec4621b7))\n- **deps:** update zizmorcore/zizmor-action action to v0.6.1\n([344a7d4](https://redirect.github.com/renovatebot/github-action/commit/344a7d44ea46ef8ca656394e569794b6932b867f))\n\n###\n[`v46.1.20`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.20)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.19...v46.1.20)\n\n##### Documentation\n\n- recommend custom environment prefix\n([#&#8203;1063](https://redirect.github.com/renovatebot/github-action/issues/1063))\n([f56eac1](https://redirect.github.com/renovatebot/github-action/commit/f56eac138f192d5c16726f17ed3ebbabadc573ff))\n- update references to renovatebot/github-action to v46.1.19\n([6fe62a1](https://redirect.github.com/renovatebot/github-action/commit/6fe62a16f3ecc5abd04e585d98a58972773ec42d))\n- use official cache actions\n([#&#8203;1057](https://redirect.github.com/renovatebot/github-action/issues/1057))\n([ad1a024](https://redirect.github.com/renovatebot/github-action/commit/ad1a024e359d49c4a177ebebbe49e3039634ce67))\n\n##### Miscellaneous Chores\n\n- **deps:** update actions/setup-node action to v6.5.0\n([cbedd5e](https://redirect.github.com/renovatebot/github-action/commit/cbedd5e22dd3224a705e895056fa65b497d4fa66))\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.13.3\n([#&#8203;1060](https://redirect.github.com/renovatebot/github-action/issues/1060))\n([5c068a8](https://redirect.github.com/renovatebot/github-action/commit/5c068a855ff0b2fd41169b4207f0a2f36f39a14a))\n- **deps:** update dependency prettier to v3.9.5\n([f8141d2](https://redirect.github.com/renovatebot/github-action/commit/f8141d29793ef4bbaf27a9af3a1543dca5589318))\n- **deps:** update dependency semantic-release to v25.0.6\n([396e45b](https://redirect.github.com/renovatebot/github-action/commit/396e45b96b2cb40e7a2e0f335928f2187e90300d))\n- **deps:** update dependency typescript-eslint to v8.63.0\n([66615be](https://redirect.github.com/renovatebot/github-action/commit/66615bef6fd3ab5c80480b666f6336adbcd2c352))\n- **deps:** update linters to v9.39.5\n([a03a325](https://redirect.github.com/renovatebot/github-action/commit/a03a325f3f9d7330c47cb2b6ff9420c8f40e05da))\n- **deps:** update pnpm to v10.34.5\n([05421e6](https://redirect.github.com/renovatebot/github-action/commit/05421e686af830783122f79c3ffc8c31dbfb51e0))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([f0e6951](https://redirect.github.com/renovatebot/github-action/commit/f0e69510f2d9da130f876ee27c4883dc0af5917a))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.260.3\n([2f29148](https://redirect.github.com/renovatebot/github-action/commit/2f2914858dc4864abe0abc2de0b005d77a4a0261))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.261.3\n([6991c7e](https://redirect.github.com/renovatebot/github-action/commit/6991c7e0baf981fb1f894b67b325c0260e765a69))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.261.4\n([4790ba3](https://redirect.github.com/renovatebot/github-action/commit/4790ba30290789aab25ba13f2a4b24f94beac32a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.262.1\n([95a5e84](https://redirect.github.com/renovatebot/github-action/commit/95a5e849bdd4e3a088402d5fbfcb834192b40f7e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.262.2\n([5b019c4](https://redirect.github.com/renovatebot/github-action/commit/5b019c478df9fb28d7cf59fcf7af603fc265a3a9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.263.0\n([9bbc4d2](https://redirect.github.com/renovatebot/github-action/commit/9bbc4d2b140b3e68213b4adda573a971f1de0115))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.263.1\n([b8172a3](https://redirect.github.com/renovatebot/github-action/commit/b8172a38065acb2fddc697ea0111afe1fb8b8428))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.263.3\n([baf9d38](https://redirect.github.com/renovatebot/github-action/commit/baf9d38daaf7af608562e303f08c38777424e972))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.263.4\n([334f4bb](https://redirect.github.com/renovatebot/github-action/commit/334f4bbb111d8a77cd5d7333d6fb5377227b6fa3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.263.5\n([4110e54](https://redirect.github.com/renovatebot/github-action/commit/4110e540853a8212152dc7a3d319ffbcde52c185))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.263.6\n([#&#8203;1059](https://redirect.github.com/renovatebot/github-action/issues/1059))\n([70337d5](https://redirect.github.com/renovatebot/github-action/commit/70337d5d457770456492e6bcbbe79d60fdaefd02))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.263.7\n([#&#8203;1061](https://redirect.github.com/renovatebot/github-action/issues/1061))\n([dc96e2f](https://redirect.github.com/renovatebot/github-action/commit/dc96e2f9633e7a5bf0d541d5591ab0fe0f7ab3d2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.263.9\n([#&#8203;1062](https://redirect.github.com/renovatebot/github-action/issues/1062))\n([eaa2576](https://redirect.github.com/renovatebot/github-action/commit/eaa257627195e08cff23621b266fc1ec00367a58))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.264.0\n([e89ff47](https://redirect.github.com/renovatebot/github-action/commit/e89ff4774660a0f8c49f6a0bf98af7d65f90125b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.264.2\n([8642046](https://redirect.github.com/renovatebot/github-action/commit/86420460621ed46389ad55b0f7ac3a833dd17530))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.265.0\n([48f0836](https://redirect.github.com/renovatebot/github-action/commit/48f0836eb003dfd2c269e63fcd9c7424cd3f9cd8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.265.1\n([91edce1](https://redirect.github.com/renovatebot/github-action/commit/91edce14a5c891aca9eb499859cc715d161cb8b8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.265.2\n([cf1a1a6](https://redirect.github.com/renovatebot/github-action/commit/cf1a1a6eb7c09e037959d7e749c0cab99b3eb52a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.265.3\n([fcade71](https://redirect.github.com/renovatebot/github-action/commit/fcade7117b90c101cf8b3ecd13adcb0830f0330e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.265.4\n([c306fcf](https://redirect.github.com/renovatebot/github-action/commit/c306fcf8b4b723c37925bc6158807aab868f0175))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.268.2\n([fc26d44](https://redirect.github.com/renovatebot/github-action/commit/fc26d44e1c812d7a7363a176798f6c97e9586ce0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.268.4\n([d6e8156](https://redirect.github.com/renovatebot/github-action/commit/d6e815694059db93164ce9142d253ffcdce71c3d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.269.1\n([a97d0cf](https://redirect.github.com/renovatebot/github-action/commit/a97d0cf98f537f5aa2077195c4145c0ebe6697cb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.269.2\n([073b661](https://redirect.github.com/renovatebot/github-action/commit/073b661db0e54c2a21bcd59faeab5ce575d712d1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.270.0\n([cfb0cc7](https://redirect.github.com/renovatebot/github-action/commit/cfb0cc7317fc4878275556504ba99de2e32490c5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.270.1\n([1305074](https://redirect.github.com/renovatebot/github-action/commit/1305074f02d68f08466d5b0cd3a1ace0afcbc596))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.270.2\n([f081e03](https://redirect.github.com/renovatebot/github-action/commit/f081e03cafd4fa9c4d148003ca88fec77807beb4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.271.1\n([9c6abfa](https://redirect.github.com/renovatebot/github-action/commit/9c6abfa907dab8cb73b880c770337b81b9274be0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.271.2\n([35e7e2a](https://redirect.github.com/renovatebot/github-action/commit/35e7e2afd9a68b63e0826204c2a83a4ac5896eed))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.271.3\n([b4908da](https://redirect.github.com/renovatebot/github-action/commit/b4908daff9b08638d12ae322f5265aab26d00e29))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.272.0\n([73ff369](https://redirect.github.com/renovatebot/github-action/commit/73ff369d25513b16ca981dd456b3364ce9b3586b))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.27.0\n([#&#8203;1058](https://redirect.github.com/renovatebot/github-action/issues/1058))\n([c571c24](https://redirect.github.com/renovatebot/github-action/commit/c571c24093fdb0143575290a676f995286a3a2be))\n- **deps:** update zizmorcore/zizmor-action action to v0.6.0\n([336e806](https://redirect.github.com/renovatebot/github-action/commit/336e80653707d98df9a8883b912f3e8571f8d632))\n\n###\n[`v46.1.19`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.1.19)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.1.18...v46.1.19)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.1.18\n([950df21](https://redirect.github.com/renovatebot/github-action/commit/950df2112c43eece905b8c8fe4fd9708b6099f8e))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency\n[@&#8203;semantic-release/github](https://redirect.github.com/semantic-release/github)\nto v12.0.9\n([f02906e](https://redirect.github.com/renovatebot/github-action/commit/f02906e544fefdb7dc6705ed6b8b654e139d1384))\n- **deps:** update dependency prettier to v3.9.2\n([dde0b8c](https://redirect.github.com/renovatebot/github-action/commit/dde0b8cedd71762a875c05ccf83174bff5cc31df))\n- **deps:** update dependency prettier to v3.9.3\n([1790d84](https://redirect.github.com/renovatebot/github-action/commit/1790d84878da6d5854c9ce63f629fc69c2f54657))\n- **deps:** update dependency prettier to v3.9.4\n([cf18a80](https://redirect.github.com/renovatebot/github-action/commit/cf18a8001fae84b2499f84ce72b8f74a6e02e6d5))\n- **deps:** update dependency typescript-eslint to v8.62.1\n([e2a831c](https://redirect.github.com/renovatebot/github-action/commit/e2a831c41a1247d57c4ca38a519b8a57b7f4de59))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([40439db](https://redirect.github.com/renovatebot/github-action/commit/40439db1f9d886031da2a424ac2c1ef5e5ab0ade))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.252.3\n([f3ee604](https://redirect.github.com/renovatebot/github-action/commit/f3ee60407c45d936c47573c2128ca20edb82a3e4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.252.4\n([fb6587d](https://redirect.github.com/renovatebot/github-action/commit/fb6587d3d124520671c28dd818a1f15361459985))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.252.5\n([08ffb41](https://redirect.github.com/renovatebot/github-action/commit/08ffb411e34665de1a005e5051947eed76cc8098))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.252.6\n([8de96ca](https://redirect.github.com/renovatebot/github-action/commit/8de96ca038fb72a574827631d58c68b2829e9c38))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.253.0\n([5628119](https://redirect.github.com/renovatebot/github-action/commit/562811936ba97fa98abfddfc3a98f44432b0e1e9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.253.1\n([9572f12](https://redirect.github.com/renovatebot/github-action/commit/9572f123a7df56d8ca069c1108141836e65d77ab))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.253.2\n([d044ae3](https://redirect.github.com/renovatebot/github-action/commit/d044ae349d8310346e49766d34de6e7445319a32))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.254.0\n([891e07c](https://redirect.github.com/renovatebot/github-action/commit/891e07c4fb22c8160e04612c9a212ccccbdd1e95))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.255.0\n([cec36e0](https://redirect.github.com/renovatebot/github-action/commit/cec36e0fb004d4416ce1e748cb9eecbe77f7a9e4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.255.2\n([ac6f89c](https://redirect.github.com/renovatebot/github-action/commit/ac6f89c09a0bea04cafdb4df6ea4de6ab832791a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.256.0\n([d8ab09a](https://redirect.github.com/renovatebot/github-action/commit/d8ab09a1d4e7e7c240157524fdedf2ff8a3b141d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.256.1\n([63b2a4d](https://redirect.github.com/renovatebot/github-action/commit/63b2a4da69762f88aa9d9a1505bbbe391f899962))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.256.2\n([7f2db1d](https://redirect.github.com/renovatebot/github-action/commit/7f2db1d30107d2af1a5260a8f38bd589dd044ca6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.256.3\n([d63a0f4](https://redirect.github.com/renovatebot/github-action/commit/d63a0f46d549184cf25d76be76f16235e9d540f8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.257.2\n([368980a](https://redirect.github.com/renovatebot/github-action/commit/368980ac97363a6943c81b8cbdf44cb173dbe5c9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.257.4\n([337f317](https://redirect.github.com/renovatebot/github-action/commit/337f31718bfc025db93658badfc8c06a451bc0bc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.257.5\n([9330ec3](https://redirect.github.com/renovatebot/github-action/commit/9330ec31a96c5735a19a5c164362b8f71b5ede42))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.257.6\n([3c05155](https://redirect.github.com/renovatebot/github-action/commit/3c0515559f0ed932faf1e772ec4e01eb878bfff7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.257.7\n([5787ba3](https://redirect.github.com/renovatebot/github-action/commit/5787ba369c9e46e832233517e8dffe998615d5f6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.257.9\n([6df70f7](https://redirect.github.com/renovatebot/github-action/commit/6df70f713cfc8c685502784d090ff267040f51cc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.258.0\n([2866786](https://redirect.github.com/renovatebot/github-action/commit/2866786ffef3059c9fc8bbf8dee1ef3eeb3fc021))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.258.1\n([91eee10](https://redirect.github.com/renovatebot/github-action/commit/91eee10d7aa670df22f2555556fb3a226b0225fd))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.259.0\n([f770175](https://redirect.github.com/renovatebot/github-action/commit/f7701752360f72239152f5245f37fcbaab9cc728))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.259.2\n([462028a](https://redirect.github.com/renovatebot/github-action/commit/462028aa45514bba3601dd3ca0bc9f1ce93c0893))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.259.3\n([69cde7f](https://redirect.github.com/renovatebot/github-action/commit/69cde7f96ec293e77a3fcb92f1db7ee6c6aa0f31))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.260.0\n([30ec257](https://redirect.github.com/renovatebot/github-action/commit/30ec2570c4f432d584ca3317760a6e32631a6c44))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v43.260.2\n([203f0f2](https://redirect.github.com/renovatebot/github-action/commit/203f0f2e8278f5ed2dd381c5ac202b0d7c6f56fd))\n\n</details>\n\n<details>\n<summary>dtolnay/thiserror (thiserror)</summary>\n\n###\n[`v2.0.20`](https://redirect.github.com/dtolnay/thiserror/releases/tag/2.0.20)\n\n[Compare\nSource](https://redirect.github.com/dtolnay/thiserror/compare/2.0.19...2.0.20)\n\n- Suppress redundant\\_field\\_names clippy lint in generated code\n([#&#8203;454](https://redirect.github.com/dtolnay/thiserror/issues/454))\n\n###\n[`v2.0.19`](https://redirect.github.com/dtolnay/thiserror/releases/tag/2.0.19)\n\n[Compare\nSource](https://redirect.github.com/dtolnay/thiserror/compare/2.0.18...2.0.19)\n\n- Update to syn 3\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend\nRenovate](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0My4yODguMCIsInVwZGF0ZWRJblZlciI6IjQzLjI4OC4wIiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-08-21T19:30:55Z",
          "tree_id": "2921172eb085d9d569920241f56f57204c3630b6",
          "url": "https://github.com/slnc/ifchange/commit/3bea12318efdf84a8fb8a953fdae71252751fd7b"
        },
        "date": 1787340797827,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4424238,
            "range": "± 51288",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7139923,
            "range": "± 290420",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37968781,
            "range": "± 2177235",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 53940880,
            "range": "± 453287",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "fe2ac14c2486d082c45baaaad3c3afeb41f5f9e6",
          "message": "chore: add make clean to remove build artifacts (#56)\n\n## Why\nNo single command cleaned all generated artifacts; `target/` alone grows\nto multiple GiB.\n\n## What\n- Add `Makefile` with a `clean` target that runs `cargo clean` and\nremoves generated npm/pypi packaging output (`pypi/ifchange/bin`,\n`pypi/dist`, `npm/platforms`, `npm/README.md`) and Python `__pycache__`\ndirs.\n\n## Verify / Risk\n- [x] Ran `make clean` locally; removed all listed artifacts, reclaimed\n~3.6 GiB. Only removes gitignored/generated files.",
          "timestamp": "2026-09-27T16:44:06+02:00",
          "tree_id": "607f68a0c47eeaf35813f51a47be54def29d5605",
          "url": "https://github.com/slnc/ifchange/commit/fe2ac14c2486d082c45baaaad3c3afeb41f5f9e6"
        },
        "date": 1790520360249,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2478254,
            "range": "± 41154",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 4563883,
            "range": "± 337181",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 27874612,
            "range": "± 1173074",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 38455625,
            "range": "± 502492",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d5631d5e3981447a0a021a32aa7d40d76b1a442a",
          "message": "chore(deps): update all non-security dependencies (#55)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change | Pending |\n|---|---|---|---|---|\n|\n[SonarSource/sonarqube-scan-action](https://redirect.github.com/SonarSource/sonarqube-scan-action)\n([changelog](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/22918119ff8e1ca75a623e15c8296b6ea4fbe28f..d209202bc7d53ff1cc128f7f907dac145c9d6ae9))\n| action | digest | `2291811` → `d209202` | |\n|\n[actions/download-artifact](https://redirect.github.com/actions/download-artifact)\n([changelog](https://redirect.github.com/actions/download-artifact/compare/3e5f45b2cfb9172054b4087a40e8e0b5a5461e7c..9000827ccba6bdab643e8b6fd33ac0654aef8333))\n| action | digest | `3e5f45b` → `9000827` | |\n| [actions/setup-node](https://redirect.github.com/actions/setup-node)\n([changelog](https://redirect.github.com/actions/setup-node/compare/820762786026740c76f36085b0efc47a31fe5020..949feb2413d6458794dcd2491c4babbbce0c15c1))\n| action | digest | `8207627` → `949feb2` | |\n|\n[actions/upload-artifact](https://redirect.github.com/actions/upload-artifact)\n([changelog](https://redirect.github.com/actions/upload-artifact/compare/043fb46d1a93c77aae656e7c1c64a875d1fc6a0a..cf430e030ddbb5b0abf93d22962f4752f3646cd9))\n| action | digest | `043fb46` → `cf430e0` | |\n| [clap](https://redirect.github.com/clap-rs/clap) | dependencies |\npatch | `4.6.6` → `4.6.7` | |\n|\n[codecov/codecov-action](https://redirect.github.com/codecov/codecov-action)\n([changelog](https://redirect.github.com/codecov/codecov-action/compare/fb8b3582c8e4def4969c97caa2f19720cb33a72f..303a32d7a59b442fa8d48b6a1cc6825c09c847a5))\n| action | digest | `fb8b358` → `303a32d` | |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | minor | `v46.2.2` → `v46.3.7` | `v46.3.8` |\n| [rstest](https://redirect.github.com/la10736/rstest) |\ndev-dependencies | minor | `0.26` → `0.27` | |\n|\n[softprops/action-gh-release](https://redirect.github.com/softprops/action-gh-release)\n([changelog](https://redirect.github.com/softprops/action-gh-release/compare/3d0d9888cb7fd7b750713d6e236d1fcb99157228..efb35369e0ad2afab669f228072c1b0d510eae64))\n| action | digest | `3d0d988` → `efb3536` | |\n| [thiserror](https://redirect.github.com/dtolnay/thiserror) |\ndependencies | patch | `2.0.20` → `2.0.21` | |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>clap-rs/clap (clap)</summary>\n\n###\n[`v4.6.7`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#467---2026-09-14)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.6.6...v4.6.7)\n\n##### Features\n\n- *(derive)* Add `#[command(defer = <bool>)]` attribute to opt-in to\nlazy initialisation of subcommands\n\n</details>\n\n<details>\n<summary>renovatebot/github-action</summary>\n\n###\n[`v46.3.7`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.7)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.6...v46.3.7)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.3.6\n([f6f0792](https://redirect.github.com/renovatebot/github-action/commit/f6f0792ea75514a172a5305157b3ba8abcbf9c89))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.19.0\n([51aa201](https://redirect.github.com/renovatebot/github-action/commit/51aa20135ad2fa7bce3176d614557cde8c0e2347))\n- **deps:** update dependency lint-staged to v17.6.0\n([ce26faf](https://redirect.github.com/renovatebot/github-action/commit/ce26faff62c9ec53b3fb99eaae10757dd4079f89))\n- **deps:** update dependency prettier to v3.9.9\n([0fcb47f](https://redirect.github.com/renovatebot/github-action/commit/0fcb47fcb794398bd015e1f6239e38da1167903d))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([371c17c](https://redirect.github.com/renovatebot/github-action/commit/371c17cf1a1ff6f51406b1ddbcb2c9a5a7b0d818))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.121.3\n([ba18a70](https://redirect.github.com/renovatebot/github-action/commit/ba18a7056613d22acf8843f2a5034975f710791e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.121.4\n([f79cd7c](https://redirect.github.com/renovatebot/github-action/commit/f79cd7c66f84886e80b15bce43f8e8c86abb4879))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.123.0\n([68a2f37](https://redirect.github.com/renovatebot/github-action/commit/68a2f374b4d23b8dfbbf031d227397e1333ea76a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.124.2\n([a95e1af](https://redirect.github.com/renovatebot/github-action/commit/a95e1afed55b753a92cc491222ccbd2798e7cbb0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.125.2\n([f949b28](https://redirect.github.com/renovatebot/github-action/commit/f949b28b98676b802924e0ce1f5dca3457b91325))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.126.0\n([b9e6d61](https://redirect.github.com/renovatebot/github-action/commit/b9e6d61d85ef0840fdc3b6d3174d71bb6553e93b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.127.1\n([b08001d](https://redirect.github.com/renovatebot/github-action/commit/b08001db906cb495e79e15f7a685e63f3ec1922b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.129.0\n([176ff48](https://redirect.github.com/renovatebot/github-action/commit/176ff480eccc854734178c1e16cb5d01979ed781))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.130.0\n([b9930a7](https://redirect.github.com/renovatebot/github-action/commit/b9930a702a2b2ea2a9fcafef8a12df69ba068049))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.131.0\n([902e339](https://redirect.github.com/renovatebot/github-action/commit/902e33921ce4dc767bac4e1cfab09d6c9cf9a82f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.131.3\n([c7be731](https://redirect.github.com/renovatebot/github-action/commit/c7be731770a70853ff1dd10e5ca1291983be498a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.132.0\n([b21e0a8](https://redirect.github.com/renovatebot/github-action/commit/b21e0a8c6ffa68b97f3fac51e4acaf9df6e269f1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.132.1\n([c68f408](https://redirect.github.com/renovatebot/github-action/commit/c68f40830466b60fa4376ccfc78d1fb87c619009))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.132.2\n([efdddad](https://redirect.github.com/renovatebot/github-action/commit/efdddada19ed58d6845a4d021aac98ca94704da1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.132.4\n([a320599](https://redirect.github.com/renovatebot/github-action/commit/a320599b076ae1de3df75dd2ab68a27575316317))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.132.5\n([a626e1b](https://redirect.github.com/renovatebot/github-action/commit/a626e1b807635688978da698f055b9727dff1cd4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.132.6\n([89ad133](https://redirect.github.com/renovatebot/github-action/commit/89ad133cbea5235f192905a2365774e4fb5b7661))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.133.0\n([c29762e](https://redirect.github.com/renovatebot/github-action/commit/c29762e038b5e99156cd2d3db5abb2408334566e))\n\n###\n[`v46.3.6`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.6)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.5...v46.3.6)\n\n##### Bug Fixes\n\n- ensure logs use coloured output\n([#&#8203;1083](https://redirect.github.com/renovatebot/github-action/issues/1083))\n([c368bd1](https://redirect.github.com/renovatebot/github-action/commit/c368bd1b3d8eed82a170a7f7d243e7f555ba3501)),\ncloses\n[#&#8203;970](https://redirect.github.com/renovatebot/github-action/issues/970)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.3.5\n([95f5665](https://redirect.github.com/renovatebot/github-action/commit/95f566512987884f16c085b49a7aef3f76fb3c16))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency typescript-eslint to v8.70.1\n([339064e](https://redirect.github.com/renovatebot/github-action/commit/339064e8edec2397719fa63793ba155f84d3e57d))\n- **deps:** update semantic-release monorepo\n([a0ea084](https://redirect.github.com/renovatebot/github-action/commit/a0ea08461f352d4a50cf3cf63ed521e5e9af9d33))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.116.0\n([ecd6815](https://redirect.github.com/renovatebot/github-action/commit/ecd68155e183cdac3bd14c5b7265367c99f28ef9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.116.1\n([687bf74](https://redirect.github.com/renovatebot/github-action/commit/687bf74d45080d8f67fe04e04bf6b799ff272028))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.117.0\n([38b166e](https://redirect.github.com/renovatebot/github-action/commit/38b166ec0c831e8538da154f9073f6a2af469149))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.117.1\n([d2f2ff9](https://redirect.github.com/renovatebot/github-action/commit/d2f2ff9e532a28b6baf412aac6577bf0f6c8a38f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.117.2\n([79feb4a](https://redirect.github.com/renovatebot/github-action/commit/79feb4a54423887f86c520d5e480a275b466aca0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.118.1\n([b33ff4f](https://redirect.github.com/renovatebot/github-action/commit/b33ff4f9d1f027f347a27d422d5f3538a13d271c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.119.1\n([1155eb1](https://redirect.github.com/renovatebot/github-action/commit/1155eb1e83d2dbbdda6609edabce2f2a1d27e7cf))\n\n###\n[`v46.3.5`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.5)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.4...v46.3.5)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.3.4\n([daa3d6d](https://redirect.github.com/renovatebot/github-action/commit/daa3d6d6901fb4b7257eb732891dafa86fb1aded))\n\n##### Miscellaneous Chores\n\n- **deps:** update commitlint monorepo to v21.2.3\n([4857c68](https://redirect.github.com/renovatebot/github-action/commit/4857c6870eafcecffd130e3a1dee7a5083ea9489))\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.13.6\n([c9c68ec](https://redirect.github.com/renovatebot/github-action/commit/c9c68ecc828692d6f6f37f4c8b3473dd08afa08c))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([be286e9](https://redirect.github.com/renovatebot/github-action/commit/be286e9e5546b48a9ec908327a52bb01450bd982))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.115.10\n([3cbf83a](https://redirect.github.com/renovatebot/github-action/commit/3cbf83af7f631ee317a23bd0aaf1db118135b6e1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.115.12\n([005d8b7](https://redirect.github.com/renovatebot/github-action/commit/005d8b762c2e38fbc2bec0a164e186b90d5e2ef4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.115.13\n([dbe3ae6](https://redirect.github.com/renovatebot/github-action/commit/dbe3ae60b9a7731e3404398560ab2900579fb4c5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.115.5\n([398f238](https://redirect.github.com/renovatebot/github-action/commit/398f23884bb47796c8534f40e6f7f529f04cc726))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.115.6\n([a5ad697](https://redirect.github.com/renovatebot/github-action/commit/a5ad69776fa342951e8bf949916274aba5eed1a7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.115.7\n([8e0a2ed](https://redirect.github.com/renovatebot/github-action/commit/8e0a2ed52d8dc272216f87e3214c0930c3e7d01f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.115.9\n([cd624bc](https://redirect.github.com/renovatebot/github-action/commit/cd624bc9d4cf3e55b848afde542c3d4b7dbbf816))\n\n###\n[`v46.3.4`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.4)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.3...v46.3.4)\n\n##### Bug Fixes\n\n- allow `renovate-image` to take a full digest-pinned image\n([#&#8203;1082](https://redirect.github.com/renovatebot/github-action/issues/1082))\n([16deced](https://redirect.github.com/renovatebot/github-action/commit/16decedb2e2683cd1d629ae3367670e8491f5ac5))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.13.5\n([a6b6810](https://redirect.github.com/renovatebot/github-action/commit/a6b6810e555da590d5c0f75b40f20a0603cd703e))\n- **deps:** update dependency prettier to v3.9.7\n([4c5732b](https://redirect.github.com/renovatebot/github-action/commit/4c5732b0c8f83351f170c71dd1eba43db71e6bc1))\n- **deps:** update dependency prettier to v3.9.8\n([10c72ed](https://redirect.github.com/renovatebot/github-action/commit/10c72ed58201883bbf8ae977e6aab0398b7f6f5d))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.105.4\n([bf42745](https://redirect.github.com/renovatebot/github-action/commit/bf42745556f9dfd969197e6ca8950c69c3fd6084))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.106.0\n([d0ccb74](https://redirect.github.com/renovatebot/github-action/commit/d0ccb74eb9ef0a60280e85bbd83ea24d6b7b2bd1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.107.0\n([9f490cc](https://redirect.github.com/renovatebot/github-action/commit/9f490ccde0243e09595417403903d84cc548310c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.108.1\n([31beecb](https://redirect.github.com/renovatebot/github-action/commit/31beecb040ab82fc5234ac89b65f00886c1c059f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.108.2\n([0facf98](https://redirect.github.com/renovatebot/github-action/commit/0facf988a4a42599629fd006a1dd63f09aa7fda0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.109.1\n([e1c7618](https://redirect.github.com/renovatebot/github-action/commit/e1c7618f6ea4cb419907c88ee4d0744c550926a5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.111.2\n([d7d48a9](https://redirect.github.com/renovatebot/github-action/commit/d7d48a9e604a5c2b8fcc8b74d7cda2d90118809c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.111.3\n([09451de](https://redirect.github.com/renovatebot/github-action/commit/09451de0fa958db17f9008cb6017429ad30dab09))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.111.4\n([8c96461](https://redirect.github.com/renovatebot/github-action/commit/8c964613b60c452cd0236ad298d197be60d00589))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.112.3\n([507727b](https://redirect.github.com/renovatebot/github-action/commit/507727b5a1d0f5bcfe38a25c13dada2f2b22a1c9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.113.0\n([fa32a68](https://redirect.github.com/renovatebot/github-action/commit/fa32a689a7168909fc104e1a1b6df79f52b82302))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.115.0\n([9b4d9e8](https://redirect.github.com/renovatebot/github-action/commit/9b4d9e81d6f898784a3e55f27e4407a098537845))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.115.1\n([0918312](https://redirect.github.com/renovatebot/github-action/commit/0918312b3c3706b8033bda8d7ca739b763cce1b8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.115.2\n([56af4b3](https://redirect.github.com/renovatebot/github-action/commit/56af4b3f31dcb2a1c608bece25aa793842bdbaae))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.115.4\n([63d12f6](https://redirect.github.com/renovatebot/github-action/commit/63d12f680b97e39dd213796250d06de7afb7c74b))\n\n###\n[`v46.3.3`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.3)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.2...v46.3.3)\n\n##### Bug Fixes\n\n- removed tty allocation in docker run\n([#&#8203;1056](https://redirect.github.com/renovatebot/github-action/issues/1056))\n([5be7d62](https://redirect.github.com/renovatebot/github-action/commit/5be7d625e5d13bbef7d613381258d5e277cd219e))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.104.2\n([026667e](https://redirect.github.com/renovatebot/github-action/commit/026667ea925b004b58b65dfb5d29fa20c966dd81))\n\n###\n[`v46.3.2`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.2)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.1...v46.3.2)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.3.1\n([43928c9](https://redirect.github.com/renovatebot/github-action/commit/43928c96cf6025eab3cd235192f7568b7daffcab))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.13.4\n([932e9ab](https://redirect.github.com/renovatebot/github-action/commit/932e9abe313da357e297f0f8fff03bba16711018))\n- **deps:** update dependency lint-staged to v17.5.1\n([648dd25](https://redirect.github.com/renovatebot/github-action/commit/648dd25a82bad73d5da2e8fe5272d718d3c76502))\n- **deps:** update dependency typescript-eslint to v8.70.0\n([66a9767](https://redirect.github.com/renovatebot/github-action/commit/66a976726be94d23bd1b596a55dd363de18dac9b))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([988567d](https://redirect.github.com/renovatebot/github-action/commit/988567d8aad51e81ba7260d33d5593cc9e894f3f))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.101.2\n([083cf5f](https://redirect.github.com/renovatebot/github-action/commit/083cf5f02c5a838bd0eb6e9cbc2e642bf78fa0ac))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.103.0\n([6f3d021](https://redirect.github.com/renovatebot/github-action/commit/6f3d0216ddc6493aeb9ed3563e65ce3508b3a15a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.103.1\n([4715cc2](https://redirect.github.com/renovatebot/github-action/commit/4715cc2fd8e202b16b2de5ce2fa2cdb65e0ec7b5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.103.2\n([3d0f735](https://redirect.github.com/renovatebot/github-action/commit/3d0f735097dce37b1c09119eb3354b1205873930))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.103.3\n([6879e63](https://redirect.github.com/renovatebot/github-action/commit/6879e63e1036f932eeefc1a32117d2371cbc5035))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.103.6\n([3a6c618](https://redirect.github.com/renovatebot/github-action/commit/3a6c61852cb062a53b29c2ac0058550c0ad06e24))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.103.7\n([fdee7c3](https://redirect.github.com/renovatebot/github-action/commit/fdee7c3e97f42c6f68e966a3fcef6169ee9da8df))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.104.0\n([90bf1b8](https://redirect.github.com/renovatebot/github-action/commit/90bf1b8f251920827e0b96f1153ddad099af8cbd))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.104.1\n([33a41eb](https://redirect.github.com/renovatebot/github-action/commit/33a41eb43f181922bd9412ebecc9ffb5ff2d7107))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.83.2\n([6929eb3](https://redirect.github.com/renovatebot/github-action/commit/6929eb3c0647cfeab010124568235e9bff32bdfd))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.85.0\n([c05fc1c](https://redirect.github.com/renovatebot/github-action/commit/c05fc1c17ad8a2ff94fa0cb9ede12f1a4e2f4dbf))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.86.0\n([b2d330f](https://redirect.github.com/renovatebot/github-action/commit/b2d330f4d5a63780b0c8c226b86002bf0c39205e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.87.1\n([45b29f8](https://redirect.github.com/renovatebot/github-action/commit/45b29f88ac43cd1d951de44e2605fff1fbb2255e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.89.1\n([ede5c3d](https://redirect.github.com/renovatebot/github-action/commit/ede5c3d0b6b708665f21b8239eb00165ce641186))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.90.2\n([e858331](https://redirect.github.com/renovatebot/github-action/commit/e858331f7b8bb954c1850f5756f1534ca2f937fd))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.90.3\n([ad61b27](https://redirect.github.com/renovatebot/github-action/commit/ad61b27bdad83b1ebadac21e25b5eee296de2abc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.91.0\n([ff751e7](https://redirect.github.com/renovatebot/github-action/commit/ff751e743300c9fa369b42867855d176fc1d8f09))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.93.0\n([9cebcf4](https://redirect.github.com/renovatebot/github-action/commit/9cebcf40c61d324dccaae3f2c0519c434a793dde))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.93.4\n([ca7df67](https://redirect.github.com/renovatebot/github-action/commit/ca7df671a39123b4b010c6ae7dcb9170e0588d01))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.93.5\n([4284f58](https://redirect.github.com/renovatebot/github-action/commit/4284f58050005b108262be7f59a19bc0ef5be267))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.93.7\n([c3b30e4](https://redirect.github.com/renovatebot/github-action/commit/c3b30e42c004709f444acbc20b4271ed7cb0005e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.93.8\n([e2f1b3f](https://redirect.github.com/renovatebot/github-action/commit/e2f1b3f829c48f713ef3eac743b134b7becb682b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.94.0\n([dc5cb82](https://redirect.github.com/renovatebot/github-action/commit/dc5cb8200854b11c3354b4950eadd11f2815acca))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.95.0\n([355242e](https://redirect.github.com/renovatebot/github-action/commit/355242e1728433e436789fa7cfb1ddeaa24cff4c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.96.1\n([7e0980b](https://redirect.github.com/renovatebot/github-action/commit/7e0980bcf9d66e06b8b838c5e9e4fe7a4198b05a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.97.1\n([cd87065](https://redirect.github.com/renovatebot/github-action/commit/cd87065e03b26d2e230fb7fa2f3eb35089055244))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.97.2\n([6ed99ad](https://redirect.github.com/renovatebot/github-action/commit/6ed99ad2e0debb1dbf141355302d92be4d063a02))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.97.4\n([0aa34a2](https://redirect.github.com/renovatebot/github-action/commit/0aa34a20dc964b433f0090f8899daab46dafe7bc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.97.5\n([257a2f5](https://redirect.github.com/renovatebot/github-action/commit/257a2f5305a12f188c03eccdfcf0f2c92a58014e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.97.6\n([5275fda](https://redirect.github.com/renovatebot/github-action/commit/5275fdaf76eef03714238751d939e8f7697daf1d))\n\n###\n[`v46.3.1`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.1)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.0...v46.3.1)\n\n##### Documentation\n\n- update references to actions/checkout to v6.1.0\n([270bd44](https://redirect.github.com/renovatebot/github-action/commit/270bd4481995bf304d9cd62386ed8f3171483f00))\n- update references to renovatebot/github-action to v46.3.0\n([ca6199c](https://redirect.github.com/renovatebot/github-action/commit/ca6199cf7c2fbb02d11c53b6d44bae9189e0fa9f))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency lint-staged to v17.5.0\n([e4afbec](https://redirect.github.com/renovatebot/github-action/commit/e4afbec37dd0c1988887b6608b26dfb721ba6af7))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([f2129fd](https://redirect.github.com/renovatebot/github-action/commit/f2129fd52a9881781171f7a8d8442e1379f8accc))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.82.0\n([c4d5363](https://redirect.github.com/renovatebot/github-action/commit/c4d53634573bf815b69b4d465cb2033da6893f73))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.82.1\n([8b0261f](https://redirect.github.com/renovatebot/github-action/commit/8b0261f5c225e4dc18fd6c8d1bd0428429c2ebe2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.82.2\n([8a8de6e](https://redirect.github.com/renovatebot/github-action/commit/8a8de6e22ed07feae554136be85af1ba65364188))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.82.3\n([9abb489](https://redirect.github.com/renovatebot/github-action/commit/9abb4898a2bf77097fc05cdec312bde36e9b4701))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.82.4\n([2052a98](https://redirect.github.com/renovatebot/github-action/commit/2052a984e1c3353c8b5d11aa6addee7a556b2c22))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.82.5\n([279e28e](https://redirect.github.com/renovatebot/github-action/commit/279e28e1d67367e068cf94a7b8deb19005bba0fb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.83.0\n([0c8dbee](https://redirect.github.com/renovatebot/github-action/commit/0c8dbeee7f2e58fb8746a8c7bb59e0b7d2457e26))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.83.1\n([4a521e0](https://redirect.github.com/renovatebot/github-action/commit/4a521e02fdb231f912dd4d97d085c3d7236caef9))\n\n###\n[`v46.3.0`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.0)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.2.6...v46.3.0)\n\n##### Features\n\n- support forwarding list of env vars to renovate container\n([#&#8203;1032](https://redirect.github.com/renovatebot/github-action/issues/1032))\n([300c83c](https://redirect.github.com/renovatebot/github-action/commit/300c83c1736241b7daac3aedca5e7b34109fdca6))\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.2.6\n([3faa2c5](https://redirect.github.com/renovatebot/github-action/commit/3faa2c53d51cfbe9852cf66300a309c34b3dd6a6))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency globals to v17.12.0\n([3f58ef0](https://redirect.github.com/renovatebot/github-action/commit/3f58ef097c24353b6483c083b8095636f1d14094))\n- **deps:** update dependency typescript-eslint to v8.69.0\n([#&#8203;1079](https://redirect.github.com/renovatebot/github-action/issues/1079))\n([5aa1617](https://redirect.github.com/renovatebot/github-action/commit/5aa161795bd7b7fab39aef35c202ff6e698c911c))\n- **deps:** update node.js to v24.21.0\n([e2492d8](https://redirect.github.com/renovatebot/github-action/commit/e2492d8f4e0291b9648bbfbafe83c1f7b17affb5))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.66.1\n([475bf62](https://redirect.github.com/renovatebot/github-action/commit/475bf62f10b4c204aeb018389da0b0aff3a44b66))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.69.10\n([aa7362f](https://redirect.github.com/renovatebot/github-action/commit/aa7362fa88020d947dd79a7e658986a6c3477b7b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.69.11\n([c7ada95](https://redirect.github.com/renovatebot/github-action/commit/c7ada95d667957e2495f6e11bdc50152bbe57b74))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.69.12\n([cc851b7](https://redirect.github.com/renovatebot/github-action/commit/cc851b764f1cc24348088fef94209b33f2798d30))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.69.13\n([2bdf2c7](https://redirect.github.com/renovatebot/github-action/commit/2bdf2c727e6c215d662a3bb05c1f73e9c88ccf59))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.69.3\n([3759ca2](https://redirect.github.com/renovatebot/github-action/commit/3759ca246bb14fda919f8b0002df855557c40492))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.69.5\n([98a66dd](https://redirect.github.com/renovatebot/github-action/commit/98a66ddc1701d07d615e07b70cdc3d5e7a01dc24))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.69.6\n([0abb50b](https://redirect.github.com/renovatebot/github-action/commit/0abb50b6189d47fd7a6828282f0cc6ce78ba8452))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.69.7\n([8c00ab7](https://redirect.github.com/renovatebot/github-action/commit/8c00ab70d9f8e70d19ebb742355f65781525fdad))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.69.8\n([7e11e2e](https://redirect.github.com/renovatebot/github-action/commit/7e11e2ea3e613c1cdcbfaa4307c21b1e9ed6163a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.69.9\n([9fce251](https://redirect.github.com/renovatebot/github-action/commit/9fce25138fbc2f654b95fddafe434fab99c70bf2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.71.0\n([6c6f767](https://redirect.github.com/renovatebot/github-action/commit/6c6f767ee2890acd7b1dcbe3ad1e1b0803d3beb9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.72.0\n([22adb15](https://redirect.github.com/renovatebot/github-action/commit/22adb15c8e7d96ca5a9eadd703e06532828cf0db))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.73.0\n([d7415a3](https://redirect.github.com/renovatebot/github-action/commit/d7415a3f5e41cb9f83d2604fd7d4347c0aa5ebc3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.74.0\n([0cc29c5](https://redirect.github.com/renovatebot/github-action/commit/0cc29c5bc34900b3002a8becf7fd66d4b12dfdbb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.74.1\n([cf0e81f](https://redirect.github.com/renovatebot/github-action/commit/cf0e81f297d2897bcb2f494bf159bad663e26309))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.75.1\n([99eb860](https://redirect.github.com/renovatebot/github-action/commit/99eb860072ff89185183bcadca8d7fd4fce234b2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.75.2\n([11d862d](https://redirect.github.com/renovatebot/github-action/commit/11d862d9ff4e6f0b3a65992eba8f940dd20e1ddb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.79.1\n([941720f](https://redirect.github.com/renovatebot/github-action/commit/941720f93b9391b3c125baf8851b0e15d72559c6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.79.2\n([7f28c50](https://redirect.github.com/renovatebot/github-action/commit/7f28c5051b088214ad70d9328e4b72785b6c8eea))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.79.5\n([66ec983](https://redirect.github.com/renovatebot/github-action/commit/66ec98338e781f7d7c7674837a0e56748e415da1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.79.6\n([c46a127](https://redirect.github.com/renovatebot/github-action/commit/c46a1277e1946429b16d91c6482c3749a8d5de10))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.30.1\n([#&#8203;1080](https://redirect.github.com/renovatebot/github-action/issues/1080))\n([719210e](https://redirect.github.com/renovatebot/github-action/commit/719210e6de619c67cf905af3142137d67700ca9c))\n- **deps:** update zizmorcore/zizmor-action action to v0.6.4\n([8578ddd](https://redirect.github.com/renovatebot/github-action/commit/8578dddd0a67a26667082292c9604ff025ec74bb))\n\n###\n[`v46.2.6`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.2.6)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.2.5...v46.2.6)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.2.5\n([48ae7cc](https://redirect.github.com/renovatebot/github-action/commit/48ae7cc4fa08546639ddf36950863a4a221f45d9))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency lint-staged to v17.4.1\n([d282d54](https://redirect.github.com/renovatebot/github-action/commit/d282d5479d3f688f5e7f6eee8eea1ace31b2c381))\n- **deps:** update dependency typescript-eslint to v8.68.0\n([#&#8203;1078](https://redirect.github.com/renovatebot/github-action/issues/1078))\n([a523046](https://redirect.github.com/renovatebot/github-action/commit/a5230464e36913c3db52b411fadc798c995a984d))\n- **deps:** update pnpm/action-setup action to v6.1.0\n([102d218](https://redirect.github.com/renovatebot/github-action/commit/102d2180390ff286a0f724c554a01588d89145ef))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([3b757d0](https://redirect.github.com/renovatebot/github-action/commit/3b757d01d1bfef6e1e4b420893ca37fe2abb186e))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.52.1\n([9984ec7](https://redirect.github.com/renovatebot/github-action/commit/9984ec7ef79c45d482a512610725f080147bd7ee))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.53.0\n([faa6419](https://redirect.github.com/renovatebot/github-action/commit/faa6419570a5e5898dd00e14094d8e4c9bedc496))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.54.0\n([2c96ef7](https://redirect.github.com/renovatebot/github-action/commit/2c96ef732e8057bb0cdff184de528ccb2e0cfe30))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.56.0\n([dcb55da](https://redirect.github.com/renovatebot/github-action/commit/dcb55da9c742b6fa5f8a22505f84ff586795592f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.56.1\n([e2c9386](https://redirect.github.com/renovatebot/github-action/commit/e2c93864cf2bf00be0f5f7826068c17eea4eb84f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.56.2\n([913f400](https://redirect.github.com/renovatebot/github-action/commit/913f40070f84b60118f74fb933b91b2eb873d5a5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.56.3\n([5e6fc58](https://redirect.github.com/renovatebot/github-action/commit/5e6fc5894d4654eebe616ccda3b82b383c8fd9fb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.57.2\n([d469fc4](https://redirect.github.com/renovatebot/github-action/commit/d469fc43aafd5271b38edba5524d291d53f739d8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.59.1\n([66c7016](https://redirect.github.com/renovatebot/github-action/commit/66c7016f33b3c5d5bff503a96cff69ecb22e23bb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.59.2\n([ec50768](https://redirect.github.com/renovatebot/github-action/commit/ec50768ccbfae85b2d940eb78b0c123f0268bca9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.59.3\n([31ef1b9](https://redirect.github.com/renovatebot/github-action/commit/31ef1b9cb297ba85d4c6c21e8be4bfa1b7d2b941))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.61.1\n([d6e525c](https://redirect.github.com/renovatebot/github-action/commit/d6e525cf433e60de5c67e8d6ee923420804f22a7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.61.3\n([a2fa5a6](https://redirect.github.com/renovatebot/github-action/commit/a2fa5a66c0f14306fa40c52e286cabe848530c91))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.61.4\n([d01e774](https://redirect.github.com/renovatebot/github-action/commit/d01e774792ed64e0a536fa04500e42bdbfa6541e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.61.5\n([d37ca4c](https://redirect.github.com/renovatebot/github-action/commit/d37ca4c8e2cd8b652fc1a5df27d361eccc7b6a0a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.61.6\n([0849a31](https://redirect.github.com/renovatebot/github-action/commit/0849a31e13a5ca13aec86fa0fe398e79bd85f5c1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.64.0\n([e8a4545](https://redirect.github.com/renovatebot/github-action/commit/e8a4545f6e79da469f8b9cad8fa5fc492e792115))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.64.1\n([878ced9](https://redirect.github.com/renovatebot/github-action/commit/878ced933d9a0cf012855f7c863b26889a22f8a7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.65.0\n([a2ab6bc](https://redirect.github.com/renovatebot/github-action/commit/a2ab6bcd3eed31ffc065bd646df0643a60354fcf))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.65.2\n([3e5ee14](https://redirect.github.com/renovatebot/github-action/commit/3e5ee149707891b7fcce907807770ae537bc733b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.65.5\n([6530be9](https://redirect.github.com/renovatebot/github-action/commit/6530be9afc9b3128747a0d7bb6e6c8848632b4d3))\n\n###\n[`v46.2.5`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.2.5)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.2.4...v46.2.5)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.2.4\n([c2ba0df](https://redirect.github.com/renovatebot/github-action/commit/c2ba0dfaf5a867f4658063a7bf9b9c0f9d27454d))\n\n##### Miscellaneous Chores\n\n- **deps:** update node.js to v24.20.0\n([8bff989](https://redirect.github.com/renovatebot/github-action/commit/8bff989b9ac9d2ea12b61acde32acfa4faedf12f))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([40119c0](https://redirect.github.com/renovatebot/github-action/commit/40119c07174280382964992dd44e557d0d647f51))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.40.0\n([7776f7b](https://redirect.github.com/renovatebot/github-action/commit/7776f7be973915b9a27517bc7e82bb2acb75a534))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.43.1\n([1a8a884](https://redirect.github.com/renovatebot/github-action/commit/1a8a884e7d4ed725ca10f8d6f3e5056ce9ad6c2e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.44.0\n([94a8afa](https://redirect.github.com/renovatebot/github-action/commit/94a8afa17e1e7b80b6fef9052f7d3db4764cabbe))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.45.2\n([91a1ccd](https://redirect.github.com/renovatebot/github-action/commit/91a1ccd91e4dbc5ef991132c5c0a69d94990f5a3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.45.3\n([9df3426](https://redirect.github.com/renovatebot/github-action/commit/9df34265148bcf1886c68b8450a52d70acbb5186))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.45.4\n([c0c2060](https://redirect.github.com/renovatebot/github-action/commit/c0c20602968b720593820ca333edeef2388371c2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.46.0\n([246e8c4](https://redirect.github.com/renovatebot/github-action/commit/246e8c46a89b4d21291f2128277ca8fadf1d23b4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.46.1\n([a2cef85](https://redirect.github.com/renovatebot/github-action/commit/a2cef852430cfe44ed22da0f5181739a28eb4a0b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.46.2\n([3ce659c](https://redirect.github.com/renovatebot/github-action/commit/3ce659c72d71c384a18120835b4706ea167dde04))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.46.4\n([cd8ceb2](https://redirect.github.com/renovatebot/github-action/commit/cd8ceb221a66c0eefd96c031270b088425722b0a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.46.5\n([8f94c87](https://redirect.github.com/renovatebot/github-action/commit/8f94c874e4b03e687accea296db7baf45a704599))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.46.6\n([7997c61](https://redirect.github.com/renovatebot/github-action/commit/7997c6104641bf412678d231697653827f864481))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.48.0\n([a60af3a](https://redirect.github.com/renovatebot/github-action/commit/a60af3a56c8b028238c19d28a0e312a4543d1f6f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.48.1\n([508cd10](https://redirect.github.com/renovatebot/github-action/commit/508cd10091b89116f25eaab3749447a1eeb032ee))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.48.2\n([cca913a](https://redirect.github.com/renovatebot/github-action/commit/cca913a96f194400d2e9b2591f36dd63885c92b7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.48.3\n([d450fc2](https://redirect.github.com/renovatebot/github-action/commit/d450fc2813d0d1b4dcd1d94b97b98ec6531d9644))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.49.0\n([0afb379](https://redirect.github.com/renovatebot/github-action/commit/0afb379995da15158706bd347a0b205dc540893c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.49.1\n([c409f02](https://redirect.github.com/renovatebot/github-action/commit/c409f028088cfefe319bd2ed38a39eec974f7151))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.50.1\n([dbb0a9b](https://redirect.github.com/renovatebot/github-action/commit/dbb0a9b6491df84b5842f88eba47c7324ce65091))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.50.2\n([f51cd98](https://redirect.github.com/renovatebot/github-action/commit/f51cd98a2e4c487ea0a87e54ee1e46083b5fde46))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.50.3\n([34b46a4](https://redirect.github.com/renovatebot/github-action/commit/34b46a43d4a0ec66cbba941612897cdef48b9be2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.51.0\n([ea6c45c](https://redirect.github.com/renovatebot/github-action/commit/ea6c45c6935ecf6ec72135b172240bc5ff423ebb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.51.2\n([9774ab2](https://redirect.github.com/renovatebot/github-action/commit/9774ab22c788c100fe1485dfe922310c2b0f1e1e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.52.0\n([e753d3e](https://redirect.github.com/renovatebot/github-action/commit/e753d3e956e65e5894351edcb0289de1ed7270c5))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.30.0\n([92becf5](https://redirect.github.com/renovatebot/github-action/commit/92becf504eb8a283372f335f55711c7cbbf3a77a))\n- **deps:** update zizmorcore/zizmor-action action to v0.6.3\n([ea548b4](https://redirect.github.com/renovatebot/github-action/commit/ea548b4f4c9d26d6519985d2d0f1e0518a3082cd))\n\n###\n[`v46.2.4`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.2.4)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.2.3...v46.2.4)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.2.3\n([42d0056](https://redirect.github.com/renovatebot/github-action/commit/42d00564e5bcc681b3b73a94881306f9f532e80f))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([e3c0c2e](https://redirect.github.com/renovatebot/github-action/commit/e3c0c2ebbd6481728eb9ac4f2c0b1f620506299c))\n\n###\n[`v46.2.3`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.2.3)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.2.2...v46.2.3)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.2.2\n([49f4ea0](https://redirect.github.com/renovatebot/github-action/commit/49f4ea05ae32e1e9cb4e0d6a65d957e03a7b6c72))\n\n##### Miscellaneous Chores\n\n- **deps:** update actions/cache action to v6\n([#&#8203;1070](https://redirect.github.com/renovatebot/github-action/issues/1070))\n([90e0199](https://redirect.github.com/renovatebot/github-action/commit/90e019926b72b87f63a386f6261ac697d8929da3))\n- **deps:** update actions/setup-node action to v7\n([#&#8203;1071](https://redirect.github.com/renovatebot/github-action/issues/1071))\n([498e972](https://redirect.github.com/renovatebot/github-action/commit/498e97290e5ab6b09f65a5e4512bc0d210633f58))\n- **deps:** update commitlint monorepo to v21\n([#&#8203;1073](https://redirect.github.com/renovatebot/github-action/issues/1073))\n([22967b6](https://redirect.github.com/renovatebot/github-action/commit/22967b61c5d8cf7ba018bfeac76850e9ad81c313))\n- **deps:** update dependency\n[@&#8203;semantic-release/git](https://redirect.github.com/semantic-release/git)\nto v11\n([#&#8203;1074](https://redirect.github.com/renovatebot/github-action/issues/1074))\n([bea653f](https://redirect.github.com/renovatebot/github-action/commit/bea653f1a82a5325693bff640ec683f024652826))\n- **deps:** update dependency\n[@&#8203;tsconfig/node24](https://redirect.github.com/tsconfig/node24)\nto v24.0.5\n([72cf06d](https://redirect.github.com/renovatebot/github-action/commit/72cf06dc853a5dc1042d4742c67c0c0583be601c))\n- **deps:** update dependency esbuild to v0.28.2\n([0e6d970](https://redirect.github.com/renovatebot/github-action/commit/0e6d970e3721963927e7d89b6606e70004807dee))\n- **deps:** update dependency eslint-plugin-json to v5\n([#&#8203;1075](https://redirect.github.com/renovatebot/github-action/issues/1075))\n([63f2879](https://redirect.github.com/renovatebot/github-action/commit/63f287992cfbd15386dedcfd077bc0036043c516))\n- **deps:** update dependency globals to v17.10.0\n([d402615](https://redirect.github.com/renovatebot/github-action/commit/d40261593190d1563f55e7c644220522b2164f41))\n- **deps:** update dependency globals to v17.11.0\n([675198d](https://redirect.github.com/renovatebot/github-action/commit/675198d033d4f12d1dc8788b3fa38dab8de96ca7))\n- **deps:** update dependency semantic-release to v25.0.9\n([ac9a74d](https://redirect.github.com/renovatebot/github-action/commit/ac9a74de96e266815a839d148bd49a850db07175))\n- **deps:** update dependency typescript-eslint to v8.66.0\n([af5132f](https://redirect.github.com/renovatebot/github-action/commit/af5132ff3e05fe84cdb45a79f29f468debdecbbb))\n- **deps:** update dependency typescript-eslint to v8.67.0\n([39cdfd1](https://redirect.github.com/renovatebot/github-action/commit/39cdfd1ba3ed25fe5eb21a47995782a1a03b6f17))\n- fix zizmor errors\n([#&#8203;1072](https://redirect.github.com/renovatebot/github-action/issues/1072))\n([613ec41](https://redirect.github.com/renovatebot/github-action/commit/613ec4188ecb165b2ef98612a2577428db9ac7c5))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([7df1c30](https://redirect.github.com/renovatebot/github-action/commit/7df1c306d992053a338af5af7b3cc5e8f5e8abce))\n\n##### Continuous Integration\n\n- **deps:** update dependency actions/checkout to v7\n([#&#8203;1077](https://redirect.github.com/renovatebot/github-action/issues/1077))\n([d6180bb](https://redirect.github.com/renovatebot/github-action/commit/d6180bbe8f53a8fed08c99ad7aa3186f050d8840))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.17.2\n([8695952](https://redirect.github.com/renovatebot/github-action/commit/8695952659649d41a2453484ca6b5a182acc0b78))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.17.3\n([82eda2d](https://redirect.github.com/renovatebot/github-action/commit/82eda2db7a5f790cad025db7859fb8a82798dc42))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.20.1\n([f478bc0](https://redirect.github.com/renovatebot/github-action/commit/f478bc03031c40245f2fc79352d7716b98a06d89))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.22.0\n([755e0d3](https://redirect.github.com/renovatebot/github-action/commit/755e0d3c2e1d6fe4d090a754cdd8b2692a24b557))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.23.0\n([3cb9274](https://redirect.github.com/renovatebot/github-action/commit/3cb9274b551d1d764f520388b1748be1130e7cb7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.23.3\n([4436421](https://redirect.github.com/renovatebot/github-action/commit/44364217db439e07b5603858baab9d755b70823e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.24.2\n([15b3538](https://redirect.github.com/renovatebot/github-action/commit/15b353822cba19e106b790443dcaac694d430e73))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.24.3\n([489f1d0](https://redirect.github.com/renovatebot/github-action/commit/489f1d0bff96c4a97e9200ac5b8484dc0cd65e91))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.25.0\n([3683bf4](https://redirect.github.com/renovatebot/github-action/commit/3683bf4099c676129b3a465ddaaa7668f6f80bb1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.26.0\n([e133651](https://redirect.github.com/renovatebot/github-action/commit/e133651c73ea9d63c7d1008697a168470acdd71c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.27.0\n([e22f3f6](https://redirect.github.com/renovatebot/github-action/commit/e22f3f6248151f8ceb0657c13f33c9547e0de00f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.28.0\n([2057af5](https://redirect.github.com/renovatebot/github-action/commit/2057af5b012433f8823628e0061bd3a9d9544880))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.29.2\n([56c415f](https://redirect.github.com/renovatebot/github-action/commit/56c415fdfa58e173c698f4a3329b6051590d5a89))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.29.4\n([88330ca](https://redirect.github.com/renovatebot/github-action/commit/88330cac42f8059db4d3f9175b33b4f4f4ff91e4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.29.5\n([cf40db9](https://redirect.github.com/renovatebot/github-action/commit/cf40db9b5c341c75cab759851784ec3724dcfb41))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.30.0\n([359d861](https://redirect.github.com/renovatebot/github-action/commit/359d861ae6cf9a3d0da3dd013c540708bd0c00d8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.30.1\n([be07738](https://redirect.github.com/renovatebot/github-action/commit/be077385c4a82f29b58bde6480825c87a990962b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.30.2\n([4c3519a](https://redirect.github.com/renovatebot/github-action/commit/4c3519abe711e81acc6280e18f9baf4d044a4383))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.30.3\n([a08a921](https://redirect.github.com/renovatebot/github-action/commit/a08a921eda54f888654fe48210254db96773ee21))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.30.4\n([fff9ff0](https://redirect.github.com/renovatebot/github-action/commit/fff9ff0adf4927dafa41cc9c7f3a02f7225a270b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.31.0\n([e5d35d4](https://redirect.github.com/renovatebot/github-action/commit/e5d35d4927f9a4cfbca90f879c0d9f7b446c1ddc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.32.1\n([be027ab](https://redirect.github.com/renovatebot/github-action/commit/be027ab02517431b100f78ff0aaca6ce6ad98a44))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.32.2\n([e5b51b4](https://redirect.github.com/renovatebot/github-action/commit/e5b51b4c4b94ae696f7ee0cb39eb349116cc7c8e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.32.5\n([21f4128](https://redirect.github.com/renovatebot/github-action/commit/21f41284a39ef7a0baff5923aa494ce24697fd05))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.32.6\n([c3a9bd4](https://redirect.github.com/renovatebot/github-action/commit/c3a9bd4a2f28cf5dabbc8ea557dde67d66a761fc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.33.2\n([ef454f0](https://redirect.github.com/renovatebot/github-action/commit/ef454f0e5f0346e6d7cf6191543aa03db1ad3d88))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.34.0\n([ec74cb7](https://redirect.github.com/renovatebot/github-action/commit/ec74cb727df42880684a3c3b915f973370b0799a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.34.3\n([ba4c5a2](https://redirect.github.com/renovatebot/github-action/commit/ba4c5a2c4f0579b7bb2f63d217ec95cf8f768316))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.35.0\n([7313a0d](https://redirect.github.com/renovatebot/github-action/commit/7313a0d3cf6fc5b7df04ea9240821a02c0bdddf4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.35.1\n([4e11059](https://redirect.github.com/renovatebot/github-action/commit/4e11059f3ffca6ec12e28effd932f9a638c0c630))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.35.2\n([3ae4864](https://redirect.github.com/renovatebot/github-action/commit/3ae48643f916692fbf95adbb495301afab4412f5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.35.3\n([f0c13d2](https://redirect.github.com/renovatebot/github-action/commit/f0c13d2dc63ad0e02016ef9948b070b8214f4199))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.35.4\n([c16c31c](https://redirect.github.com/renovatebot/github-action/commit/c16c31cb5a03fc81fbf4fe77f0304214f9f8d953))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.36.0\n([8778c4a](https://redirect.github.com/renovatebot/github-action/commit/8778c4a6e5ff55c7c421f55d8a3dfc13d0c807f8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.37.1\n([aaaf809](https://redirect.github.com/renovatebot/github-action/commit/aaaf8093e575e119b7c4e223b5a9c113941c4602))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.38.0\n([67e8c5f](https://redirect.github.com/renovatebot/github-action/commit/67e8c5f75bab07891b33a1fecffe1c9b554753b2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.39.0\n([a7eb6cf](https://redirect.github.com/renovatebot/github-action/commit/a7eb6cffa4433cf23539a76b52dcc24edd416394))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.39.1\n([faf9cdc](https://redirect.github.com/renovatebot/github-action/commit/faf9cdcbb750b5d756e88dd9756d70fc55b0f9e3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.39.2\n([2e028a9](https://redirect.github.com/renovatebot/github-action/commit/2e028a9e15ec8ea4da150b61e2c828037a47dbc3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.39.3\n([7359be7](https://redirect.github.com/renovatebot/github-action/commit/7359be789a9345260939adba5aa797005338c5a6))\n\n</details>\n\n<details>\n<summary>la10736/rstest (rstest)</summary>\n\n###\n[`v0.27.0`](https://redirect.github.com/la10736/rstest/blob/HEAD/CHANGELOG.md#0270-202696)\n\n[Compare\nSource](https://redirect.github.com/la10736/rstest/compare/v0.26.1...v0.27.0)\n\n##### Changed\n\n- Bump msrv to 1.85.0 both for `rstest` and `rstest_reuse`\n- Disabled default features of `futures-util`\n\n##### Added\n\n- Doc comments before `#[values(...)]` entries can be used to override\nthe generated matrix\ntest names (both for the legacy `arg => [..]` syntax and the new\nattribute form).\nSee [#&#8203;321](https://redirect.github.com/la10736/rstest/pull/321)\nthanks to [@&#8203;orhun](https://redirect.github.com/orhun).\n\n##### Fixed\n\n- Use fully-qualified `core` import. See\n[#&#8203;336](https://redirect.github.com/la10736/rstest/pull/336).\n- Fix `mut` arguments failing to compile with `#[trace]`. See\n[#&#8203;345](https://redirect.github.com/la10736/rstest/pull/345)\nthanks to\n[@&#8203;super-cooper](https://redirect.github.com/super-cooper).\n- Fix compilation under bazel by upgrading proc-macro-crate to 3.4.0.\n\n</details>\n\n<details>\n<summary>dtolnay/thiserror (thiserror)</summary>\n\n###\n[`v2.0.21`](https://redirect.github.com/dtolnay/thiserror/releases/tag/2.0.21)\n\n[Compare\nSource](https://redirect.github.com/dtolnay/thiserror/compare/2.0.20...2.0.21)\n\n- Fix parsing of generic unit variants in display expressions\n([#&#8203;459](https://redirect.github.com/dtolnay/thiserror/issues/459))\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend Renovate\nCLI](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0NC41Mi4xIiwidXBkYXRlZEluVmVyIjoiNDQuMTUxLjMiLCJ0YXJnZXRCcmFuY2giOiJtYWluIiwibGFiZWxzIjpbXX0=-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-12T13:25:02+02:00",
          "tree_id": "195a82a17c5bb3f6efa8fc87ab97da34372328a8",
          "url": "https://github.com/slnc/ifchange/commit/d5631d5e3981447a0a021a32aa7d40d76b1a442a"
        },
        "date": 1791804466274,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3500629,
            "range": "± 14549",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 5482158,
            "range": "± 34158",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 28908192,
            "range": "± 710398",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 48269295,
            "range": "± 1007540",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "51ad62f9e4974b8ca9fc85d9d3116b049a815b34",
          "message": "chore(deps): update all non-security dependencies (#57)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change | Pending |\n|---|---|---|---|---|\n|\n[actions/create-github-app-token](https://redirect.github.com/actions/create-github-app-token)\n([changelog](https://redirect.github.com/actions/create-github-app-token/compare/bcd2ba49218906704ab6c1aa796996da409d3eb1..64ab729a6294000f5aa4a4bc0b73d1f32bc45510))\n| action | digest | `bcd2ba4` → `64ab729` | |\n|\n[dtolnay/rust-toolchain](https://redirect.github.com/dtolnay/rust-toolchain)\n([changelog](https://redirect.github.com/dtolnay/rust-toolchain/compare/4360b52568e2003a75bf9bc1d59f33a8e3fc893c..b725eda525362e7cf34af9a7243cac1e3f01a7ec))\n| action | digest | `4360b52` → `b725eda` | |\n| [python](https://redirect.github.com/actions/python-versions) |\nuses-with | minor | `3.14` → `3.15` | `3.15.1` |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | patch | `v46.3.7` → `v46.3.8` | `v46.3.9` |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>actions/python-versions (python)</summary>\n\n###\n[`v3.15.0`](https://redirect.github.com/actions/python-versions/releases/tag/3.15.0-38076878863):\n3.15.0\n\n[Compare\nSource](https://redirect.github.com/actions/python-versions/compare/3.14.9-39619022138...3.15.0-38076878863)\n\nPython 3.15.0\n\n</details>\n\n<details>\n<summary>renovatebot/github-action</summary>\n\n###\n[`v46.3.8`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.8)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.7...v46.3.8)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.3.7\n([a273844](https://redirect.github.com/renovatebot/github-action/commit/a27384414c23685d687faad8d13c5fa807f4a8a1))\n\n##### Miscellaneous Chores\n\n- **deps:** update actions/setup-node action to v7.1.0\n([6f17fe9](https://redirect.github.com/renovatebot/github-action/commit/6f17fe917ea9c59600a41b905247072b0cca76c5))\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.19.1\n([15f0ee7](https://redirect.github.com/renovatebot/github-action/commit/15f0ee74d2de8a373f7e2188b5408fa27d9bfda1))\n- **deps:** update dependency globals to v17.13.0\n([22f44b2](https://redirect.github.com/renovatebot/github-action/commit/22f44b27c8b75c798ef23b4b15bf85a44357b7dd))\n- **deps:** update dependency typescript-eslint to v8.71.0\n([4e1dc65](https://redirect.github.com/renovatebot/github-action/commit/4e1dc65714dd22fe285b822317be296dd22cd0d2))\n- **deps:** update pnpm to v10.34.6\n([c6c4e3c](https://redirect.github.com/renovatebot/github-action/commit/c6c4e3c08b9ed41a6df20b3844cb6ae20c23c96b))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([b35dbc9](https://redirect.github.com/renovatebot/github-action/commit/b35dbc91f485f6844a39f9a874a341c6a678272c))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.134.1\n([bb79b7a](https://redirect.github.com/renovatebot/github-action/commit/bb79b7a8c916440a921ba96fa81bbb98bd369a40))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.135.0\n([8e77cf4](https://redirect.github.com/renovatebot/github-action/commit/8e77cf46224fc50340c7721f3022d7af87a8ffaa))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.137.0\n([a44fc20](https://redirect.github.com/renovatebot/github-action/commit/a44fc209d662d5250cfdb8ab5139214a258bff61))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.138.0\n([b973134](https://redirect.github.com/renovatebot/github-action/commit/b9731341b8514f118f5e97673a601c7807d41098))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.139.0\n([430b063](https://redirect.github.com/renovatebot/github-action/commit/430b0633dd502b84a4cea72d462798a17b0dfdaa))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.140.0\n([8bc7704](https://redirect.github.com/renovatebot/github-action/commit/8bc77042671b7387d7bf98b0adebb17860d72dad))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.141.0\n([6181226](https://redirect.github.com/renovatebot/github-action/commit/6181226b77722201427781282a7e168cc7f819b7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.142.1\n([6b62f26](https://redirect.github.com/renovatebot/github-action/commit/6b62f260ebf89ffd6358a81b233bb77973cacde0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.143.0\n([cc52bde](https://redirect.github.com/renovatebot/github-action/commit/cc52bde2e8f8439c5aa18469f8448a0163a0e5e4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.144.1\n([1032cc2](https://redirect.github.com/renovatebot/github-action/commit/1032cc275d407b1bf4a3aec17088ff88e133c575))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.145.1\n([7cb03f9](https://redirect.github.com/renovatebot/github-action/commit/7cb03f93d646f08b89ee0b841145fb1603da43fa))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.145.3\n([e0ac9d9](https://redirect.github.com/renovatebot/github-action/commit/e0ac9d90bd7c8a1c9d855063eabe8352c503f602))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.147.0\n([750014e](https://redirect.github.com/renovatebot/github-action/commit/750014e4fc65baa512aceb8d31a63aa367c4a79a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.148.0\n([9b5e926](https://redirect.github.com/renovatebot/github-action/commit/9b5e926b301b29f889951c7f49b08c616413357c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.148.3\n([d05a9c8](https://redirect.github.com/renovatebot/github-action/commit/d05a9c845e1b9f8cf2769c35eabece68de4c9282))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.148.4\n([d205fa1](https://redirect.github.com/renovatebot/github-action/commit/d205fa11861b0364a6473820294ed5039a663e47))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.148.6\n([4c2ff13](https://redirect.github.com/renovatebot/github-action/commit/4c2ff13b7fa72ac787e032140e282e15ee4021a5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.149.0\n([d8854cb](https://redirect.github.com/renovatebot/github-action/commit/d8854cbfc3bc2425b4b68dc089199f7e28e715cf))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.149.1\n([85af5b5](https://redirect.github.com/renovatebot/github-action/commit/85af5b5089e6b8f0e9b5a142a879da5c9f8cf8b1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.149.2\n([fdc3ae9](https://redirect.github.com/renovatebot/github-action/commit/fdc3ae9e1eac21794ba0313e4ff306161c7ae2d7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.149.3\n([a2327c1](https://redirect.github.com/renovatebot/github-action/commit/a2327c167a51153836a65e7f5fd148d8865b3e60))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.150.1\n([5b963ba](https://redirect.github.com/renovatebot/github-action/commit/5b963bac82f6192104c6f55ba32467d440232bda))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.151.0\n([96a197e](https://redirect.github.com/renovatebot/github-action/commit/96a197e214f42a35c340cbce31aa3726a972ccfc))\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend Renovate\nCLI](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0NC4xNjcuNiIsInVwZGF0ZWRJblZlciI6IjQ0LjE3Ni4yIiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-10-22T20:47:45+02:00",
          "tree_id": "e1b94e4c6457833a4c5562fa163349929fa79295",
          "url": "https://github.com/slnc/ifchange/commit/51ad62f9e4974b8ca9fc85d9d3116b049a815b34"
        },
        "date": 1792694983837,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3701113,
            "range": "± 189678",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6390859,
            "range": "± 422000",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 39129049,
            "range": "± 2722346",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 51562765,
            "range": "± 2575833",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee3c35503d862f4aaf014767f5732eb3d59c2eae",
          "message": "ci: publish npm packages via trusted publishing (OIDC) (#61)\n\nSwitch npm publishing from the long-lived `NPM_TOKEN` to npm trusted\npublishing (OIDC). 2FA-bypass tokens lose direct publish rights around\nJanuary 2027\n([changelog](https://github.blog/changelog/2026-07-08-npm-install-time-security-and-gat-bypass2fa-deprecation/)).\n\n- Drop `NODE_AUTH_TOKEN` from both publish steps; `publish-npm` already\nhas `id-token: write` and Node 24 (npm ≥ 11.5.1).\n- Drop the \"retry without `--provenance`\" fallback for unknown packages:\ntrusted publishing requires the package to exist.\n\n**Before merging:** configure a trusted publisher (`slnc/ifchange`,\nworkflow `release-binaries.yml`, no environment) on all 6 packages:\n`@slnc/ifchange` and\n`@slnc/ifchange-{linux-x64,linux-arm64,darwin-x64,darwin-arm64,win32-x64}`.\n\n**After the first successful release:** delete the `NPM_TOKEN` repo\nsecret and revoke the token on npmjs.com.",
          "timestamp": "2026-11-21T18:30:09Z",
          "tree_id": "a084099ecf8a1e6024ac697e664a07e14f08bda9",
          "url": "https://github.com/slnc/ifchange/commit/ee3c35503d862f4aaf014767f5732eb3d59c2eae"
        },
        "date": 1795285932611,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4100082,
            "range": "± 50477",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6523219,
            "range": "± 78144",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 32860628,
            "range": "± 1758688",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 50645712,
            "range": "± 870768",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "6efa07b0699d21f84108204378d6b78a79324f30",
          "message": "ci: clear cached criterion baselines before benchmarks (#62)\n\nFixes the flaky \\`Performance\\` job (e.g. on #59).\n\n**Cause:** when \\`Swatinem/rust-cache\\` restores a cache,\n\\`target/criterion/<bench>/base/\\` comes back incomplete (no\n\\`sample.json\\`). Criterion then prints \\`Criterion.rs ERROR: Failed to\naccess file .../base/sample.json\\` on the same line as \\`test <name>\n...\\`. That breaks the \\`bench:\\` line format, so\n\\`github-action-benchmark\\` fails with \"No benchmark result was found\".\n\nEvery failing run had a cache hit and every passing run had \"No cache\nfound\". The Node bump in #59 is unrelated.\n\n**Fix:** \\`rm -rf target/criterion\\` before \\`cargo bench\\` in\n\\`ci.yml\\` and \\`post-merge.yml\\`. Regressions are still tracked against\nthe gh-pages data, so local baselines aren't needed.",
          "timestamp": "2026-11-21T19:43:09+01:00",
          "tree_id": "417b037365131e0559e9dbd0edc5e6c4fb86d2a4",
          "url": "https://github.com/slnc/ifchange/commit/6efa07b0699d21f84108204378d6b78a79324f30"
        },
        "date": 1795286677998,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3370127,
            "range": "± 10542",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 5219774,
            "range": "± 44428",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 26586197,
            "range": "± 571823",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 46360168,
            "range": "± 168338",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "06f9101db65671bdb8f63b5544fb4a0424e5067a",
          "message": "fix: allow initial IfChange adoption (#63)\n\n## Why\nIntroducing an IfChange guard while adding or changing its enclosed code\nincorrectly fails with `target file unchanged`. The linter applies the\nnew rule retroactively to its introduction diff.\n\n## What\n- Distinguish new guards from rewritten guards using the diff's\nreconstructed preimage and existing comment parser.\n- Start co-change enforcement on subsequent changes while preserving\nimmediate scan validation and existing guards.\n- Reuse the content trigger predicate to avoid preimage work for\nmetadata edits; index addition ranges once for bulk adoption.\n- Add staged Git regressions, conservative fallback coverage, and a\nbulk-adoption benchmark.\n\n## Verify / Risk\n- [x] 438 Rust tests; 51 Node tests; Clippy; formatting; diff checks.\n- [x] Release Criterion benchmarks against `origin/main` (`6efa07b`),\nsame machine, 100 samples each. No material regression: the small\nincreases are within Criterion's noise threshold.\n- Replacements mixing old and new guards retain enforcement\nconservatively.\n- Local tests use `TMPDIR=/dev/shm` because an existing `/tmp/.git`\ninterferes with repository-root tests.\n\n| Benchmark | origin/main | Branch |\n|---|---:|---:|\n| Lint 1,000 files | 3.08 ms | 2.97 ms |\n| Lint 5,000 files | 15.72 ms | 16.10 ms |\n| Lint 16k-line diff | 3.44 ms | 3.49 ms |\n| Scan 5,000 files | 31.53 ms | 32.15 ms |\n| Introduce 1,600 guards | 4.86 ms | 3.12 ms |",
          "timestamp": "2026-11-21T20:01:30+01:00",
          "tree_id": "f27e116b5b0812a54038a9a323f95f1d07c6c9c2",
          "url": "https://github.com/slnc/ifchange/commit/06f9101db65671bdb8f63b5544fb4a0424e5067a"
        },
        "date": 1795287806033,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3290941,
            "range": "± 14400",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 4438024,
            "range": "± 55015",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 23867338,
            "range": "± 685679",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 2986132,
            "range": "± 8666",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 27906769,
            "range": "± 494113",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "263f3e0a7dbf152f20c393228993c2c70508bbef",
          "message": "ci: isolate benchmarks and pin coverage floor (#65)\n\n## Why\nWhen two checkouts share `CARGO_TARGET_DIR`, Cargo can run one\ncheckout's cached benchmark executable in the other checkout. This makes\nthe benchmark comparison invalid. Codecov's automatic project coverage\ntarget also rejects stable coverage because it compares against an\noutdated baseline.\n\n## What\n- Give each checkout its own benchmark build directory under\n`CARGO_TARGET_DIR`. Repeated runs in the same checkout still reuse\ncompiled code.\n- Use the same benchmark runner for `just perf` and both CI workflows.\nClear old Criterion measurements without deleting compiled code.\n- Make CI fail when a benchmark fails, even when its output is piped\nthrough `tee`.\n- Set the minimum coverage for `codecov/project` to **97.50%**. Any\nresult below that fails the check. Patch coverage keeps its existing\ndefaults.\n\n## Coverage floor rationale\nThe [20 most recent completed CI runs with project coverage\nresults](https://github.com/slnc/ifchange/actions/workflows/ci.yml),\nfrom October 20 to November 21, recorded coverage between **97.51% and\n97.80%**, with an average of **97.69%**. None fell below 97.50%; the\nlatest result was 97.66%.\n\nA 97.50% minimum is just 0.01 percentage points below the lowest recent\nresult. It provides a strict coverage requirement for maintenance work\nwithout enforcing the outdated 98.10% baseline.\n\n## Validation\n- [x] Reproduced the wrong-executable bug with a minimal Rust benchmark\nand verified checkout isolation fixes it.\n- [x] All five benchmark smoke tests and 438 Rust tests pass.\n- [x] Clippy, formatting, and workflow lint checks pass.\n- [x] Codecov's official YAML validator accepts the configuration.",
          "timestamp": "2026-11-21T19:20:38Z",
          "tree_id": "3c623de4a84b6fbdc317a8b557ee049f2c84887e",
          "url": "https://github.com/slnc/ifchange/commit/263f3e0a7dbf152f20c393228993c2c70508bbef"
        },
        "date": 1795288980666,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4279286,
            "range": "± 35304",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 5929946,
            "range": "± 203613",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 31619714,
            "range": "± 833535",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 3855467,
            "range": "± 32722",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 34214275,
            "range": "± 1136594",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "b1dc52989952795c003c92b042c2dc070fc96005",
          "message": "chore(deps): update dependency node to v26 (#59)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change |\n|---|---|---|---|\n| [node](https://redirect.github.com/actions/node-versions) | uses-with\n| major | `24` → `26` |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>actions/node-versions (node)</summary>\n\n###\n[`v26.13.1`](https://redirect.github.com/actions/node-versions/releases/tag/26.13.1-43134154182):\n26.13.1\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.13.0-41378513395...26.13.1-43134154182)\n\nNode.js 26.13.1\n\n###\n[`v26.13.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.13.0-41378513395):\n26.13.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.12.1-39618969937...26.13.0-41378513395)\n\nNode.js 26.13.0\n\n###\n[`v26.12.1`](https://redirect.github.com/actions/node-versions/releases/tag/26.12.1-39618969937):\n26.12.1\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.12.0-38668157440...26.12.1-39618969937)\n\nNode.js 26.12.1\n\n###\n[`v26.12.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.12.0-38668157440):\n26.12.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.11.1-37718106145...26.12.0-38668157440)\n\nNode.js 26.12.0\n\n###\n[`v26.11.1`](https://redirect.github.com/actions/node-versions/releases/tag/26.11.1-37718106145):\n26.11.1\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.11.0-37718124002...26.11.1-37718106145)\n\nNode.js 26.11.1\n\n###\n[`v26.11.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.11.0-37718124002):\n26.11.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.10.0-35737674515...26.11.0-37718124002)\n\nNode.js 26.11.0\n\n###\n[`v26.10.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.10.0-35737674515):\n26.10.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.9.0-35174947414...26.10.0-35737674515)\n\nNode.js 26.10.0\n\n###\n[`v26.9.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.9.0-35174947414):\n26.9.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.8.2-34429851330...26.9.0-35174947414)\n\nNode.js 26.9.0\n\n###\n[`v26.8.2`](https://redirect.github.com/actions/node-versions/releases/tag/26.8.2-34429851330):\n26.8.2\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.8.1-33034053154...26.8.2-34429851330)\n\nNode.js 26.8.2\n\n###\n[`v26.8.1`](https://redirect.github.com/actions/node-versions/releases/tag/26.8.1-33034053154):\n26.8.1\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.8.0-33034064325...26.8.1-33034053154)\n\nNode.js 26.8.1\n\n###\n[`v26.8.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.8.0-33034064325):\n26.8.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.7.0-31064755789...26.8.0-33034064325)\n\nNode.js 26.8.0\n\n###\n[`v26.7.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.7.0-31064755789):\n26.7.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.6.0-30872438625...26.7.0-31064755789)\n\nNode.js 26.7.0\n\n###\n[`v26.6.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.6.0-30872438625):\n26.6.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.5.1-30508404249...26.6.0-30872438625)\n\nNode.js 26.6.0\n\n###\n[`v26.5.1`](https://redirect.github.com/actions/node-versions/releases/tag/26.5.1-30508404249):\n26.5.1\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.5.0-28944078721...26.5.1-30508404249)\n\nNode.js 26.5.1\n\n###\n[`v26.5.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.5.0-28944078721):\n26.5.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.4.0-28176665805...26.5.0-28944078721)\n\nNode.js 26.5.0\n\n###\n[`v26.4.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.4.0-28176665805):\n26.4.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.3.1-27765697053...26.4.0-28176665805)\n\nNode.js 26.4.0\n\n###\n[`v26.3.1`](https://redirect.github.com/actions/node-versions/releases/tag/26.3.1-27765697053):\n26.3.1\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.3.0-26776574275...26.3.1-27765697053)\n\nNode.js 26.3.1\n\n###\n[`v26.3.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.3.0-26776574275):\n26.3.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.2.0-26201774761...26.3.0-26776574275)\n\nNode.js 26.3.0\n\n###\n[`v26.2.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.2.0-26201774761):\n26.2.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.1.0-25496618813...26.2.0-26201774761)\n\nNode.js 26.2.0\n\n###\n[`v26.1.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.1.0-25496618813):\n26.1.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/26.0.0-25413736946...26.1.0-25496618813)\n\nNode.js 26.1.0\n\n###\n[`v26.0.0`](https://redirect.github.com/actions/node-versions/releases/tag/26.0.0-25413736946):\n26.0.0\n\n[Compare\nSource](https://redirect.github.com/actions/node-versions/compare/24.22.3-43134179821...26.0.0-25413736946)\n\nNode.js 26.0.0\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n🔕 **Ignore**: Close this PR and you won't be reminded about this update\nagain.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend Renovate\nCLI](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0NC4yMDAuMSIsInVwZGF0ZWRJblZlciI6IjQ0LjI0Mi4wIiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-21T20:26:28+01:00",
          "tree_id": "0b36c32f5f746dde0bdef8f71ef84289babf994b",
          "url": "https://github.com/slnc/ifchange/commit/b1dc52989952795c003c92b042c2dc070fc96005"
        },
        "date": 1795289332104,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4245326,
            "range": "± 100649",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7191668,
            "range": "± 801834",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37413392,
            "range": "± 391505",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 4199899,
            "range": "± 20139",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 52569243,
            "range": "± 215655",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2aa395bd77c2067e386e16f7f46da33b34833d6b",
          "message": "chore(main): release 0.3.3 (#64)\n\n:robot: I have created a release *beep* *boop*\n---\n\n\n## [0.3.3](https://github.com/slnc/ifchange/compare/v0.3.2...v0.3.3)\n(2026-11-21)\n\n\n### Bug Fixes\n\n* allow initial IfChange adoption\n([#63](https://github.com/slnc/ifchange/issues/63))\n([06f9101](https://github.com/slnc/ifchange/commit/06f9101db65671bdb8f63b5544fb4a0424e5067a))\n\n---\nThis PR was generated with [Release\nPlease](https://github.com/googleapis/release-please). See\n[documentation](https://github.com/googleapis/release-please#release-please).\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2026-11-21T20:31:45+01:00",
          "tree_id": "a3ab88fd5e3407c42d2a3f99a69f32fe6eabdf2f",
          "url": "https://github.com/slnc/ifchange/commit/2aa395bd77c2067e386e16f7f46da33b34833d6b"
        },
        "date": 1795289638167,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3402166,
            "range": "± 169525",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 5761105,
            "range": "± 76668",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 30358448,
            "range": "± 1004637",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 3566860,
            "range": "± 22132",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 47034594,
            "range": "± 752238",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "cfa57cc034b3d1b1cd0e7f3ba38fcdc6c2c7ebc0",
          "message": "ci: generate SLSA provenance and block publishing without it (#66)\n\n`provenance / final` has failed on every release since v0.3.0, so the\nRelease workflow always ends red and no `.intoto.jsonl` provenance has\never been attached to a GitHub release. Nothing depended on the job, so\nthe failure went unnoticed.\n\nThe SLSA generic generator only accepts being called by tag. Pinned to a\nSHA, its builder fetch exits with:\n\n```\nInvalid ref: f7dd8c54c2067bafc12ca7a55595d5ee9b75204a. Expected ref of the form refs/tags/vX.Y.Z\n```\n\n([v0.3.3\nrun](https://github.com/slnc/ifchange/actions/runs/44941642863)). This\nis the documented exception to SHA-pinning in slsa-github-generator.\n\n- Reference `generator_generic_slsa3.yml@v2.1.0` (latest release) by\ntag. A `# NOSONAR` comment suppresses SonarCloud rule S7637 (\"Use full\ncommit SHA\") on that line and says why.\n- `publish` now needs `provenance`. `update-action-tag`,\n`publish-crate`, `publish-npm` and `publish-pypi` all depend on\n`publish`, so a provenance failure stops the release before any artifact\nships without provenance. Cost: about 45s added to releases (provenance\ntook ~45s in the v0.3.3 run, in parallel with `publish`). Recovery after\na provenance outage is \"Re-run failed jobs\".\n- Drop a comment that restated the `node -e` script below it.\n\nRenovate (`config:recommended`, no `pinDigests`) will keep bumping the\ntag without re-pinning it to a SHA.\n\n**Verification:** only possible on the next tagged release: `provenance\n/ final` should pass, the release should include\n`multiple.intoto.jsonl`, and the publish jobs should start after it.",
          "timestamp": "2026-11-22T04:46:17+01:00",
          "tree_id": "90e1b74293beecadab11786470cccfdba312cd7f",
          "url": "https://github.com/slnc/ifchange/commit/cfa57cc034b3d1b1cd0e7f3ba38fcdc6c2c7ebc0"
        },
        "date": 1795319308519,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3376060,
            "range": "± 30586",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 5778531,
            "range": "± 69900",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 30272310,
            "range": "± 581723",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 3599047,
            "range": "± 24399",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 47413642,
            "range": "± 557028",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "154fb1984a7f790705e026bc0be36c5b2decf40e",
          "message": "chore(deps): update all non-security dependencies (#60)\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change | Pending |\n|---|---|---|---|---|\n|\n[SonarSource/sonarqube-scan-action](https://redirect.github.com/SonarSource/sonarqube-scan-action)\n([changelog](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/e805d875275f728fac1885b413934be6d7c63f65..59202af334b4ba7b5db01b701b8e79f8b3bef0f4))\n| action | digest | `e805d87` → `59202af` | |\n| [clap](https://redirect.github.com/clap-rs/clap) | dependencies |\npatch | `4.6.7` → `4.6.8` | `4.6.9` |\n|\n[dtolnay/rust-toolchain](https://redirect.github.com/dtolnay/rust-toolchain)\n([changelog](https://redirect.github.com/dtolnay/rust-toolchain/compare/b725eda525362e7cf34af9a7243cac1e3f01a7ec..39008827e6b4319a349e9a42dfc90579dd25f1ca))\n| action | digest | `b725eda` → `3900882` | |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | patch | `v46.3.12` → `v46.3.14` | |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>clap-rs/clap (clap)</summary>\n\n###\n[`v4.6.8`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#468---2026-11-16)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.6.7...v4.6.8)\n\n##### Performance\n\n- *(derive)* Reudce stack usage in `dev` profile\n\n</details>\n\n<details>\n<summary>renovatebot/github-action</summary>\n\n###\n[`v46.3.14`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.14)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.13...v46.3.14)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.3.13\n([9fffd5b](https://redirect.github.com/renovatebot/github-action/commit/9fffd5bd72fa007063627a1046f10d587535bbb7))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency oxfmt to v0.76.0\n([3c860c2](https://redirect.github.com/renovatebot/github-action/commit/3c860c2979df5ba3708f145a425b759b27640408))\n- **deps:** update dependency oxlint to v1.91.0\n([ed592cd](https://redirect.github.com/renovatebot/github-action/commit/ed592cdd50f9b1fe86f877035a71e02eaafa91c3))\n- **deps:** update dependency oxlint-tsgolint to v7.0.2006\n([acc72df](https://redirect.github.com/renovatebot/github-action/commit/acc72df346ae9699374010ce0dcc3c12b74ae23a))\n- **deps:** update dependency rimraf to v6.1.4\n([e906fde](https://redirect.github.com/renovatebot/github-action/commit/e906fde1a41a2bc3d9fb84ecdc84fecc2085c82a))\n- **deps:** update linters\n([50daa4a](https://redirect.github.com/renovatebot/github-action/commit/50daa4a9c76a32694622f5e1efe8fdc3ac6e2f46))\n- **deps:** update node.js to v24.22.3\n([613bfd1](https://redirect.github.com/renovatebot/github-action/commit/613bfd18137a267921a73879bb6f33d85616e475))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([3e2652b](https://redirect.github.com/renovatebot/github-action/commit/3e2652b61fc80d435bbafde177d0e8a7c5e8fd60))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.223.1\n([2000441](https://redirect.github.com/renovatebot/github-action/commit/200044145c2821dcf9c34a525c437f51ad779d94))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.224.1\n([72e1dd6](https://redirect.github.com/renovatebot/github-action/commit/72e1dd6ba958ca4ce72ec0014937aae00aefad2d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.224.2\n([a840a0d](https://redirect.github.com/renovatebot/github-action/commit/a840a0d79de895efabafb4ee64428d5d42fe0340))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.225.0\n([d37d3af](https://redirect.github.com/renovatebot/github-action/commit/d37d3af1bc29e030c73528c2aec7a92bf925aa24))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.225.1\n([25c33a8](https://redirect.github.com/renovatebot/github-action/commit/25c33a8302a5ad9779b38c14d8bd5f37b923d0e5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.225.2\n([4b8aefb](https://redirect.github.com/renovatebot/github-action/commit/4b8aefb79b136010c1826462e578762db9651d97))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.226.0\n([4fd3899](https://redirect.github.com/renovatebot/github-action/commit/4fd38991afad50e339d523bc028031ae7d928244))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.226.2\n([6cea274](https://redirect.github.com/renovatebot/github-action/commit/6cea27487f2f6291219d0502bc3e60c8c8fea549))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.226.3\n([b947ecd](https://redirect.github.com/renovatebot/github-action/commit/b947ecd7c016ae494447eb368f3593a6539eced4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.227.2\n([79c92b5](https://redirect.github.com/renovatebot/github-action/commit/79c92b5c76c61832b66ce97e5523ae5b4f74812a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.227.4\n([d99f6e5](https://redirect.github.com/renovatebot/github-action/commit/d99f6e533883a4b965f87cfa0c2d6a877142b06f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.234.1\n([30040d8](https://redirect.github.com/renovatebot/github-action/commit/30040d810c4a0546ce2b3423bd06939c5466f220))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.235.0\n([8dea930](https://redirect.github.com/renovatebot/github-action/commit/8dea9309e65aeeecc3a8c0e68c3f1ed36f35d729))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.235.1\n([97f060d](https://redirect.github.com/renovatebot/github-action/commit/97f060d55fd22ee9592f4144f8747d43b68cd789))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.235.2\n([b5498fa](https://redirect.github.com/renovatebot/github-action/commit/b5498fade9bcde30c2076ed410d8ad8bcfe54b9f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.235.4\n([4fbff66](https://redirect.github.com/renovatebot/github-action/commit/4fbff66c1ad96dcec1596a94dc26cec660d0a7e5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.236.2\n([9e4cad2](https://redirect.github.com/renovatebot/github-action/commit/9e4cad21de6d039b080dc3bd7c651788b7dd72a9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.236.4\n([4a48e19](https://redirect.github.com/renovatebot/github-action/commit/4a48e198e68ddb74f26e80cc00439c2b123ca4c1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.236.5\n([20ea328](https://redirect.github.com/renovatebot/github-action/commit/20ea328440be80c415cf968ff4531437c2fa1d39))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.237.2\n([abea7e6](https://redirect.github.com/renovatebot/github-action/commit/abea7e63c22df28bcdc9b665a10dfe27d422613f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.237.3\n([93ed634](https://redirect.github.com/renovatebot/github-action/commit/93ed6342953b6d36aa8eb57a8658a6d7e25fe0bb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.238.1\n([44877bb](https://redirect.github.com/renovatebot/github-action/commit/44877bb87751789bb52a62fd7adc464984d15887))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.238.2\n([5fa278c](https://redirect.github.com/renovatebot/github-action/commit/5fa278c6eb0fb845a91f72ac076f0a782eec77b4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.239.0\n([5cb49b7](https://redirect.github.com/renovatebot/github-action/commit/5cb49b7067e6ecb87c7a8f8cf24a59082996e0de))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.239.1\n([bf505ae](https://redirect.github.com/renovatebot/github-action/commit/bf505ae10f3d6c7d8c15124f9105ba6557690880))\n\n###\n[`v46.3.13`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.13)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.12...v46.3.13)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.3.12\n([7ab6563](https://redirect.github.com/renovatebot/github-action/commit/7ab65632bca818f105fa02ac939eb7e275bb8535))\n\n##### Miscellaneous Chores\n\n- **deps:** update linters\n([8321fc4](https://redirect.github.com/renovatebot/github-action/commit/8321fc49745415fd2f2419f77202a33ed888876a))\n- **deps:** update pnpm/action-setup action to v6.1.1\n([9c823d4](https://redirect.github.com/renovatebot/github-action/commit/9c823d4f8f3497b93cae35905287c22abba2e721))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([bfe7be5](https://redirect.github.com/renovatebot/github-action/commit/bfe7be5d10e6621022ba38b23146d074d666702a))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.202.1\n([f963acc](https://redirect.github.com/renovatebot/github-action/commit/f963acc930e42067fa8a75015ca00dc4f4760895))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.206.0\n([9cde532](https://redirect.github.com/renovatebot/github-action/commit/9cde53260a08b2f0eadbbf8c8a0736e784121656))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.206.2\n([c1c0e2c](https://redirect.github.com/renovatebot/github-action/commit/c1c0e2cc332be60c63c5dcb51e32d18bfe79630c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.206.3\n([0a71cd8](https://redirect.github.com/renovatebot/github-action/commit/0a71cd809cda1111c6f42fd9addc481016c65974))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.209.0\n([786206d](https://redirect.github.com/renovatebot/github-action/commit/786206d717b9a0f50a8e384706367cbc5591e4d3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.210.0\n([5a12aa4](https://redirect.github.com/renovatebot/github-action/commit/5a12aa43c64b4a8c7a877a50e8671eabdcc81005))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.210.1\n([16c9a61](https://redirect.github.com/renovatebot/github-action/commit/16c9a6156a7c307f097b120ae5336659a6897c9d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.211.0\n([f6aae7d](https://redirect.github.com/renovatebot/github-action/commit/f6aae7dcc68675967d5005e2bdee3c237294b551))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.212.0\n([#&#8203;1092](https://redirect.github.com/renovatebot/github-action/issues/1092))\n([1ecb73d](https://redirect.github.com/renovatebot/github-action/commit/1ecb73d24c1eb4a3c27db38e8fc57d1d8c92592a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.215.0\n([007c2b9](https://redirect.github.com/renovatebot/github-action/commit/007c2b91899c6575d76dc2750bc251cef7853fdc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.216.0\n([9a20b05](https://redirect.github.com/renovatebot/github-action/commit/9a20b05535dfe59a931c69765d33a593a170bcce))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.216.2\n([4b3b604](https://redirect.github.com/renovatebot/github-action/commit/4b3b604c9c69846f2bb4cd04c306841533908818))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.216.4\n([4d8124e](https://redirect.github.com/renovatebot/github-action/commit/4d8124eee7ccf0872481cde1903739d4271e4cb4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.216.5\n([b186e28](https://redirect.github.com/renovatebot/github-action/commit/b186e2889820464b160d303fba1138121c5e5174))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.218.0\n([ad9bd0f](https://redirect.github.com/renovatebot/github-action/commit/ad9bd0fc301fd80139da0dea6d2cbc474d7ff882))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.219.0\n([0d5f4ab](https://redirect.github.com/renovatebot/github-action/commit/0d5f4ab8c471cf83664ec447b8001ec6b7699e81))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.220.0\n([6330119](https://redirect.github.com/renovatebot/github-action/commit/6330119c181bf8614192087f891212f45a1f2c0a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.221.0\n([ed2d151](https://redirect.github.com/renovatebot/github-action/commit/ed2d1519c4e0f496b20e8cfd2e095c2b814cd29b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.221.1\n([e6bab23](https://redirect.github.com/renovatebot/github-action/commit/e6bab23e3aadcd0c5a1f314cdcce16038f208555))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.221.2\n([e374a73](https://redirect.github.com/renovatebot/github-action/commit/e374a73c4f3e091989f3a58b202cb11b323ba9c1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.221.4\n([e618523](https://redirect.github.com/renovatebot/github-action/commit/e6185238c2f4beef5b1defa0ea8b87db00e2463b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.221.5\n([8a6d1f2](https://redirect.github.com/renovatebot/github-action/commit/8a6d1f2468d3fc95b6de8eaa40e9c3467f27445e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.221.6\n([ab95886](https://redirect.github.com/renovatebot/github-action/commit/ab95886ce22b79018e742e0819358a7bd55b2c36))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.222.0\n([b724e0d](https://redirect.github.com/renovatebot/github-action/commit/b724e0d016970613e31eb3dea8efe83275b11f99))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.222.1\n([3c5d757](https://redirect.github.com/renovatebot/github-action/commit/3c5d757c5977c182e8683ef3640aba1fde50c6da))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.222.2\n([2a5f391](https://redirect.github.com/renovatebot/github-action/commit/2a5f39177face4205ba89f7f6df8a4d70f6be611))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.222.3\n([2b03272](https://redirect.github.com/renovatebot/github-action/commit/2b0327297bde6a5755f2675cb8c2bc3331d8f92c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.222.4\n([60d94c5](https://redirect.github.com/renovatebot/github-action/commit/60d94c5c6c2391e44a57bdeaf71bd901683f5f63))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.222.5\n([e6a7bcc](https://redirect.github.com/renovatebot/github-action/commit/e6a7bcc3f9aec8d7e60f9a7808563646aa1bdbb3))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.32.0\n([#&#8203;1091](https://redirect.github.com/renovatebot/github-action/issues/1091))\n([eeb0e0f](https://redirect.github.com/renovatebot/github-action/commit/eeb0e0f5201565b95b9f6709dfa0b19afe61e846))\n- **deps:** update zizmorcore/zizmor-action action to v0.8.1\n([1725a9b](https://redirect.github.com/renovatebot/github-action/commit/1725a9b837e1936fa625d120843503366d38478c))\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR becomes conflicted, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend Renovate\nCLI](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0NC4yNDIuMCIsInVwZGF0ZWRJblZlciI6IjQ0LjI1Ny42IiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>\nCo-authored-by: slnc <69429+slnc@users.noreply.github.com>",
          "timestamp": "2026-11-22T04:57:59+01:00",
          "tree_id": "fe5d8c574e9e11900ac24e2b8fe278c5b182964e",
          "url": "https://github.com/slnc/ifchange/commit/154fb1984a7f790705e026bc0be36c5b2decf40e"
        },
        "date": 1795320019041,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4265819,
            "range": "± 21209",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7295692,
            "range": "± 939339",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 38353217,
            "range": "± 866904",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 4212637,
            "range": "± 60446",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 53869519,
            "range": "± 616468",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "bd5991043a21bb62511cd07aa9731716c9a98170",
          "message": "chore(deps): update all non-security dependencies (#67)\n\n> [!NOTE]\n> **Added on top of Renovate's changes, to get CI green**\n> - Windows tests failed because the runners no longer ship `unzip`. All\nfive `taiki-e/install-action` pins now use v2.91.9, which doesn't need\nit. They carry a version, so Renovate can update them from now on.\n> - `serde_json` 1.0.157 fixes RUSTSEC-2026-0649, 0650 and 0659, which\nfail the required security audit.\n> - The `renovatebot/github-action` bump to v46.3.15 is dropped: #68\ntakes it to v48.0.4.\n>\n> #67 and #68 both carry these two fixes and merge cleanly in either\norder. Update the second one with main after merging the first. Renovate\nno longer updates a PR that has other commits.\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change | Pending |\n|---|---|---|---|---|\n|\n[actions/create-github-app-token](https://redirect.github.com/actions/create-github-app-token)\n([changelog](https://redirect.github.com/actions/create-github-app-token/compare/64ab729a6294000f5aa4a4bc0b73d1f32bc45510..acaece7d8da19e4b5d04e168913c70a76932682e))\n| action | digest | `64ab729` → `acaece7` | |\n| [actions/setup-node](https://redirect.github.com/actions/setup-node)\n([changelog](https://redirect.github.com/actions/setup-node/compare/949feb2413d6458794dcd2491c4babbbce0c15c1..8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce))\n| action | digest | `949feb2` → `8fccf15` | |\n| [clap](https://redirect.github.com/clap-rs/clap) | dependencies |\npatch | `4.6.8` → `4.6.10` | |\n|\n[codecov/codecov-action](https://redirect.github.com/codecov/codecov-action)\n([changelog](https://redirect.github.com/codecov/codecov-action/compare/303a32d7a59b442fa8d48b6a1cc6825c09c847a5..84b928902c8a96b3233d9019a0c1384c2a593d32))\n| action | digest | `303a32d` → `84b9289` | |\n|\n[dtolnay/rust-toolchain](https://redirect.github.com/dtolnay/rust-toolchain)\n([changelog](https://redirect.github.com/dtolnay/rust-toolchain/compare/39008827e6b4319a349e9a42dfc90579dd25f1ca..e3de266d830a87de7ef0d2a8fd0427848d6e58f1))\n| action | digest | `3900882` → `e3de266` | |\n| [globset](https://redirect.github.com/BurntSushi/ripgrep)\n([source](https://redirect.github.com/BurntSushi/ripgrep/tree/HEAD/crates/globset))\n| dependencies | patch | `0.4.21` → `0.4.22` | |\n|\n[googleapis/release-please-action](https://redirect.github.com/googleapis/release-please-action)\n([changelog](https://redirect.github.com/googleapis/release-please-action/compare/45996ed1f6d02564a971a2fa1b5860e934307cf7..27f1e904f8f8f51ba798e71484ab92895a74d0dc))\n| action | digest | `45996ed` → `27f1e90` | |\n| [ignore](https://redirect.github.com/BurntSushi/ripgrep)\n([source](https://redirect.github.com/BurntSushi/ripgrep/tree/HEAD/crates/ignore))\n| dependencies | patch | `0.4.34` → `0.4.35` | |\n| [regex](https://redirect.github.com/rust-lang/regex) | dependencies |\npatch | `1.13.1` → `1.13.2` | |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | patch | `v46.3.14` → `v46.3.15` | |\n| [rstest](https://redirect.github.com/la10736/rstest) |\ndev-dependencies | minor | `0.28` → `0.29` | |\n|\n[sigstore/cosign-installer](https://redirect.github.com/sigstore/cosign-installer)\n| action | patch | `v4.1.3` → `v4.1.4` | |\n|\n[softprops/action-gh-release](https://redirect.github.com/softprops/action-gh-release)\n([changelog](https://redirect.github.com/softprops/action-gh-release/compare/8a0cd651e5b2365bd640854a3fa5dfc70e4875f3..4b16ca36ffa01f3b44351ceb81325d21f48602d5))\n| action | digest | `8a0cd65` → `4b16ca3` | |\n| [thiserror](https://redirect.github.com/dtolnay/thiserror) |\ndependencies | patch | `2.0.21` → `2.0.24` | `2.0.27` (+2) |\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>clap-rs/clap (clap)</summary>\n\n###\n[`v4.6.10`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#4610---2026-11-24)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.6.9...v4.6.10)\n\n##### Performance\n\n- Reduce per-argument parse overhead\n\n###\n[`v4.6.9`](https://redirect.github.com/clap-rs/clap/blob/HEAD/CHANGELOG.md#469---2026-11-20)\n\n[Compare\nSource](https://redirect.github.com/clap-rs/clap/compare/v4.6.8...v4.6.9)\n\n##### Fixes\n\n- *(derive)* Avoid `unused_result`\n\n</details>\n\n<details>\n<summary>rust-lang/regex (regex)</summary>\n\n###\n[`v1.13.2`](https://redirect.github.com/rust-lang/regex/blob/HEAD/CHANGELOG.md#1132-2026-11-17)\n\n[Compare\nSource](https://redirect.github.com/rust-lang/regex/compare/1.13.1...1.13.2)\n\n\\===================\nBug fixes:\n\n-\n[#&#8203;1333](https://redirect.github.com/rust-lang/regex/issues/1333):\n  Fix a glob syntax error in `package.include`.\n-\n[#&#8203;1388](https://redirect.github.com/rust-lang/regex/issues/1388),\n[#&#8203;1344](https://redirect.github.com/rust-lang/regex/issues/1344):\n  Panic in `BoundedBacktracker` when haystack length exceeds capacity.\n-\n[#&#8203;1389](https://redirect.github.com/rust-lang/regex/issues/1389):\n  Revert default pool capacity change.\n-\n[#&#8203;1394](https://redirect.github.com/rust-lang/regex/issues/1394),\n[#&#8203;1392](https://redirect.github.com/rust-lang/regex/issues/1392):\n  Allow Parser to be reused in `regex-syntax`.\n-\n[#&#8203;1395](https://redirect.github.com/rust-lang/regex/issues/1395),\n[#&#8203;1393](https://redirect.github.com/rust-lang/regex/issues/1393):\n  Make Position's Ord match Eq in `regex-syntax`.\n-\n[#&#8203;1400](https://redirect.github.com/rust-lang/regex/issues/1400):\nFix incorrect match offsets for alternations whose branches start with\nthe\n  same repetition.\n-\n[#&#8203;1415](https://redirect.github.com/rust-lang/regex/issues/1415):\n  Avoid PikeVM panic with excess capture slots.\n-\n[#&#8203;1417](https://redirect.github.com/rust-lang/regex/issues/1417):\n  The `Pattern` trait now requires `unsafe`.\n-\n[#&#8203;1419](https://redirect.github.com/rust-lang/regex/issues/1419):\n  Read the high half of a serialized `ByteSet` from the right offset.\n-\n[a1e367b](https://redirect.github.com/rust-lang/regex/commit/a1e367bbb6a51aaad2d0b23a74608c09a3a50b87):\n  Fix a bug when `WhichCaptures::None` is used.\n-\n[#&#8203;1406](https://redirect.github.com/rust-lang/regex/issues/1406):\n  Fix off-by-one error.\n\nEnhancements:\n\n-\n[80b9d14](https://redirect.github.com/rust-lang/regex/commit/80b9d14e4be9f0b703a742d11c064abce05f210b):\n  Add is_match_with to `regex-automata::meta::Regex`.\n\nPerformance:\n\n-\n[#&#8203;1352](https://redirect.github.com/rust-lang/regex/issues/1352):\n  Do codepoint range canonicalization in-place.\n\nDocumentation:\n\n-\n[#&#8203;1380](https://redirect.github.com/rust-lang/regex/issues/1380):\n  Document overflow for `Span::offset`.\n\n</details>\n\n<details>\n<summary>renovatebot/github-action</summary>\n\n###\n[`v46.3.15`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.15)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.14...v46.3.15)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.3.14\n([e093ba8](https://redirect.github.com/renovatebot/github-action/commit/e093ba8341bff6029af8edd39329d4fb448ffc58))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency\n[@&#8203;semantic-release/github](https://redirect.github.com/semantic-release/github)\nto v12.0.11\n([ce2481e](https://redirect.github.com/renovatebot/github-action/commit/ce2481e6e275be3d26170f8edfe912d5b9cdbfe6))\n- **deps:** update dependency\n[@&#8203;tsconfig/node24](https://redirect.github.com/tsconfig/node24)\nto v24.0.6\n([dbc0a99](https://redirect.github.com/renovatebot/github-action/commit/dbc0a995547a70c5a3917186a792960a14bc53c9))\n- **deps:** update dependency\n[@&#8203;tsconfig/strictest](https://redirect.github.com/tsconfig/strictest)\nto v2.0.9\n([4162f2f](https://redirect.github.com/renovatebot/github-action/commit/4162f2fe0a4fa0f168cd6d0094f0c64e6799ce7e))\n- **deps:** update dependency lint-staged to v17.6.1\n([#&#8203;1094](https://redirect.github.com/renovatebot/github-action/issues/1094))\n([4f1c97c](https://redirect.github.com/renovatebot/github-action/commit/4f1c97c25010aa9b9eb489f4f0505a5004fddabf))\n- **deps:** update dependency oxlint-tsgolint to v7.0.2007\n([647843c](https://redirect.github.com/renovatebot/github-action/commit/647843c4661072818ab15bc7a78ec5c93775b0d1))\n- **deps:** update linters\n([dfa00fb](https://redirect.github.com/renovatebot/github-action/commit/dfa00fb5739243d1fd5becfce69655df0c03d236))\n- **deps:** update linters\n([#&#8203;1100](https://redirect.github.com/renovatebot/github-action/issues/1100))\n([32c9162](https://redirect.github.com/renovatebot/github-action/commit/32c916206bae981247c14b7a025c9a5f8831dd96))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([#&#8203;1097](https://redirect.github.com/renovatebot/github-action/issues/1097))\n([e942993](https://redirect.github.com/renovatebot/github-action/commit/e942993c7ee3e59bb0bfbe45ee0a20246942f5cb))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.240.0\n([827740e](https://redirect.github.com/renovatebot/github-action/commit/827740e9a7e99d3e766df6cb84f4bd0f632c87b0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.241.0\n([68349b4](https://redirect.github.com/renovatebot/github-action/commit/68349b4c03103e5be2301d43d2674faa680ee25a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.242.0\n([91d69b4](https://redirect.github.com/renovatebot/github-action/commit/91d69b44702acc42766b6a388fafe2de80839f3e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.247.1\n([971de3b](https://redirect.github.com/renovatebot/github-action/commit/971de3b854283080d86bb298fd4b32a43a617590))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.247.2\n([3ab1f67](https://redirect.github.com/renovatebot/github-action/commit/3ab1f675d089fbc9c05708268b9b1f866483f990))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.249.3\n([3503a03](https://redirect.github.com/renovatebot/github-action/commit/3503a0383aea6754c762817ef5a726fd49113f17))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.251.0\n([ba62b4b](https://redirect.github.com/renovatebot/github-action/commit/ba62b4b2d38ac32f1d905a246d9c147ccf552c1a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.0\n([7dc10fb](https://redirect.github.com/renovatebot/github-action/commit/7dc10fb8b0e4cfd81ef088cb449102ef82ce2647))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.2\n([bca4fc9](https://redirect.github.com/renovatebot/github-action/commit/bca4fc96485148b4015fe4b050dd53681b6e78e9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.5\n([fec73bb](https://redirect.github.com/renovatebot/github-action/commit/fec73bbade5f722b7ab1cf1f88d1f928a67f878a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.6\n([30b4a4a](https://redirect.github.com/renovatebot/github-action/commit/30b4a4a205c6b91717ed9323cac18aa345b8e1d2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.7\n([663ba91](https://redirect.github.com/renovatebot/github-action/commit/663ba913f2e30ff5d30f58bcde1894c5147e6b9e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.8\n([fab0256](https://redirect.github.com/renovatebot/github-action/commit/fab02561dc861c1727001e128dc84983bbb34d02))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.253.0\n([43181a8](https://redirect.github.com/renovatebot/github-action/commit/43181a83ed903257ec0d4353ae1bcdec78206223))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.253.3\n([7cfafcc](https://redirect.github.com/renovatebot/github-action/commit/7cfafcc02f48855b5ea434e4986a14bd7f9f616d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.253.4\n([ed21f40](https://redirect.github.com/renovatebot/github-action/commit/ed21f4018a23ddef0df7121674781a9367fe1ab5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.254.1\n([6b4dd88](https://redirect.github.com/renovatebot/github-action/commit/6b4dd88bac3963b18262bb13996d2008e9a76a74))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.255.1\n([eb47319](https://redirect.github.com/renovatebot/github-action/commit/eb473199db40974c177b2b55b49c94c0dab9240f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.255.2\n([330a803](https://redirect.github.com/renovatebot/github-action/commit/330a803aab0b9f1d167f7aaf72235378ef83dd18))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.256.0\n([0af6144](https://redirect.github.com/renovatebot/github-action/commit/0af61445cb5b2c23cc7469bad51639cf001b4e88))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.256.1\n([494715d](https://redirect.github.com/renovatebot/github-action/commit/494715d4089f14ff41eeeb576a7ecb29cdab63e1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.0\n([5f2f44f](https://redirect.github.com/renovatebot/github-action/commit/5f2f44f83f67cfd815afd3feb3dd19b224136467))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.5\n([6fd1c26](https://redirect.github.com/renovatebot/github-action/commit/6fd1c263e6a34c802ef9d4bccdc229d52068e3e3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.6\n([d538101](https://redirect.github.com/renovatebot/github-action/commit/d5381019ea42b8593cdfc831f024d8b60d9ee981))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.7\n([29cc943](https://redirect.github.com/renovatebot/github-action/commit/29cc9431137d2003e5c0dc79ef9dcb4092ad2871))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.8\n([1e4d583](https://redirect.github.com/renovatebot/github-action/commit/1e4d583a0da3dab2a096133cbeb160778420c67e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.9\n([7b58da1](https://redirect.github.com/renovatebot/github-action/commit/7b58da1026374096e153dc436bb6134362446dde))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.258.0\n([#&#8203;1098](https://redirect.github.com/renovatebot/github-action/issues/1098))\n([746c424](https://redirect.github.com/renovatebot/github-action/commit/746c4244eb7ac30e56413c4a5f637588f7dc78ff))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.258.1\n([#&#8203;1099](https://redirect.github.com/renovatebot/github-action/issues/1099))\n([ff17108](https://redirect.github.com/renovatebot/github-action/commit/ff17108d3adecad442df480a04d0b8a5cce8ae07))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.258.2\n([#&#8203;1101](https://redirect.github.com/renovatebot/github-action/issues/1101))\n([7bdc8ca](https://redirect.github.com/renovatebot/github-action/commit/7bdc8ca3974ba3da57c4ba5f59554d6e7d902984))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.258.3\n([#&#8203;1102](https://redirect.github.com/renovatebot/github-action/issues/1102))\n([7128f95](https://redirect.github.com/renovatebot/github-action/commit/7128f954cf16572285d790c4cb5a69693a951b75))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.259.0\n([#&#8203;1103](https://redirect.github.com/renovatebot/github-action/issues/1103))\n([6025640](https://redirect.github.com/renovatebot/github-action/commit/602564070bd5b95305d9e4798269e742168d2348))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.33.0\n([#&#8203;1093](https://redirect.github.com/renovatebot/github-action/issues/1093))\n([dca1a56](https://redirect.github.com/renovatebot/github-action/commit/dca1a56a264ef380623f0c4dd6ddb04c7bddb380))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.33.1\n([#&#8203;1096](https://redirect.github.com/renovatebot/github-action/issues/1096))\n([89f3fe2](https://redirect.github.com/renovatebot/github-action/commit/89f3fe2cb063b4c3cabe334cfedf6c6fca94ccef))\n- **deps:** update zizmorcore/zizmor-action action to v0.9.0\n([#&#8203;1095](https://redirect.github.com/renovatebot/github-action/issues/1095))\n([5a27211](https://redirect.github.com/renovatebot/github-action/commit/5a2721193ba0a6c0df2b0ba2933989cb24dd3308))\n- **deps:** update zizmorcore/zizmor-action action to v0.9.2\n([74f0a7c](https://redirect.github.com/renovatebot/github-action/commit/74f0a7c3a7fb7280a4303a2005e9a25883dc764d))\n\n</details>\n\n<details>\n<summary>la10736/rstest (rstest)</summary>\n\n###\n[`v0.29.1`](https://redirect.github.com/la10736/rstest/blob/HEAD/CHANGELOG.md#0291-20261129)\n\n[Compare\nSource](https://redirect.github.com/la10736/rstest/compare/v0.29.0...v0.29.1)\n\n##### Changed\n\n- Raise the `proc-macro2` minimum version to 1.0.91, required by `syn`\n3: the workspace now\n  builds with `-Z direct-minimal-versions`.\nSee [#&#8203;368](https://redirect.github.com/la10736/rstest/pull/368),\nthanks to [@&#8203;xtqqczze](https://redirect.github.com/xtqqczze).\n- Fix Clippy warnings across the workspace, mostly in test code.\nSee [#&#8203;366](https://redirect.github.com/la10736/rstest/pull/366),\nthanks to\n[@&#8203;Phoenix500526](https://redirect.github.com/Phoenix500526).\n\n##### Fixed\n\n- Fix `clippy::used_underscore_binding` reported on `_`-prefixed\narguments of `#[rstest]`\ntests (also with `#[trace]`). See\n[#&#8203;362](https://redirect.github.com/la10736/rstest/issues/362) and\n[#&#8203;363](https://redirect.github.com/la10736/rstest/pull/363),\nthanks to\n[@&#8203;Phoenix500526](https://redirect.github.com/Phoenix500526).\n- Fix the `unused_imports` warning in `rstest` built without the\n`async-timeout` feature.\nSee [#&#8203;364](https://redirect.github.com/la10736/rstest/issues/364)\nand\n[#&#8203;370](https://redirect.github.com/la10736/rstest/pull/370),\nthanks to [@&#8203;xtqqczze](https://redirect.github.com/xtqqczze).\n\n###\n[`v0.29.0`](https://redirect.github.com/la10736/rstest/blob/HEAD/CHANGELOG.md#0290-20261122)\n\n[Compare\nSource](https://redirect.github.com/la10736/rstest/compare/v0.28.0...v0.29.0)\n\n##### Changed\n\n- Upgrade `syn` to 3.0 in `rstest_macros` and `rstest_reuse`.\nExpressions like `a <-b` are now\nrejected, as rustc does: write `a < -b`. The error for `#[timeout(a ->\nb)]` is now\n  `unexpected token` instead of `expected an expression`.\nSee [#&#8203;350](https://redirect.github.com/la10736/rstest/pull/350),\nthanks to\n[@&#8203;wojciech-graj](https://redirect.github.com/wojciech-graj).\n\n##### Added\n\n- `rstest_reuse` 0.7.2: link a destructured argument of the applied test\nto its template\n  argument with `#[from(...)]`, so it gets the template attributes.\nSee [#&#8203;273](https://redirect.github.com/la10736/rstest/issues/273)\nand\n[#&#8203;348](https://redirect.github.com/la10736/rstest/pull/348),\nthanks to [@&#8203;ChrisJr404](https://redirect.github.com/ChrisJr404).\n\n##### Fixed\n\n- Fix `#[with(...)]` ignored on `mut` arguments with `#[future]`: the\nfixture was resolved\n  with its default arguments.\n\n</details>\n\n<details>\n<summary>sigstore/cosign-installer</summary>\n\n###\n[`v4.1.4`](https://redirect.github.com/sigstore/cosign-installer/releases/tag/v4.1.4)\n\n[Compare\nSource](https://redirect.github.com/sigstore/cosign-installer/compare/v4.1.3...v4.1.4)\n\n#### What's Changed\n\n- Bump actions/setup-go from 7.0.0 to 7.1.0 by\n[@&#8203;dependabot](https://redirect.github.com/dependabot)\\[bot] in\n[#&#8203;258](https://redirect.github.com/sigstore/cosign-installer/pull/258)\n- Bump Cosign to v3.1.5 by\n[@&#8203;cpanato](https://redirect.github.com/cpanato) in\n[#&#8203;259](https://redirect.github.com/sigstore/cosign-installer/pull/259)\n\n**Full Changelog**:\n<https://github.com/sigstore/cosign-installer/compare/v4.1.3...v4.1.4>\n\n</details>\n\n<details>\n<summary>dtolnay/thiserror (thiserror)</summary>\n\n###\n[`v2.0.24`](https://redirect.github.com/dtolnay/thiserror/releases/tag/2.0.24)\n\n[Compare\nSource](https://redirect.github.com/dtolnay/thiserror/compare/2.0.23...2.0.24)\n\n- Accept whitespace in format specification\n([#&#8203;468](https://redirect.github.com/dtolnay/thiserror/issues/468))\n\n###\n[`v2.0.23`](https://redirect.github.com/dtolnay/thiserror/releases/tag/2.0.23)\n\n[Compare\nSource](https://redirect.github.com/dtolnay/thiserror/compare/2.0.22...2.0.23)\n\n- Support field shorthand after colon in format args\n([#&#8203;467](https://redirect.github.com/dtolnay/thiserror/issues/467),\nthanks [@&#8203;waw666waw666](https://redirect.github.com/waw666waw666))\n\n###\n[`v2.0.22`](https://redirect.github.com/dtolnay/thiserror/releases/tag/2.0.22)\n\n[Compare\nSource](https://redirect.github.com/dtolnay/thiserror/compare/2.0.21...2.0.22)\n\n- Do not infer a bound from an invalid format argument\n([#&#8203;466](https://redirect.github.com/dtolnay/thiserror/issues/466),\nthanks [@&#8203;xhon-pelushi](https://redirect.github.com/xhon-pelushi))\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend Renovate\nCLI](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0NC4yNTguMCIsInVwZGF0ZWRJblZlciI6IjQ0LjI2NC4xIiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\n---------\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>\nCo-authored-by: slnc <juan@juanalonso.com>",
          "timestamp": "2026-12-30T08:47:55+01:00",
          "tree_id": "93d80204c3043e3d1ffd1a358e1ade862fd8d787",
          "url": "https://github.com/slnc/ifchange/commit/bd5991043a21bb62511cd07aa9731716c9a98170"
        },
        "date": 1798617013748,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3249067,
            "range": "± 48565",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 4536506,
            "range": "± 104563",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 21522186,
            "range": "± 122257",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 2922411,
            "range": "± 10547",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 24897567,
            "range": "± 87126",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "81173858aa7bd6263faf6c8054564cdc2b4fc121",
          "message": "chore(deps): update all non-security dependencies (major) (#68)\n\n> [!NOTE]\n> **Added on top of Renovate's changes, to get CI green**\n> - Windows tests failed because the runners no longer ship `unzip`. All\nfive `taiki-e/install-action` pins now use v2.91.9, which doesn't need\nit. They carry a version, so Renovate can update them from now on.\n> - `serde_json` 1.0.157 fixes RUSTSEC-2026-0649, 0650 and 0659, which\nfail the required security audit.\n> - Checked the breaking changes: SonarQube scan v9 only changes how it\nunzips on Windows, and it runs on Linux here. The Renovate action v48\nmoves to Renovate 45 and changes the user agent.\n>\n> #67 and #68 both carry these two fixes and merge cleanly in either\norder. Update the second one with main after merging the first. Renovate\nno longer updates a PR that has other commits.\n\nThis PR contains the following updates:\n\n| Package | Type | Update | Change |\n|---|---|---|---|\n|\n[SonarSource/sonarqube-scan-action](https://redirect.github.com/SonarSource/sonarqube-scan-action)\n| action | major | `v8` → `v9` |\n|\n[renovatebot/github-action](https://redirect.github.com/renovatebot/github-action)\n| action | major | `v46.3.14` → `v48.0.4` |\n\n# Warnings (1)\n\nPlease correct - or verify that you can safely ignore - these warnings\nbefore you merge this PR.\n\n- `SonarSource/sonarqube-scan-action`: Could not determine new digest\nfor update (github-tags package SonarSource/sonarqube-scan-action)\n\n---\n\n---\n\n> [!WARNING]\n> Some dependencies could not be looked up. Check the warning logs for\nmore information.\n\n---\n\n### Release Notes\n\n<details>\n<summary>SonarSource/sonarqube-scan-action</summary>\n\n###\n[`v9.0.0`](https://redirect.github.com/SonarSource/sonarqube-scan-action/releases/tag/v9.0.0)\n\n[Compare\nSource](https://redirect.github.com/SonarSource/sonarqube-scan-action/compare/v8.5.1...v9.0.0)\n\n### Breaking change\n\n- SQSCANGHA-211 Remove Windows unzip dependency by\n[@&#8203;jerome-chetelat-sonarsource](https://redirect.github.com/jerome-chetelat-sonarsource)\nin\n[#&#8203;320](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/320)\n\n#### What's Changed\n\n- SQSCANGHA-207 Use the platform's real GPG socket path limit by\n[@&#8203;alban-auzeill](https://redirect.github.com/alban-auzeill) in\n[#&#8203;315](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/315)\n- Update dependency rollup to v4.68.7 by\n[@&#8203;hashicorp-vault-sonar-prod](https://redirect.github.com/hashicorp-vault-sonar-prod)\\[bot]\nin\n[#&#8203;310](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/310)\n- Update npm dependencies by\n[@&#8203;hashicorp-vault-sonar-prod](https://redirect.github.com/hashicorp-vault-sonar-prod)\\[bot]\nin\n[#&#8203;316](https://redirect.github.com/SonarSource/sonarqube-scan-action/pull/316)\n\n**Full Changelog**:\n<https://github.com/SonarSource/sonarqube-scan-action/compare/v8.5.1...v9.0.0>\n\n</details>\n\n<details>\n<summary>renovatebot/github-action</summary>\n\n###\n[`v48.0.4`](https://redirect.github.com/renovatebot/github-action/releases/tag/v48.0.4)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v48.0.3...v48.0.4)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v48.0.3\n([7fd03d5](https://redirect.github.com/renovatebot/github-action/commit/7fd03d50c28ff6f9de969ed2488dee13b18e9cfb))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.19.5\n([492fef9](https://redirect.github.com/renovatebot/github-action/commit/492fef99993f8a3b5f901e1d794d14c1896555ab))\n- **deps:** update dependency rimraf to v6.1.5\n([ba85ce2](https://redirect.github.com/renovatebot/github-action/commit/ba85ce26b62f4fd1f886dbe3d962305a631ae794))\n- **deps:** update linters\n([eed7e96](https://redirect.github.com/renovatebot/github-action/commit/eed7e96be64e84171dc57999fb49cd450c869843))\n- **deps:** update pnpm to v10.34.10\n([e92e4bf](https://redirect.github.com/renovatebot/github-action/commit/e92e4bf294c676d47a9f9358dac820690b5add0e))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([f2fe39d](https://redirect.github.com/renovatebot/github-action/commit/f2fe39dfe65ede39a0047e93dccc37ed9d3338c5))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.32.5\n([d1c4e3f](https://redirect.github.com/renovatebot/github-action/commit/d1c4e3fa40d5c6354c641069e0a958fe88f7488c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.34.0\n([681b557](https://redirect.github.com/renovatebot/github-action/commit/681b557f23f1449ca6a9b780cbd39eec5b5e22d2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.34.3\n([65774fc](https://redirect.github.com/renovatebot/github-action/commit/65774fca7be35230c79dfe190f18ba37c39f55cb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.35.0\n([ada3835](https://redirect.github.com/renovatebot/github-action/commit/ada383537781d904fd59337ccc1136852ebbbfb7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.35.2\n([f5e0095](https://redirect.github.com/renovatebot/github-action/commit/f5e00956ea118ea179a46d5e67fc8dc040d844ab))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.38.0\n([b26aa68](https://redirect.github.com/renovatebot/github-action/commit/b26aa6804d76aa1ee6a8b2d8a4709e8420c86d80))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.39.1\n([8f7c086](https://redirect.github.com/renovatebot/github-action/commit/8f7c08686fe31b116247fe583d80abeca68ac06a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.39.2\n([a07ac9e](https://redirect.github.com/renovatebot/github-action/commit/a07ac9e8b34d879ec36d96c911bfb6f555cd85ff))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.40.0\n([49b293c](https://redirect.github.com/renovatebot/github-action/commit/49b293ceb7c0bce79a3501c114605937038d2fcb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.40.1\n([d15e360](https://redirect.github.com/renovatebot/github-action/commit/d15e360307d7dda7cc7223bf943db6bcdceb78b6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.40.2\n([81b132b](https://redirect.github.com/renovatebot/github-action/commit/81b132bb8b024abc1673a6fe9fb074a735eb6507))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.40.3\n([070d5f0](https://redirect.github.com/renovatebot/github-action/commit/070d5f09064bfad55d7685e7443ecf6cd8670bcf))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.40.4\n([6fde828](https://redirect.github.com/renovatebot/github-action/commit/6fde828babd90b742b638801994d2e5663efbdcd))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.41.3\n([9392443](https://redirect.github.com/renovatebot/github-action/commit/93924433c2521e5ce392270d4dd4ea2daac4c4c3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.41.4\n([69eb116](https://redirect.github.com/renovatebot/github-action/commit/69eb116079e1e0755e24de59dfcc248a21e06ff6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.43.0\n([20acff0](https://redirect.github.com/renovatebot/github-action/commit/20acff0a6416aa5a0772c604bacfb20670568bb8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.43.1\n([4b6af50](https://redirect.github.com/renovatebot/github-action/commit/4b6af503d7c2cc5e1785cf301113ee9381638874))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.43.2\n([cdb4d34](https://redirect.github.com/renovatebot/github-action/commit/cdb4d3492b9d2ea2d9e70c2d720221729562aa04))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.43.3\n([292ca2a](https://redirect.github.com/renovatebot/github-action/commit/292ca2aa7f9745bcbea257fc5c0ad24e5ec69124))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.43.4\n([8ae6a6b](https://redirect.github.com/renovatebot/github-action/commit/8ae6a6bd86b462dc9f2c7c33955afa3decbb2324))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.43.5\n([48bc900](https://redirect.github.com/renovatebot/github-action/commit/48bc9003983352101ec753011d2c04729633a415))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.43.8\n([5535a88](https://redirect.github.com/renovatebot/github-action/commit/5535a88833fdc9d4000be25866401889f9ced729))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.44.1\n([d3d9a88](https://redirect.github.com/renovatebot/github-action/commit/d3d9a88d6c4924c686596729ec4044ab7d94d27a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.44.2\n([d9e4b76](https://redirect.github.com/renovatebot/github-action/commit/d9e4b76853e0606a08108161a1772e989d38cc6b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.44.4\n([659898f](https://redirect.github.com/renovatebot/github-action/commit/659898fed7cc151b038fd9b9dc18fae724faa02a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.44.5\n([7e857a3](https://redirect.github.com/renovatebot/github-action/commit/7e857a3c936ef2081153e87d7f289bd73deff960))\n\n###\n[`v48.0.3`](https://redirect.github.com/renovatebot/github-action/releases/tag/v48.0.3)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v48.0.2...v48.0.3)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v48.0.2\n([01c08f4](https://redirect.github.com/renovatebot/github-action/commit/01c08f4ed99d66781baae6ca66b9a8979db50e3f))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency lint-staged to v17.7.0\n([2842529](https://redirect.github.com/renovatebot/github-action/commit/28425297a70c45a51fc7fec09f0dd1858ae70ca9))\n- **deps:** update linters\n([5c46822](https://redirect.github.com/renovatebot/github-action/commit/5c468221e6574a65d980d9cd5d1a740b58dbddd9))\n- **deps:** update node.js to v24.24.0\n([13d2c4d](https://redirect.github.com/renovatebot/github-action/commit/13d2c4d00d089a245cbf5c10075cc8bd7f9e13a9))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([0967028](https://redirect.github.com/renovatebot/github-action/commit/0967028982ec951b10810fa7946a15b8069d1715))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.17.1\n([76ddfed](https://redirect.github.com/renovatebot/github-action/commit/76ddfed0fe33230237c8185071b24a38645c87ec))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.19.1\n([9f91281](https://redirect.github.com/renovatebot/github-action/commit/9f912816f6a88f01d3fd2f7898844d6dee0afce4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.19.2\n([ff9f080](https://redirect.github.com/renovatebot/github-action/commit/ff9f080d49e0d31970ff0feae321940fa32ddc29))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.20.1\n([7845b6b](https://redirect.github.com/renovatebot/github-action/commit/7845b6bc616ddddf1d97a809f07078ab62ccb6df))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.20.3\n([ff81e8a](https://redirect.github.com/renovatebot/github-action/commit/ff81e8af2aaba93fa6ba06c147bacbd44954c9ef))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.20.4\n([19e835f](https://redirect.github.com/renovatebot/github-action/commit/19e835f7ed7824c8e1d0c10c7b11a01f8d065258))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.20.5\n([91070f5](https://redirect.github.com/renovatebot/github-action/commit/91070f5fa9cc8ecfac34fb1a07d418ff8f00f18f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.20.7\n([7dea1ec](https://redirect.github.com/renovatebot/github-action/commit/7dea1ec392a43a81cd1caf32983a65e6be868595))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.22.0\n([3829a2e](https://redirect.github.com/renovatebot/github-action/commit/3829a2ee8d5c810cb8e88850cb434667602ce2b7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.23.2\n([2ca4cc1](https://redirect.github.com/renovatebot/github-action/commit/2ca4cc17609c4e743b2c0184db9f8875940f606f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.24.1\n([ffd3a86](https://redirect.github.com/renovatebot/github-action/commit/ffd3a861990e894cdb45330981a68502e3ff9791))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.24.5\n([c89d2ec](https://redirect.github.com/renovatebot/github-action/commit/c89d2ec17baa8c004856487d882848af0603db76))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.24.6\n([e3afb54](https://redirect.github.com/renovatebot/github-action/commit/e3afb54b482a47c286dfe118a2b6ff556f8046dc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.24.7\n([78a113b](https://redirect.github.com/renovatebot/github-action/commit/78a113bda215852944bbbb47b64a1e5d726bf7fe))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.25.0\n([3000546](https://redirect.github.com/renovatebot/github-action/commit/3000546b21574c7a7e3c6ff56a73f0e463639012))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.25.2\n([31c5969](https://redirect.github.com/renovatebot/github-action/commit/31c5969dc3fc057192cbe43085cd5ae841db1ad9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.25.3\n([8ec6c29](https://redirect.github.com/renovatebot/github-action/commit/8ec6c29aa6cd3743b2d667e9ef3629e9c4acbd33))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.27.0\n([6a9a0f9](https://redirect.github.com/renovatebot/github-action/commit/6a9a0f96e65e1dd968a89782b3a2e627133a9c7e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.28.0\n([f0b1165](https://redirect.github.com/renovatebot/github-action/commit/f0b116547f45c7d64ea71a11920051bbbe3ab508))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.28.2\n([8ed4add](https://redirect.github.com/renovatebot/github-action/commit/8ed4addda9efb1b9c3f0d9a40e64ef76bc5e0673))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.28.3\n([b265026](https://redirect.github.com/renovatebot/github-action/commit/b26502663cecf13cbcd30e1f697f2be562ddb5f0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.28.5\n([85ed39a](https://redirect.github.com/renovatebot/github-action/commit/85ed39a0b4954c677085e3cd72738103446435a0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.30.1\n([2d1cc65](https://redirect.github.com/renovatebot/github-action/commit/2d1cc657b0fa38c316e62ff8c0e401e0fc576f3d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.30.2\n([5da334c](https://redirect.github.com/renovatebot/github-action/commit/5da334c8ee977e8bc3f3d1c55b158a800d0c422d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.30.3\n([533abe7](https://redirect.github.com/renovatebot/github-action/commit/533abe7d7a7b264ab4f0a32bcbdbb6275f7dba4b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.30.6\n([051e086](https://redirect.github.com/renovatebot/github-action/commit/051e08620c042b41bcb9cf90df03908501278a07))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.30.7\n([c6180c0](https://redirect.github.com/renovatebot/github-action/commit/c6180c0d04b8cd653d927d22943ed207b916f151))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.30.9\n([fd9a8c2](https://redirect.github.com/renovatebot/github-action/commit/fd9a8c23149e02a24ef98a789432eef1d19e5035))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.31.0\n([facb149](https://redirect.github.com/renovatebot/github-action/commit/facb14973ea303468abb6fb5f84e681781738221))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.32.1\n([19ede85](https://redirect.github.com/renovatebot/github-action/commit/19ede850dc4494e4eb06734d8e595e079a926e33))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.32.2\n([3401e7a](https://redirect.github.com/renovatebot/github-action/commit/3401e7a1727437077242d26290ac314df7a123c9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.32.3\n([b8d8b2e](https://redirect.github.com/renovatebot/github-action/commit/b8d8b2e9cf3ba9e204a4394b59e53f6c508ba773))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.32.4\n([7e5faff](https://redirect.github.com/renovatebot/github-action/commit/7e5faff15812d2df11787987584f01b6f5c64974))\n\n###\n[`v48.0.2`](https://redirect.github.com/renovatebot/github-action/releases/tag/v48.0.2)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v48.0.1...v48.0.2)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v48.0.1\n([1be938d](https://redirect.github.com/renovatebot/github-action/commit/1be938d0fae0769000161a87f158dfcca1900b3f))\n\n##### Miscellaneous Chores\n\n- **deps:** update actions/setup-node action to v7.2.0\n([53f5229](https://redirect.github.com/renovatebot/github-action/commit/53f5229e3eb4fe30e48b447af344380b884451ff))\n- **deps:** update commitlint monorepo to v21.3.0\n([b2202a0](https://redirect.github.com/renovatebot/github-action/commit/b2202a0d7666b4491387681b6ca9ce77bf9751f9))\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.19.3\n([7d69cd2](https://redirect.github.com/renovatebot/github-action/commit/7d69cd2599242a8959d343278e5d78e96e1ebbe3))\n- **deps:** update dependency\n[@&#8203;types/node](https://redirect.github.com/types/node) to v24.19.4\n([666a208](https://redirect.github.com/renovatebot/github-action/commit/666a2087e8a35cbd38ba84da7c4936df25f29bd4))\n- **deps:** update dependency lint-staged to v17.6.2\n([#&#8203;1111](https://redirect.github.com/renovatebot/github-action/issues/1111))\n([f8be0ae](https://redirect.github.com/renovatebot/github-action/commit/f8be0aea654446fea3d4531206eaf00dbb5903cd))\n- **deps:** update dependency lint-staged to v17.6.3\n([74bb419](https://redirect.github.com/renovatebot/github-action/commit/74bb4192601acd4eede1048dc60cde721ed9fdff))\n- **deps:** update dependency oxlint-tsgolint to v7.0.2009\n([12013e0](https://redirect.github.com/renovatebot/github-action/commit/12013e0fba844fef11d59a7be8188d903bc0a693))\n- **deps:** update linters\n([2a17e6d](https://redirect.github.com/renovatebot/github-action/commit/2a17e6d5035fbffd00bab6b1cbb0dc3c4554d769))\n- **deps:** update node.js to v24.23.0\n([a86aa90](https://redirect.github.com/renovatebot/github-action/commit/a86aa9018d70143dde55cead24cd019bc8342995))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([1185d92](https://redirect.github.com/renovatebot/github-action/commit/1185d92ac3a069090589d9c3169574d01268ce57))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.11.1\n([8e4d04d](https://redirect.github.com/renovatebot/github-action/commit/8e4d04d6fc620056c0b0c499a7088ca0d22b978f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.11.2\n([371c73e](https://redirect.github.com/renovatebot/github-action/commit/371c73e8fc7df08691f28f2e846efbb0775d5552))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.12.1\n([6e4b56e](https://redirect.github.com/renovatebot/github-action/commit/6e4b56e5e3a1df567ebce0856cc02922dcae0d90))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.15.3\n([14cda62](https://redirect.github.com/renovatebot/github-action/commit/14cda6233a2739951b4bb10dad93f5b746d85bee))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.15.6\n([8867915](https://redirect.github.com/renovatebot/github-action/commit/8867915f0f0551a7145d8f707bb000c36c429ecc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.16.0\n([f6d01ca](https://redirect.github.com/renovatebot/github-action/commit/f6d01ca039f10fc1834820be83e1cdba4ce2e7bb))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.16.1\n([dc3de16](https://redirect.github.com/renovatebot/github-action/commit/dc3de16a8ae4e4537703dc5a5078511ed33b85b2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.16.2\n([34e39d2](https://redirect.github.com/renovatebot/github-action/commit/34e39d2fd9da15c7232dd1fc061fda1e3ebf91a4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.16.3\n([5360953](https://redirect.github.com/renovatebot/github-action/commit/5360953c2452d045ce881903e782130bbf676af4))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.17.0\n([66d5608](https://redirect.github.com/renovatebot/github-action/commit/66d56086a5d15678fabee2a725576fafa3e8284b))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.5.0\n([1eac5d2](https://redirect.github.com/renovatebot/github-action/commit/1eac5d2b200202f848e4b8a0cea689bdb5472da0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.6.0\n([dc0acd6](https://redirect.github.com/renovatebot/github-action/commit/dc0acd68cd0155d6cd235b2903c2c401f1c42ac0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.6.3\n([130a18f](https://redirect.github.com/renovatebot/github-action/commit/130a18f40d48e838c5463bda1212c1821a6d9155))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.6.4\n([6071691](https://redirect.github.com/renovatebot/github-action/commit/6071691ec680ca7958781b18c210981227d49456))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.6.6\n([5174071](https://redirect.github.com/renovatebot/github-action/commit/5174071075b0679b3b40da5c90f1f6512ed0dcf7))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.7.0\n([35aeed9](https://redirect.github.com/renovatebot/github-action/commit/35aeed9f814c9cdedf3120cf7ab3b4c589420da6))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.9.0\n([a69c5ec](https://redirect.github.com/renovatebot/github-action/commit/a69c5ecff90550f68eee0dd41e792e038abc6440))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.9.1\n([e72c29f](https://redirect.github.com/renovatebot/github-action/commit/e72c29f1b0a124121bf543e4f2f8269149140894))\n- lock GitHub Actions dependencies\n([#&#8203;1113](https://redirect.github.com/renovatebot/github-action/issues/1113))\n([295ecdd](https://redirect.github.com/renovatebot/github-action/commit/295ecdd8cc8884991b44230458bb1708140f983b))\n\n###\n[`v48.0.1`](https://redirect.github.com/renovatebot/github-action/releases/tag/v48.0.1)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v48.0.0...v48.0.1)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v48\n([#&#8203;1109](https://redirect.github.com/renovatebot/github-action/issues/1109))\n([e40f321](https://redirect.github.com/renovatebot/github-action/commit/e40f3217cd5522a136e20c41ad764f86aaec0b03))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency npm-run-all2 to v9.1.0\n([1c96c10](https://redirect.github.com/renovatebot/github-action/commit/1c96c104d0b8906e65b9491ac4a87fbd1c804ed8))\n- **deps:** update dependency oxlint-tsgolint to v7.0.2008\n([199b25c](https://redirect.github.com/renovatebot/github-action/commit/199b25c5d77d8b5698fe713401b122553e1b6259))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([46abe4a](https://redirect.github.com/renovatebot/github-action/commit/46abe4adb03269ebd66de6a02f1de86e3691a8bd))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.1.2\n([fefc1f9](https://redirect.github.com/renovatebot/github-action/commit/fefc1f9aeef6f91e45aa50af332c9258165a9b6c))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.3.0\n([ce94f13](https://redirect.github.com/renovatebot/github-action/commit/ce94f138a789dc9a55b55596dd9542edc48b3248))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.3.2\n([cdc19d6](https://redirect.github.com/renovatebot/github-action/commit/cdc19d62033948f40f543bb4fa01634da7fc8ea1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.4.0\n([4d151ce](https://redirect.github.com/renovatebot/github-action/commit/4d151cebf0f2e3ac805370b7b54445a7358ecf60))\n- use self-repository reference for local actions\n([#&#8203;1108](https://redirect.github.com/renovatebot/github-action/issues/1108))\n([0f818bf](https://redirect.github.com/renovatebot/github-action/commit/0f818bf9e2891c0a96f86941e1f1d52ff085b3c0))\n\n###\n[`v48.0.0`](https://redirect.github.com/renovatebot/github-action/releases/tag/v48.0.0)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v47.0.0...v48.0.0)\n\n##### ⚠ BREAKING CHANGES\n\n- change default user agent\n([#&#8203;1107](https://redirect.github.com/renovatebot/github-action/issues/1107))\n\n##### Features\n\n- change default user agent\n([#&#8203;1107](https://redirect.github.com/renovatebot/github-action/issues/1107))\n([92712dd](https://redirect.github.com/renovatebot/github-action/commit/92712ddecd84108a131f2819c2c443b92cc870ff))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency renovatebot/github-action to v47\n([#&#8203;1106](https://redirect.github.com/renovatebot/github-action/issues/1106))\n([30fa1dd](https://redirect.github.com/renovatebot/github-action/commit/30fa1dd53ab3c97e3a5265312cd531a45eb59c27))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.1.0\n([66aac79](https://redirect.github.com/renovatebot/github-action/commit/66aac79f2beded877ff03f76613797e62bdc9380))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v45.1.1\n([3045e86](https://redirect.github.com/renovatebot/github-action/commit/3045e867003cc796ecad13c90af7986d8a9a93c1))\n\n###\n[`v47.0.0`](https://redirect.github.com/renovatebot/github-action/releases/tag/v47.0.0)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.15...v47.0.0)\n\n##### ⚠ BREAKING CHANGES\n\n- **deps:** Update ghcr.io/renovatebot/renovate Docker tag to v45\n([#&#8203;1105](https://redirect.github.com/renovatebot/github-action/issues/1105))\n\n##### Features\n\n- **deps:** Update ghcr.io/renovatebot/renovate Docker tag to v45\n([#&#8203;1105](https://redirect.github.com/renovatebot/github-action/issues/1105))\n([3ac895b](https://redirect.github.com/renovatebot/github-action/commit/3ac895b8a5277408937f4b392eebaea2e0e2ef61))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.259.1\n([bcd64ad](https://redirect.github.com/renovatebot/github-action/commit/bcd64ad53e65f7dc6387a3feec154cbd907c38dc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.260.0\n([48ddfc3](https://redirect.github.com/renovatebot/github-action/commit/48ddfc3eeeed7ec301bf57efb16afe130e01a41f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.260.3\n([c359fba](https://redirect.github.com/renovatebot/github-action/commit/c359fbafc0437064e6ee0d93ead540f465a1220d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.261.1\n([ecb9d99](https://redirect.github.com/renovatebot/github-action/commit/ecb9d99d24244d345c36308286ae6b9956fefdd1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.261.2\n([c42ba48](https://redirect.github.com/renovatebot/github-action/commit/c42ba4823c69d9abd1edc3d2222f97404947affc))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.262.1\n([5654fe8](https://redirect.github.com/renovatebot/github-action/commit/5654fe89cb8ea61beeee7c38cbd23b02fb99fbd8))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.262.2\n([#&#8203;1104](https://redirect.github.com/renovatebot/github-action/issues/1104))\n([d54d7e3](https://redirect.github.com/renovatebot/github-action/commit/d54d7e3da03995cb9f989a954b5af1b511568b14))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.263.1\n([2d26803](https://redirect.github.com/renovatebot/github-action/commit/2d2680301d170ed7291109329dbf00e4dea49cce))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.263.4\n([70a9cce](https://redirect.github.com/renovatebot/github-action/commit/70a9cce55fcb6a3ba96f918b12267aacd2e28322))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.263.5\n([adb2c26](https://redirect.github.com/renovatebot/github-action/commit/adb2c26afb52720b4e2e4107c06d5dd81fb227e2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.263.6\n([1517494](https://redirect.github.com/renovatebot/github-action/commit/15174944fd0f936b7d298db063ad437e9104bfad))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.264.1\n([00a121b](https://redirect.github.com/renovatebot/github-action/commit/00a121b1e449856aa58396649a4d21b0e76a5dba))\n\n###\n[`v46.3.15`](https://redirect.github.com/renovatebot/github-action/releases/tag/v46.3.15)\n\n[Compare\nSource](https://redirect.github.com/renovatebot/github-action/compare/v46.3.14...v46.3.15)\n\n##### Documentation\n\n- update references to renovatebot/github-action to v46.3.14\n([e093ba8](https://redirect.github.com/renovatebot/github-action/commit/e093ba8341bff6029af8edd39329d4fb448ffc58))\n\n##### Miscellaneous Chores\n\n- **deps:** update dependency\n[@&#8203;semantic-release/github](https://redirect.github.com/semantic-release/github)\nto v12.0.11\n([ce2481e](https://redirect.github.com/renovatebot/github-action/commit/ce2481e6e275be3d26170f8edfe912d5b9cdbfe6))\n- **deps:** update dependency\n[@&#8203;tsconfig/node24](https://redirect.github.com/tsconfig/node24)\nto v24.0.6\n([dbc0a99](https://redirect.github.com/renovatebot/github-action/commit/dbc0a995547a70c5a3917186a792960a14bc53c9))\n- **deps:** update dependency\n[@&#8203;tsconfig/strictest](https://redirect.github.com/tsconfig/strictest)\nto v2.0.9\n([4162f2f](https://redirect.github.com/renovatebot/github-action/commit/4162f2fe0a4fa0f168cd6d0094f0c64e6799ce7e))\n- **deps:** update dependency lint-staged to v17.6.1\n([#&#8203;1094](https://redirect.github.com/renovatebot/github-action/issues/1094))\n([4f1c97c](https://redirect.github.com/renovatebot/github-action/commit/4f1c97c25010aa9b9eb489f4f0505a5004fddabf))\n- **deps:** update dependency oxlint-tsgolint to v7.0.2007\n([647843c](https://redirect.github.com/renovatebot/github-action/commit/647843c4661072818ab15bc7a78ec5c93775b0d1))\n- **deps:** update linters\n([dfa00fb](https://redirect.github.com/renovatebot/github-action/commit/dfa00fb5739243d1fd5becfce69655df0c03d236))\n- **deps:** update linters\n([#&#8203;1100](https://redirect.github.com/renovatebot/github-action/issues/1100))\n([32c9162](https://redirect.github.com/renovatebot/github-action/commit/32c916206bae981247c14b7a025c9a5f8831dd96))\n\n##### Build System\n\n- **deps:** lock file maintenance\n([#&#8203;1097](https://redirect.github.com/renovatebot/github-action/issues/1097))\n([e942993](https://redirect.github.com/renovatebot/github-action/commit/e942993c7ee3e59bb0bfbe45ee0a20246942f5cb))\n\n##### Continuous Integration\n\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.240.0\n([827740e](https://redirect.github.com/renovatebot/github-action/commit/827740e9a7e99d3e766df6cb84f4bd0f632c87b0))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.241.0\n([68349b4](https://redirect.github.com/renovatebot/github-action/commit/68349b4c03103e5be2301d43d2674faa680ee25a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.242.0\n([91d69b4](https://redirect.github.com/renovatebot/github-action/commit/91d69b44702acc42766b6a388fafe2de80839f3e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.247.1\n([971de3b](https://redirect.github.com/renovatebot/github-action/commit/971de3b854283080d86bb298fd4b32a43a617590))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.247.2\n([3ab1f67](https://redirect.github.com/renovatebot/github-action/commit/3ab1f675d089fbc9c05708268b9b1f866483f990))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.249.3\n([3503a03](https://redirect.github.com/renovatebot/github-action/commit/3503a0383aea6754c762817ef5a726fd49113f17))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.251.0\n([ba62b4b](https://redirect.github.com/renovatebot/github-action/commit/ba62b4b2d38ac32f1d905a246d9c147ccf552c1a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.0\n([7dc10fb](https://redirect.github.com/renovatebot/github-action/commit/7dc10fb8b0e4cfd81ef088cb449102ef82ce2647))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.2\n([bca4fc9](https://redirect.github.com/renovatebot/github-action/commit/bca4fc96485148b4015fe4b050dd53681b6e78e9))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.5\n([fec73bb](https://redirect.github.com/renovatebot/github-action/commit/fec73bbade5f722b7ab1cf1f88d1f928a67f878a))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.6\n([30b4a4a](https://redirect.github.com/renovatebot/github-action/commit/30b4a4a205c6b91717ed9323cac18aa345b8e1d2))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.7\n([663ba91](https://redirect.github.com/renovatebot/github-action/commit/663ba913f2e30ff5d30f58bcde1894c5147e6b9e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.252.8\n([fab0256](https://redirect.github.com/renovatebot/github-action/commit/fab02561dc861c1727001e128dc84983bbb34d02))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.253.0\n([43181a8](https://redirect.github.com/renovatebot/github-action/commit/43181a83ed903257ec0d4353ae1bcdec78206223))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.253.3\n([7cfafcc](https://redirect.github.com/renovatebot/github-action/commit/7cfafcc02f48855b5ea434e4986a14bd7f9f616d))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.253.4\n([ed21f40](https://redirect.github.com/renovatebot/github-action/commit/ed21f4018a23ddef0df7121674781a9367fe1ab5))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.254.1\n([6b4dd88](https://redirect.github.com/renovatebot/github-action/commit/6b4dd88bac3963b18262bb13996d2008e9a76a74))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.255.1\n([eb47319](https://redirect.github.com/renovatebot/github-action/commit/eb473199db40974c177b2b55b49c94c0dab9240f))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.255.2\n([330a803](https://redirect.github.com/renovatebot/github-action/commit/330a803aab0b9f1d167f7aaf72235378ef83dd18))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.256.0\n([0af6144](https://redirect.github.com/renovatebot/github-action/commit/0af61445cb5b2c23cc7469bad51639cf001b4e88))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.256.1\n([494715d](https://redirect.github.com/renovatebot/github-action/commit/494715d4089f14ff41eeeb576a7ecb29cdab63e1))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.0\n([5f2f44f](https://redirect.github.com/renovatebot/github-action/commit/5f2f44f83f67cfd815afd3feb3dd19b224136467))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.5\n([6fd1c26](https://redirect.github.com/renovatebot/github-action/commit/6fd1c263e6a34c802ef9d4bccdc229d52068e3e3))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.6\n([d538101](https://redirect.github.com/renovatebot/github-action/commit/d5381019ea42b8593cdfc831f024d8b60d9ee981))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.7\n([29cc943](https://redirect.github.com/renovatebot/github-action/commit/29cc9431137d2003e5c0dc79ef9dcb4092ad2871))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.8\n([1e4d583](https://redirect.github.com/renovatebot/github-action/commit/1e4d583a0da3dab2a096133cbeb160778420c67e))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.257.9\n([7b58da1](https://redirect.github.com/renovatebot/github-action/commit/7b58da1026374096e153dc436bb6134362446dde))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.258.0\n([#&#8203;1098](https://redirect.github.com/renovatebot/github-action/issues/1098))\n([746c424](https://redirect.github.com/renovatebot/github-action/commit/746c4244eb7ac30e56413c4a5f637588f7dc78ff))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.258.1\n([#&#8203;1099](https://redirect.github.com/renovatebot/github-action/issues/1099))\n([ff17108](https://redirect.github.com/renovatebot/github-action/commit/ff17108d3adecad442df480a04d0b8a5cce8ae07))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.258.2\n([#&#8203;1101](https://redirect.github.com/renovatebot/github-action/issues/1101))\n([7bdc8ca](https://redirect.github.com/renovatebot/github-action/commit/7bdc8ca3974ba3da57c4ba5f59554d6e7d902984))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.258.3\n([#&#8203;1102](https://redirect.github.com/renovatebot/github-action/issues/1102))\n([7128f95](https://redirect.github.com/renovatebot/github-action/commit/7128f954cf16572285d790c4cb5a69693a951b75))\n- **deps:** update ghcr.io/renovatebot/renovate docker tag to v44.259.0\n([#&#8203;1103](https://redirect.github.com/renovatebot/github-action/issues/1103))\n([6025640](https://redirect.github.com/renovatebot/github-action/commit/602564070bd5b95305d9e4798269e742168d2348))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.33.0\n([#&#8203;1093](https://redirect.github.com/renovatebot/github-action/issues/1093))\n([dca1a56](https://redirect.github.com/renovatebot/github-action/commit/dca1a56a264ef380623f0c4dd6ddb04c7bddb380))\n- **deps:** update ghcr.io/zizmorcore/zizmor docker tag to v1.33.1\n([#&#8203;1096](https://redirect.github.com/renovatebot/github-action/issues/1096))\n([89f3fe2](https://redirect.github.com/renovatebot/github-action/commit/89f3fe2cb063b4c3cabe334cfedf6c6fca94ccef))\n- **deps:** update zizmorcore/zizmor-action action to v0.9.0\n([#&#8203;1095](https://redirect.github.com/renovatebot/github-action/issues/1095))\n([5a27211](https://redirect.github.com/renovatebot/github-action/commit/5a2721193ba0a6c0df2b0ba2933989cb24dd3308))\n- **deps:** update zizmorcore/zizmor-action action to v0.9.2\n([74f0a7c](https://redirect.github.com/renovatebot/github-action/commit/74f0a7c3a7fb7280a4303a2005e9a25883dc764d))\n\n</details>\n\n---\n\n### Configuration\n\n📅 **Schedule**: (in timezone UTC)\n\n- Branch creation\n  - \"on monday\"\n- Automerge\n  - At any time (no schedule defined)\n\n🚦 **Automerge**: Disabled by config. Please merge this manually once you\nare satisfied.\n\n♻ **Rebasing**: Whenever PR is behind base branch, or you tick the\nrebase/retry checkbox.\n\n👻 **Immortal**: This PR will be recreated if closed unmerged. Get\n[config\nhelp](https://redirect.github.com/renovatebot/renovate/discussions) if\nthat's undesired.\n\n---\n\n- [ ] <!-- rebase-check -->If you want to rebase/retry this PR, check\nthis box\n\n---\n\nThis PR has been generated by [Mend Renovate\nCLI](https://redirect.github.com/renovatebot/renovate).\n\n<!--renovate-debug:eyJjcmVhdGVkSW5WZXIiOiI0NC4yNjQuMSIsInVwZGF0ZWRJblZlciI6IjQ0LjI2NC4xIiwidGFyZ2V0QnJhbmNoIjoibWFpbiIsImxhYmVscyI6W119-->\n\n---------\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>\nCo-authored-by: slnc <juan@juanalonso.com>",
          "timestamp": "2026-12-30T16:23:43Z",
          "tree_id": "1d405aff12287c437dc1de65a6085d36b59fb4b6",
          "url": "https://github.com/slnc/ifchange/commit/81173858aa7bd6263faf6c8054564cdc2b4fc121"
        },
        "date": 1798647935536,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3394487,
            "range": "± 169390",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 5830432,
            "range": "± 108092",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 30905888,
            "range": "± 1682088",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 3538584,
            "range": "± 21520",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 46614892,
            "range": "± 898717",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "0c1444f304fb84069443c5143366419408703b55",
          "message": "ci: stop false performance alarms and fix the SonarCloud gate (#69)\n\n## Why\n\n- The Performance check fails without a slowdown (#68). It compared with\nthe last run on main only, and GitHub's machines differ by up to 2x.\n- SonarCloud's quality gate fails on main: 0% coverage on new code and a\nC for security.\n\n## What\n\n**Performance**\n- Compares each benchmark with its median over the last 10 runs on main\n(`scripts/perf/compare.sh`). The limit stays at 1.75x. Replayed over the\n76 recorded runs, the worst ratio is 1.64x, so no false alarms; a 1.5x\nlimit would have raised 5.\n- The result is in the job summary instead of a PR comment, so the job\nno longer needs write access to PRs.\n\n**SonarCloud coverage**\n- It never received the Rust coverage (97.7% of lines), and it counted\nthe npm test files as untested code. It now gets `lcov.info`, and the\ntest folders are marked as tests.\n- The scan is now a step of the Coverage job, so the coverage runs once\nper PR. The separate SonarQube check on PRs is gone. It wasn't required.\n\n**Security findings**\n- PyPI release: `build` and `hatchling` are installed from a lock file\nwith hashes, without running setup scripts. PRs now build the package\nthe same way, so a bad update fails there instead of halfway through a\nrelease. Before, the job that publishes the package installed whatever\nwas newest.\n- Commitlint: pinned, and installed without running scripts. Renovate\nupdates the pins.\n- Suppressed as false positives, with the reason next to them: the PyPI\nwrapper passing its arguments to the binary, and the missing npm lock\nfile.\n\n`just test_npm` also reported 0 tests on current Node versions. It ran\nthem, but misread the output. It now says 51.\n\n## Verify / Risk\n\n- [x] `scripts/perf/compare_test.sh`, run in the Performance job\n- [x] Built the PyPI package locally from the lock file\n- [ ] After merging: check SonarCloud's gate on main. PRs only analyse\nchanged lines, so the overall result can't be seen here.\n- [ ] Next release: check the PyPI job. Republishing a tag older than\nthis PR fails, because that tag has no lock file.",
          "timestamp": "2026-12-31T22:05:29+01:00",
          "tree_id": "8e43c74c9dbfe732dba29c3a92c053f218c2bb63",
          "url": "https://github.com/slnc/ifchange/commit/0c1444f304fb84069443c5143366419408703b55"
        },
        "date": 1798751243431,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3261939,
            "range": "± 22200",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 4589147,
            "range": "± 31948",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 22761893,
            "range": "± 265952",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 2913173,
            "range": "± 13616",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 25050997,
            "range": "± 79268",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2f42e0d47bb28c17027013c595278678f3725ecc",
          "message": "ci: isolate benchmark builds and make dependency updates monthly (#70)\n\n## Why\n- The post-merge benchmark job compiled third-party crates while holding\na `contents: write` token. A malicious `build.rs` could have used it to\nmove the `v0`/`stable` tags that action users run.\n- Routine dependency PRs are most of this project's maintenance load,\nand a 4-day wait is short for a tool that runs in other people's CI.\n\n## What\n- **Post-merge:** benchmarks now build and run with a read-only token. A\nseparate job, which compiles nothing, publishes the results to\n`gh-pages`.\n- **Release:** `cargo publish` skips its verification build, so\ndependency build scripts no longer run beside the registry token. The\n`build` job already compiles the same tag.\n- **CI:** `cargo install` now honors `Cargo.lock`, so it only builds\nlocked crate versions.\n- **Timeouts:** post-merge jobs stop after 5-15 minutes instead of\nGitHub's 6-hour default.\n- **Renovate:** routine updates arrive in one monthly PR (days 1-3)\nafter a 14-day minimum release age. Majors still get their own PR, and\nnothing is automerged.\n- **Security fixes:** still immediate for direct dependencies, with\n`osvVulnerabilityAlerts` adding OSV as a second source next to\nDependabot alerts. OSV lookup doesn't cover transitive crates such as\n`serde_json`; those are only caught by `cargo audit` when a PR runs CI.\n\n## Testing\n- `actionlint` passes on `ci.yml` and `post-merge.yml`, and\n`renovate.json` parses.\n- This PR's CI can't exercise the post-merge job split or the `cargo\npublish` change. Check the first post-merge run and the next release.",
          "timestamp": "2027-01-01T18:31:41+01:00",
          "tree_id": "63030e1f2342febdf2fb62f4c7a7a755c1dbf004",
          "url": "https://github.com/slnc/ifchange/commit/2f42e0d47bb28c17027013c595278678f3725ecc"
        },
        "date": 1798824870633,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3247407,
            "range": "± 16577",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 4634346,
            "range": "± 145241",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 22007920,
            "range": "± 159462",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 2958746,
            "range": "± 9902",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 24977696,
            "range": "± 393159",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "033815a0cf6cc1267e10b7c00b95b89583e5ffbd",
          "message": "ci: start tests without waiting for lint (#81)\n\n## Why\n\nPushing a stack of PRs sometimes showed a failed check on a PR where\neverything passed. GitHub starts a second CI run when the base of a\nstacked PR moves, which cancels the first. The test job was still\nwaiting for lint then, so its matrix had not expanded, and the cancelled\ncheck was literally named `Test (${{ matrix.os }})`. No later run has a\ncheck with that name, so the failure stayed until somebody reran the\ncancelled run.\n\n## What\n\nTests no longer wait for lint, so their checks have their real names\nfrom the start and the next run replaces them. The second run is kept,\nbecause it tests against the new base.\n\nTests also start about 20 seconds sooner. The price is that they run\neven when lint fails.\n\n## Verify\n\n- [x] `actionlint`\n- [x] A cancelled run of this PR left checks with their real names (run\n53175891274)",
          "timestamp": "2027-01-01T19:29:48+01:00",
          "tree_id": "8ae6561678c14b0f32fe87500f1683f8cb5b11e4",
          "url": "https://github.com/slnc/ifchange/commit/033815a0cf6cc1267e10b7c00b95b89583e5ffbd"
        },
        "date": 1798828302178,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2428953,
            "range": "± 44325",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 4372340,
            "range": "± 136016",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 22723309,
            "range": "± 1128956",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 2367604,
            "range": "± 45706",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 33702553,
            "range": "± 764450",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "f4027838ae1015ee7fce5c86c1a2bde80b0983e8",
          "message": "fix: find changed targets behind symbolic links (#83)\n\n## Why\n\nA target that leads through a symbolic link always failed. With\n`app/plugins` linked to `app/android/plugins`,\n`LINT.ThenChange(/app/plugins/v.js)` said \"target file unchanged\" even\nwhen the file was updated: git lists it as `app/android/plugins/v.js`.\n\n## What\n\nIf a target isn't in the diff, lint resolves the links in its path and\nlooks for the real file. This works for files, labels and directories,\nand only inside the repo.\n\nLint only: scan already follows links.\n\n## Cost\n\nOne path lookup per distinct target that a triggered guard refers to and\nthe diff doesn't list. A directory target that already has a changed\nfile under it needs no lookup, and the contents of directories are never\nread. With 400 changed files and 400 such targets, lint takes 1.5 ms\nlonger (6.2 to 7.7 ms). If all targets are in the diff, or no guard is\ntriggered, it takes the same time as before.\n\n## Verify\n\n- [x] `tests/linked_targets.rs`: 11 cases, including forgotten targets\nand links out of the repo, which still fail\n- [x] Checked by hand with a linked directory: passes when every file is\nupdated, fails when one is forgotten\n\n## Limits\n\n- Pointing a link somewhere else doesn't count as a change of the files\nbehind it.\n- A label can't be checked when the link itself is in the diff.\n- If a directory target contains links, changes to the files behind\nthose links don't count.",
          "timestamp": "2027-01-01T19:48:54+01:00",
          "tree_id": "6db87591701eaa2790ad1f569a1216815ddb0f96",
          "url": "https://github.com/slnc/ifchange/commit/f4027838ae1015ee7fce5c86c1a2bde80b0983e8"
        },
        "date": 1798829453462,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 3483892,
            "range": "± 140283",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 6152143,
            "range": "± 201144",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 33650970,
            "range": "± 868230",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 3455558,
            "range": "± 29444",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 48382667,
            "range": "± 397714",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "413345812d128dd8cfa8e3dccca3d78754325129",
          "message": "fix: require Rust 1.88, which the dependencies need (#80)\n\n## Why\n\nBuilding ifchange already needs Rust 1.88: the `ignore` and `globset`\nversions in `Cargo.lock` require it, and so does the published 0.3.3.\n`Cargo.toml` still promised 1.74, and nothing checked it.\n\nOur own code doesn't need 1.88. Staying on 1.74 is possible, but we\nchose not to, because:\n\n- **Scans would be about 30% slower for everyone** (20,000 files: 39.5\nms instead of 30.5 ms). The npm, PyPI and prebuilt binaries use the same\nlocked versions.\n- It means holding back nine packages, among them an `ignore` from 2024,\nand missing later `.gitignore` and glob fixes.\n- `cargo install ifchange` would still fail on 1.74 without `--locked`,\nbecause it picks the newest dependencies.\n\nWho is affected: only people who build from source with Rust older than\n1.88, and that already fails today. The npm, PyPI and prebuilt binaries\ndon't need Rust.\n\nSeparately, since #70 the release uploads the crate without compiling\nthe package first. That keeps dependency code away from the publishing\ntoken, but a file missing from the package would only show up after\npublishing, and a version on crates.io can't be replaced.\n\n## What\n\n- `rust-version` is now 1.88. Older toolchains get a clear error from\ncargo instead of a compile error in a dependency.\n- CI builds the packaged crate with the version in `Cargo.toml`. One\nstep covers both problems, in a job without publishing credentials.\n\n## Cost\n\nAbout 10 seconds plus the toolchain download, in a job that isn't the\nslowest one.\n\n## Verify\n\n- [x] `cargo +1.88.0 package --locked` passes locally\n- [x] With the older dependencies, `main` builds on 1.74 and passes all\ntests, so the speed is the reason for the bump, not a missing feature\n- [x] `actionlint`",
          "timestamp": "2027-01-01T20:17:29+01:00",
          "tree_id": "d0333991c42facf9b252f823f3f76e7270870776",
          "url": "https://github.com/slnc/ifchange/commit/413345812d128dd8cfa8e3dccca3d78754325129"
        },
        "date": 1798831174936,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4284708,
            "range": "± 126513",
            "unit": "ns/iter"
          },
          {
            "name": "lint_1000_files",
            "value": 7268637,
            "range": "± 350765",
            "unit": "ns/iter"
          },
          {
            "name": "lint_5000_files",
            "value": 37956662,
            "range": "± 676723",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 4279574,
            "range": "± 34029",
            "unit": "ns/iter"
          },
          {
            "name": "scan_5000_files",
            "value": 51461435,
            "range": "± 562778",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ee25df9b5d9a1b4c6c4f2c55001fdaa8bf22bf67",
          "message": "ci: compare speed and memory with the base branch (#73)\n\n## Why\n\nThe benchmarks couldn't catch regressions:\n\n- the scan one timed its own serial copy of an old loop, not ifchange\n- the lint ones with 1,000 and 5,000 files checked no pairs\n- none measured memory, or how time grows with the input\n- results were compared with runs on other machines, which differ by up\nto 2x\n\n## What\n\n- `just perf [base ref]` builds the base and your checkout, and\nalternates both binaries on the same machine and inputs. The Performance\ncheck does the same on every PR.\n- It fails above 1.25x the time or 1.1x the memory, or if doubling the\ninput takes over 2.5x the time.\n- Each case states what `ifchange -v` must report, so one that stops\ndoing its work fails instead of getting faster.\n- `docs/BENCHMARKS.md` says what we measure, and what we left out and\nwhy.\n- The comparison is a Rust bench target (`benches/compare`), so the\nchecks we already have cover it. It calls `wait4` through `libc`, a new\ndev-dependency that was already in our dependency tree, because the\nstandard library can't read a process's peak memory.\n- Removed: the scan benchmark, the lint ones that checked nothing, and\ntwo scripts that are no longer used. The comparison with ifttt-lint\nstays.\n\nTwo inputs already make time grow with its square. They show as `known\nquadratic` here, and the next two PRs fix them and remove the exception.\n\n## Verify\n\n- [x] Base and head are the same code in this PR, so this PR's own\nPerformance check shows the noise: ratios from 0.98 to 1.01\n- [x] A binary with an added delay fails the check\n- [x] So does a binary that fails, or one that does nothing\n- [x] `tests/benchmark_limits.rs` covers the limits\n\n## Alternatives\n\n- **hyperfine:** measures time and memory, but [can't alternate two\nbinaries](https://github.com/sharkdp/hyperfine/issues/21), which is how\nwe cancel out noisy machines. We would still need our own inputs and\nlimits.\n- **Counting instructions** (Callgrind): no noise, but blind to threads,\ndisk and memory, which decide how long scan takes.\n- **Linux or Chromium in CI:** 12 GB of downloads per run to find what\n20,000 generated files also show. The last PR of the stack adds them as\na script to run by hand.",
          "timestamp": "2027-01-01T21:54:42+01:00",
          "tree_id": "1c735ac2451058404981ce2d72b8e87336d50ad8",
          "url": "https://github.com/slnc/ifchange/commit/ee25df9b5d9a1b4c6c4f2c55001fdaa8bf22bf67"
        },
        "date": 1798836960589,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 2542165,
            "range": "± 55606",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 2104265,
            "range": "± 108614",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "69429+slnc@users.noreply.github.com",
            "name": "slnc",
            "username": "slnc"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "172a07012a6502d22f259dba09f40d06d67045dc",
          "message": "ci: measure cold disk cache and compare with ifttt-lint (#85)\n\n## Why\n\n- **Cold disk cache** is a common case: the first commit of the day in a\nworktree. The benchmarks only ran with every file already in memory. A\nscan of 20,000 files takes 14 ms that way, but 46 ms when the files come\nfrom a fast SSD, and 280 ms from a slower one.\n- **Being more efficient than ifttt-lint** is why ifchange exists, but\nthe script that compared them needed a manual checkout of ifttt-lint,\nand nothing recorded the result.\n\n## What\n\n- Two cold cases, one for scan and one for lint, in `just perf` and the\nPerformance check. They remove the files from the disk cache before each\nrun, without root, and fail if nothing was read from the disk. Linux\nonly.\n- `just perf_ifttt_lint` installs a pinned ifttt-lint from npm and runs\nboth tools on the same inputs. By hand only, not in CI. The results are\nin `docs/BENCHMARKS.md`: ifchange is 3.7x to 33x faster and uses 1.9x to\n69x less memory. It replaces `bench_rs_vs_ts.sh`, whose input never\ntriggered a guard.\n- `lint_5k_mixed` covers comments in 21 file types, because all other\ncases use Python files.\n- The comparison accepts case names, to run only some of them.\n- The inputs quote labels and use targets relative to the source file,\nbecause ifttt-lint doesn't read them otherwise.\n\n## Limits\n\n- Only file contents are cold. Git reads the metadata of every tracked\nfile before it runs a commit hook, so that part is warm in real use too.\n- ifttt-lint's scan doesn't check that targets exist, so it does less\nwork than ours.\n\n## Verify\n\n- [x] Noise, with the same code on both sides: the cold ratios in five\nCI runs were 0.99 to 1.01 in four, and 0.86 and 0.88 in the other. The\ncheck fails above 1.25\n- [x] `just perf_ifttt_lint`",
          "timestamp": "2027-01-01T22:48:43+01:00",
          "tree_id": "c9be00a5e468f536928f810725f58f1f41c74b35",
          "url": "https://github.com/slnc/ifchange/commit/172a07012a6502d22f259dba09f40d06d67045dc"
        },
        "date": 1798840217616,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4227483,
            "range": "± 41975",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 4446782,
            "range": "± 26493",
            "unit": "ns/iter"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "264827662+slnc-renovate-ci[bot]@users.noreply.github.com",
            "name": "slnc-renovate-ci[bot]",
            "username": "slnc-renovate-ci[bot]"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "87b1e870105dddceafca02e9d231a4dc1d09ee2a",
          "message": "chore(main): release 0.3.4 (#84)\n\n:robot: I have created a release *beep* *boop*\n---\n\n\n## [0.3.4](https://github.com/slnc/ifchange/compare/v0.3.3...v0.3.4)\n(2027-01-01)\n\n\n### Bug Fixes\n\n* check diffs and files that are not UTF-8\n([#72](https://github.com/slnc/ifchange/issues/72))\n([c246b13](https://github.com/slnc/ifchange/commit/c246b13e803763d1cf0cbbdc1ba74e34ac7350d5))\n* confine reads to regular files in the repo\n([#71](https://github.com/slnc/ifchange/issues/71))\n([a0612da](https://github.com/slnc/ifchange/commit/a0612da03ba690748b5f550b4a320d730a191b00))\n* count changed binary files as changed targets\n([#79](https://github.com/slnc/ifchange/issues/79))\n([2dc9451](https://github.com/slnc/ifchange/commit/2dc945109e8eefb84631f4793e6695bb0c3d1b84))\n* find changed targets behind symbolic links\n([#83](https://github.com/slnc/ifchange/issues/83))\n([f402783](https://github.com/slnc/ifchange/commit/f4027838ae1015ee7fce5c86c1a2bde80b0983e8))\n* require Rust 1.88, which the dependencies need\n([#80](https://github.com/slnc/ifchange/issues/80))\n([4133458](https://github.com/slnc/ifchange/commit/413345812d128dd8cfa8e3dccca3d78754325129))\n\n\n### Performance\n\n* make lint label checks linear\n([#75](https://github.com/slnc/ifchange/issues/75))\n([b0b6107](https://github.com/slnc/ifchange/commit/b0b6107e640d44428adbab503ac39632453d0bbf))\n* parse each scan target once\n([#74](https://github.com/slnc/ifchange/issues/74))\n([2ec0b9b](https://github.com/slnc/ifchange/commit/2ec0b9b039cb0d1146b0a9f92b88b6bdc030b9ce))\n* walk directories in parallel\n([#76](https://github.com/slnc/ifchange/issues/76))\n([bee6f77](https://github.com/slnc/ifchange/commit/bee6f77c0ca0cc9751a2868e8ac194e6ea04ee6e))\n\n---\nThis PR was generated with [Release\nPlease](https://github.com/googleapis/release-please). See\n[documentation](https://github.com/googleapis/release-please#release-please).\n\nCo-authored-by: slnc-renovate-ci[bot] <264827662+slnc-renovate-ci[bot]@users.noreply.github.com>",
          "timestamp": "2027-01-01T23:00:16+01:00",
          "tree_id": "74dc92c6130956296058ab40e04a11c59f492daf",
          "url": "https://github.com/slnc/ifchange/commit/87b1e870105dddceafca02e9d231a4dc1d09ee2a"
        },
        "date": 1798840898932,
        "tool": "cargo",
        "benches": [
          {
            "name": "lint_latency_16kloc_diff",
            "value": 4394631,
            "range": "± 84113",
            "unit": "ns/iter"
          },
          {
            "name": "lint_introduce_1600_guards",
            "value": 4442674,
            "range": "± 37796",
            "unit": "ns/iter"
          }
        ]
      }
    ]
  }
}