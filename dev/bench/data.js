window.BENCHMARK_DATA = {
  "lastUpdate": 1796613257427,
  "repoUrl": "https://github.com/rajyan/dotfiles",
  "entries": {
    "Benchmark": [
      {
        "commit": {
          "author": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "committer": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "distinct": true,
          "id": "2591e647bea95276247629683293e243c622c531",
          "message": "fix: pin CI matrix to ubuntu-26.04 and macos-26\n\nExplicit labels keep benchmark series names stable instead of\nshifting when -latest migrates to a newer image.\n\nGenerated with [Devin](https://devin.ai)\n\nCo-Authored-By: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-07T11:53:31+09:00",
          "tree_id": "a49ec75c5ca65ee7b3a69a2adefd881d509cb7ca",
          "url": "https://github.com/rajyan/dotfiles/commit/2591e647bea95276247629683293e243c622c531"
        },
        "date": 1796612137417,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "zsh load time macos-26",
            "value": "91.4103606875",
            "unit": "millisecond"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "committer": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "distinct": true,
          "id": "2591e647bea95276247629683293e243c622c531",
          "message": "fix: pin CI matrix to ubuntu-26.04 and macos-26\n\nExplicit labels keep benchmark series names stable instead of\nshifting when -latest migrates to a newer image.\n\nGenerated with [Devin](https://devin.ai)\n\nCo-Authored-By: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-07T11:53:31+09:00",
          "tree_id": "a49ec75c5ca65ee7b3a69a2adefd881d509cb7ca",
          "url": "https://github.com/rajyan/dotfiles/commit/2591e647bea95276247629683293e243c622c531"
        },
        "date": 1796612151394,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "zsh load time ubuntu-26.04",
            "value": "90.35480237500002",
            "unit": "millisecond"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "committer": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "distinct": true,
          "id": "083dbe6deb4a9a95d76cc621d5a32fadd4aeca99",
          "message": "fix: install wezterm from nightly releases and harden CI checks\n\nWezTerm stable releases are stale (Feb 2024); switch both platforms to\nthe continuously-rebuilt nightly tag. Linux picks the matching distro\ntarball via /etc/os-release with an Ubuntu24.04 fallback for\nderivatives like Mint. Fix atclone hooks failing on fresh machines\nwhere ~/.local/share/{icons,applications} don't exist yet.\n\nCI: capture init.zsh output and fail on zinit hook errors, plus a\nVerify tools step asserting every installed command resolves.\n\nGenerated with [Devin](https://devin.ai)\n\nCo-Authored-By: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-07T12:09:10+09:00",
          "tree_id": "3f720d2d64a38ca4f36058a580be24bb8541156c",
          "url": "https://github.com/rajyan/dotfiles/commit/083dbe6deb4a9a95d76cc621d5a32fadd4aeca99"
        },
        "date": 1796613078654,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "zsh load time ubuntu-26.04",
            "value": "53.87772531578946",
            "unit": "millisecond"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "committer": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "distinct": true,
          "id": "083dbe6deb4a9a95d76cc621d5a32fadd4aeca99",
          "message": "fix: install wezterm from nightly releases and harden CI checks\n\nWezTerm stable releases are stale (Feb 2024); switch both platforms to\nthe continuously-rebuilt nightly tag. Linux picks the matching distro\ntarball via /etc/os-release with an Ubuntu24.04 fallback for\nderivatives like Mint. Fix atclone hooks failing on fresh machines\nwhere ~/.local/share/{icons,applications} don't exist yet.\n\nCI: capture init.zsh output and fail on zinit hook errors, plus a\nVerify tools step asserting every installed command resolves.\n\nGenerated with [Devin](https://devin.ai)\n\nCo-Authored-By: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-07T12:09:10+09:00",
          "tree_id": "3f720d2d64a38ca4f36058a580be24bb8541156c",
          "url": "https://github.com/rajyan/dotfiles/commit/083dbe6deb4a9a95d76cc621d5a32fadd4aeca99"
        },
        "date": 1796613103769,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "zsh load time macos-26",
            "value": "123.3189663846154",
            "unit": "millisecond"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "committer": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "distinct": true,
          "id": "49ff936d105931dca7a8e1abb57a8ae982150f49",
          "message": "style: load readurl annex with for-syntax\n\nGenerated with [Devin](https://devin.ai)\n\nCo-Authored-By: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-07T12:11:06+09:00",
          "tree_id": "a1a783a29c95ed4318c3aa57d037bc450d031e93",
          "url": "https://github.com/rajyan/dotfiles/commit/49ff936d105931dca7a8e1abb57a8ae982150f49"
        },
        "date": 1796613204709,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "zsh load time ubuntu-26.04",
            "value": "84.37165074285713",
            "unit": "millisecond"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "committer": {
            "email": "38206553+rajyan@users.noreply.github.com",
            "name": "Yohta Kimura",
            "username": "rajyan"
          },
          "distinct": true,
          "id": "49ff936d105931dca7a8e1abb57a8ae982150f49",
          "message": "style: load readurl annex with for-syntax\n\nGenerated with [Devin](https://devin.ai)\n\nCo-Authored-By: Devin <158243242+devin-ai-integration[bot]@users.noreply.github.com>",
          "timestamp": "2026-12-07T12:11:06+09:00",
          "tree_id": "a1a783a29c95ed4318c3aa57d037bc450d031e93",
          "url": "https://github.com/rajyan/dotfiles/commit/49ff936d105931dca7a8e1abb57a8ae982150f49"
        },
        "date": 1796613255606,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "zsh load time macos-26",
            "value": "147.31182923809527",
            "unit": "millisecond"
          }
        ]
      }
    ]
  }
}