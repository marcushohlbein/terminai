2025-10-06T12:01:44.8821392Z Current runner version: '2.328.0'
2025-10-06T12:01:44.8846698Z ##[group]Runner Image Provisioner
2025-10-06T12:01:44.8847443Z Hosted Compute Agent
2025-10-06T12:01:44.8847973Z Version: 20250912.392
2025-10-06T12:01:44.8848635Z Commit: d921fda672a98b64f4f82364647e2f10b2267d0b
2025-10-06T12:01:44.8849327Z Build Date: 2025-09-12T15:23:14Z
2025-10-06T12:01:44.8849874Z ##[endgroup]
2025-10-06T12:01:44.8850677Z ##[group]Operating System
2025-10-06T12:01:44.8851352Z Ubuntu
2025-10-06T12:01:44.8851835Z 24.04.3
2025-10-06T12:01:44.8852360Z LTS
2025-10-06T12:01:44.8852778Z ##[endgroup]
2025-10-06T12:01:44.8853251Z ##[group]Runner Image
2025-10-06T12:01:44.8853812Z Image: ubuntu-24.04
2025-10-06T12:01:44.8854327Z Version: 20250929.60.1
2025-10-06T12:01:44.8855363Z Included Software: https://github.com/actions/runner-images/blob/ubuntu24/20250929.60/images/ubuntu/Ubuntu2404-Readme.md
2025-10-06T12:01:44.8857024Z Image Release: https://github.com/actions/runner-images/releases/tag/ubuntu24%2F20250929.60
2025-10-06T12:01:44.8858035Z ##[endgroup]
2025-10-06T12:01:44.8859265Z ##[group]GITHUB_TOKEN Permissions
2025-10-06T12:01:44.8861610Z Contents: read
2025-10-06T12:01:44.8862183Z Metadata: read
2025-10-06T12:01:44.8862702Z Packages: read
2025-10-06T12:01:44.8863153Z ##[endgroup]
2025-10-06T12:01:44.8865247Z Secret source: Actions
2025-10-06T12:01:44.8865961Z Prepare workflow directory
2025-10-06T12:01:44.9189876Z Prepare all required actions
2025-10-06T12:01:44.9228358Z Getting action download info
2025-10-06T12:01:45.2187500Z Download action repository 'actions/checkout@v4' (SHA:08eba0b27e820071cde6df949e0beb9ba4906955)
2025-10-06T12:01:45.2924138Z Download action repository 'oven-sh/setup-bun@v2' (SHA:735343b667d3e6f658f44d0eca948eb6282f2b76)
2025-10-06T12:01:45.6578527Z Complete job name: test (ubuntu-latest, latest)
2025-10-06T12:01:45.7328454Z ##[group]Run actions/checkout@v4
2025-10-06T12:01:45.7329290Z with:
2025-10-06T12:01:45.7329684Z   repository: marcushohlbein/terminai
2025-10-06T12:01:45.7330361Z   token: ***
2025-10-06T12:01:45.7331016Z   ssh-strict: true
2025-10-06T12:01:45.7331401Z   ssh-user: git
2025-10-06T12:01:45.7331853Z   persist-credentials: true
2025-10-06T12:01:45.7332290Z   clean: true
2025-10-06T12:01:45.7332681Z   sparse-checkout-cone-mode: true
2025-10-06T12:01:45.7333142Z   fetch-depth: 1
2025-10-06T12:01:45.7333514Z   fetch-tags: false
2025-10-06T12:01:45.7333908Z   show-progress: true
2025-10-06T12:01:45.7334304Z   lfs: false
2025-10-06T12:01:45.7334644Z   submodules: false
2025-10-06T12:01:45.7335038Z   set-safe-directory: true
2025-10-06T12:01:45.7335739Z ##[endgroup]
2025-10-06T12:01:45.8371891Z Syncing repository: marcushohlbein/terminai
2025-10-06T12:01:45.8373618Z ##[group]Getting Git version info
2025-10-06T12:01:45.8374312Z Working directory is '/home/runner/work/terminai/terminai'
2025-10-06T12:01:45.8375302Z [command]/usr/bin/git version
2025-10-06T12:01:45.8460030Z git version 2.51.0
2025-10-06T12:01:45.8486346Z ##[endgroup]
2025-10-06T12:01:45.8502368Z Temporarily overriding HOME='/home/runner/work/_temp/9116c2ee-df62-4514-9d19-00d0c32a3290' before making global git config changes
2025-10-06T12:01:45.8504746Z Adding repository directory to the temporary git global config as a safe directory
2025-10-06T12:01:45.8517124Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/terminai/terminai
2025-10-06T12:01:45.8559445Z Deleting the contents of '/home/runner/work/terminai/terminai'
2025-10-06T12:01:45.8564603Z ##[group]Initializing the repository
2025-10-06T12:01:45.8571152Z [command]/usr/bin/git init /home/runner/work/terminai/terminai
2025-10-06T12:01:45.8656341Z hint: Using 'master' as the name for the initial branch. This default branch name
2025-10-06T12:01:45.8657690Z hint: is subject to change. To configure the initial branch name to use in all
2025-10-06T12:01:45.8658757Z hint: of your new repositories, which will suppress this warning, call:
2025-10-06T12:01:45.8659423Z hint:
2025-10-06T12:01:45.8659932Z hint: 	git config --global init.defaultBranch <name>
2025-10-06T12:01:45.8661491Z hint:
2025-10-06T12:01:45.8662073Z hint: Names commonly chosen instead of 'master' are 'main', 'trunk' and
2025-10-06T12:01:45.8663457Z hint: 'development'. The just-created branch can be renamed via this command:
2025-10-06T12:01:45.8664708Z hint:
2025-10-06T12:01:45.8665383Z hint: 	git branch -m <name>
2025-10-06T12:01:45.8666157Z hint:
2025-10-06T12:01:45.8667180Z hint: Disable this message with "git config set advice.defaultBranchName false"
2025-10-06T12:01:45.8668889Z Initialized empty Git repository in /home/runner/work/terminai/terminai/.git/
2025-10-06T12:01:45.8675749Z [command]/usr/bin/git remote add origin https://github.com/marcushohlbein/terminai
2025-10-06T12:01:45.8715402Z ##[endgroup]
2025-10-06T12:01:45.8716571Z ##[group]Disabling automatic garbage collection
2025-10-06T12:01:45.8720248Z [command]/usr/bin/git config --local gc.auto 0
2025-10-06T12:01:45.8749121Z ##[endgroup]
2025-10-06T12:01:45.8749813Z ##[group]Setting up auth
2025-10-06T12:01:45.8759454Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2025-10-06T12:01:45.8795322Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2025-10-06T12:01:45.9143968Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2025-10-06T12:01:45.9178923Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2025-10-06T12:01:45.9433937Z [command]/usr/bin/git config --local http.https://github.com/.extraheader AUTHORIZATION: basic ***
2025-10-06T12:01:45.9480708Z ##[endgroup]
2025-10-06T12:01:45.9481555Z ##[group]Fetching the repository
2025-10-06T12:01:45.9491460Z [command]/usr/bin/git -c protocol.version=2 fetch --no-tags --prune --no-recurse-submodules --depth=1 origin +70e2eb7c4931e877d63f3d841d48dfdc72dfcab1:refs/remotes/origin/main
2025-10-06T12:01:46.1454648Z From https://github.com/marcushohlbein/terminai
2025-10-06T12:01:46.1455902Z  * [new ref]         70e2eb7c4931e877d63f3d841d48dfdc72dfcab1 -> origin/main
2025-10-06T12:01:46.1486488Z ##[endgroup]
2025-10-06T12:01:46.1487292Z ##[group]Determining the checkout info
2025-10-06T12:01:46.1488593Z ##[endgroup]
2025-10-06T12:01:46.1493595Z [command]/usr/bin/git sparse-checkout disable
2025-10-06T12:01:46.1533129Z [command]/usr/bin/git config --local --unset-all extensions.worktreeConfig
2025-10-06T12:01:46.1558982Z ##[group]Checking out the ref
2025-10-06T12:01:46.1562353Z [command]/usr/bin/git checkout --progress --force -B main refs/remotes/origin/main
2025-10-06T12:01:46.1651069Z Switched to a new branch 'main'
2025-10-06T12:01:46.1653977Z branch 'main' set up to track 'origin/main'.
2025-10-06T12:01:46.1659792Z ##[endgroup]
2025-10-06T12:01:46.1693049Z [command]/usr/bin/git log -1 --format=%H
2025-10-06T12:01:46.1714022Z 70e2eb7c4931e877d63f3d841d48dfdc72dfcab1
2025-10-06T12:01:46.1916826Z ##[group]Run oven-sh/setup-bun@v2
2025-10-06T12:01:46.1917342Z with:
2025-10-06T12:01:46.1917686Z   bun-version: latest
2025-10-06T12:01:46.1918078Z   no-cache: false
2025-10-06T12:01:46.1918437Z ##[endgroup]
2025-10-06T12:01:46.3132355Z Downloading a new version of Bun: https://bun.sh/download/latest/linux/x64?avx2=true&profile=false
2025-10-06T12:01:46.8650938Z [command]/usr/bin/unzip -o -q /home/runner/work/_temp/4023f033-7c4c-4ccd-a524-63010482c782.zip
2025-10-06T12:01:47.6485610Z [command]/home/runner/.bun/bin/bun --revision
2025-10-06T12:01:47.6521200Z 1.2.23+cf1367137
2025-10-06T12:01:47.6643463Z ##[group]Run bun install --frozen-lockfile
2025-10-06T12:01:47.6643939Z [36;1mbun install --frozen-lockfile[0m
2025-10-06T12:01:47.6682757Z shell: /usr/bin/bash -e {0}
2025-10-06T12:01:47.6683065Z ##[endgroup]
2025-10-06T12:01:47.6778250Z bun install v1.2.23 (cf136713)
2025-10-06T12:01:47.6811571Z Resolving dependencies
2025-10-06T12:01:48.8143795Z Resolved, downloaded and extracted [10]
2025-10-06T12:01:51.4695518Z 
2025-10-06T12:01:51.4698740Z + @biomejs/biome@2.2.5
2025-10-06T12:01:51.4699625Z + husky@9.1.7
2025-10-06T12:01:51.4704726Z + lint-staged@16.2.3
2025-10-06T12:01:51.4705125Z + turbo@2.5.8
2025-10-06T12:01:51.4705518Z + ultracite@5.5.0
2025-10-06T12:01:51.4705737Z 
2025-10-06T12:01:51.4705918Z 554 packages installed [3.79s]
2025-10-06T12:01:51.4889565Z ##[group]Run bun run check-types
2025-10-06T12:01:51.4890083Z [36;1mbun run check-types[0m
2025-10-06T12:01:51.4937486Z shell: /usr/bin/bash -e {0}
2025-10-06T12:01:51.4937910Z ##[endgroup]
2025-10-06T12:01:51.5020945Z $ turbo check-types
2025-10-06T12:01:51.5472655Z 
2025-10-06T12:01:51.5473053Z Attention:
2025-10-06T12:01:51.5473705Z Turborepo now collects completely anonymous telemetry regarding usage.
2025-10-06T12:01:51.5474559Z This information is used to shape the Turborepo roadmap and prioritize features.
2025-10-06T12:01:51.5475947Z You can learn more, including how to opt-out if you'd not like to participate in this anonymous program, by visiting the following URL:
2025-10-06T12:01:51.5476954Z https://turborepo.com/docs/telemetry
2025-10-06T12:01:51.5477316Z 
2025-10-06T12:01:51.5896123Z • Packages in scope: terminai
2025-10-06T12:01:51.5896762Z • Running check-types in 1 packages
2025-10-06T12:01:51.5973005Z • Remote caching disabled
2025-10-06T12:01:51.5973348Z 
2025-10-06T12:01:51.5973724Z No tasks were executed as part of this run.
2025-10-06T12:01:51.5974161Z 
2025-10-06T12:01:51.5974372Z  Tasks:    0 successful, 0 total
2025-10-06T12:01:51.5974848Z Cached:    0 cached, 0 total
2025-10-06T12:01:51.5975252Z   Time:    32ms 
2025-10-06T12:01:51.5975471Z 
2025-10-06T12:01:51.6751137Z ##[group]Run bun run check
2025-10-06T12:01:51.6751628Z [36;1mbun run check[0m
2025-10-06T12:01:51.6795250Z shell: /usr/bin/bash -e {0}
2025-10-06T12:01:51.6795668Z ##[endgroup]
2025-10-06T12:01:51.6877468Z $ biome check --write .
2025-10-06T12:01:52.4888494Z Checked 68 files in 732ms. No fixes applied.
2025-10-06T12:01:52.4889072Z Found 1 warning.
2025-10-06T12:01:52.4890347Z packages/cli/.cursor/rules/use-bun-instead-of-node-vite-npm-pnpm.mdc internalError/fs ━━━━━━━━━━━━━━
2025-10-06T12:01:52.4891194Z 
2025-10-06T12:01:52.4891337Z   ! Dereferenced symlink.
2025-10-06T12:01:52.4891651Z   
2025-10-06T12:01:52.4892088Z   i Biome encountered a file system entry that is a broken symbolic link.
2025-10-06T12:01:52.4892618Z   
2025-10-06T12:01:52.4892753Z 
2025-10-06T12:01:52.5137509Z ##[group]Run bun test
2025-10-06T12:01:52.5137747Z [36;1mbun test[0m
2025-10-06T12:01:52.5170350Z shell: /usr/bin/bash -e {0}
2025-10-06T12:01:52.5170769Z ##[endgroup]
2025-10-06T12:01:52.5300158Z bun test v1.2.23 (cf136713)
2025-10-06T12:01:52.5361380Z 
2025-10-06T12:01:52.5362401Z ##[group]packages/cli/src/utils/permissions.test.ts:
2025-10-06T12:01:52.6129609Z (pass) loadPermissionConfig > should load valid configuration from global config [2.00ms]
2025-10-06T12:01:52.6130929Z (pass) loadPermissionConfig > should merge global and project configurations
2025-10-06T12:01:52.6146318Z {"level":"WARN","time":1759752112614,"pid":2212,"hostname":"runnervmwhb2z","msg":"⚠️  Invalid permission config in /home/runner/.config/terminai/terminai.json:"}
2025-10-06T12:01:52.6148456Z {"level":"WARN","time":1759752112614,"pid":2212,"hostname":"runnervmwhb2z","msg":"   [/home/runner/.config/terminai/terminai.json] permissions.default: Invalid option: expected one of \"allow\"|\"ask\"|\"deny\""}
2025-10-06T12:01:52.6150954Z {"level":"WARN","time":1759752112614,"pid":2212,"hostname":"runnervmwhb2z","msg":"   [/home/runner/.config/terminai/terminai.json] permissions.allow: Invalid input: expected array, received string"}
2025-10-06T12:01:52.6152902Z {"level":"WARN","time":1759752112614,"pid":2212,"hostname":"runnervmwhb2z","msg":"   Using default configuration. Run 'terminai --help' for config format help."}
2025-10-06T12:01:52.6154309Z (pass) loadPermissionConfig > should handle invalid configuration gracefully [2.00ms]
2025-10-06T12:01:52.6155690Z (pass) loadPermissionConfig > should handle missing configuration files
2025-10-06T12:01:52.6156484Z (pass) loadPermissionConfig > should handle JSON parse errors
2025-10-06T12:01:52.6157261Z (pass) savePermission > should save permission to global config [1.00ms]
2025-10-06T12:01:52.6158089Z (pass) savePermission > should save permission to project config
2025-10-06T12:01:52.6158872Z (pass) savePermission > should not save 'once' permissions
2025-10-06T12:01:52.6160891Z (pass) savePermission > should remove permission from other arrays when saving
2025-10-06T12:01:52.6164730Z (pass) extractBaseCommands > should extract base commands from simple commands [1.00ms]
2025-10-06T12:01:52.6169169Z (pass) extractBaseCommands > should extract base commands from pipeline commands
2025-10-06T12:01:52.6170107Z (pass) extractBaseCommands > should extract base commands from logical operators
2025-10-06T12:01:52.6171189Z (pass) extractBaseCommands > should extract base commands from command separators
2025-10-06T12:01:52.6172055Z (pass) extractBaseCommands > should handle complex command chains
2025-10-06T12:01:52.6172817Z (pass) extractBaseCommands > should handle empty or whitespace commands
2025-10-06T12:01:52.6173614Z (pass) createPermissionPatterns > should create patterns for simple commands
2025-10-06T12:01:52.6174648Z (pass) createPermissionPatterns > should create multiple patterns for pipeline commands
2025-10-06T12:01:52.6175756Z (pass) createPermissionPatterns > should create multiple patterns for logical operators [1.00ms]
2025-10-06T12:01:52.6176682Z (pass) createPermissionPatterns > should handle complex command chains
2025-10-06T12:01:52.6177396Z (pass) createPermissionPatterns > should handle empty commands
2025-10-06T12:01:52.6178374Z (pass) createPermissionPatterns (single command compatibility) > should create correct patterns for simple commands
2025-10-06T12:01:52.6179871Z (pass) createPermissionPatterns (single command compatibility) > should create correct patterns for commands with subcommands (prefix matching)
2025-10-06T12:01:52.6181554Z (pass) createPermissionPatterns (single command compatibility) > should handle commands with multiple arguments (prefix matching)
2025-10-06T12:01:52.6182783Z (pass) createPermissionPatterns (single command compatibility) > should handle empty commands
2025-10-06T12:01:52.6183914Z (pass) createPermissionPatterns (single command compatibility) > should handle commands with only whitespace
2025-10-06T12:01:52.6185159Z (pass) checkPermission > should allow commands in allow list [1.00ms]
2025-10-06T12:01:52.6191415Z (pass) checkPermission > should deny commands in deny list
2025-10-06T12:01:52.6192459Z (pass) checkPermission > should ask for commands in ask list
2025-10-06T12:01:52.6193270Z (pass) checkPermission > should use default behavior for unknown commands
2025-10-06T12:01:52.6199436Z (pass) checkPermission > should prioritize deny over allow [1.00ms]
2025-10-06T12:01:52.6200354Z (pass) storeSessionPermission > should store session permissions
2025-10-06T12:01:52.6205071Z (pass) storeSessionPermission > should not store non-session permissions
2025-10-06T12:01:52.6205785Z (pass) getPermissionConfigHelp > should return help text
2025-10-06T12:01:52.6206490Z (pass) validatePermissionConfig > should validate permission configuration
2025-10-06T12:01:52.6207364Z (pass) validatePermissionConfig > should reject invalid permission configuration
2025-10-06T12:01:52.6207882Z 
2025-10-06T12:01:52.6208393Z ##[endgroup]
2025-10-06T12:01:52.6208570Z 
2025-10-06T12:01:52.6209063Z ##[group]packages/cli/src/components/error-boundary.test.tsx:
2025-10-06T12:01:52.7407061Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.7542545Z (pass) ErrorBoundary - Basic functionality > should render children when no error occurs [16.00ms]
2025-10-06T12:01:52.7546733Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.7881500Z {"level":"ERROR","time":1759752112787,"pid":2212,"hostname":"runnervmwhb2z","msg":"ErrorBoundary caught an error: Test error"}
2025-10-06T12:01:52.7883284Z (pass) ErrorBoundary - Basic functionality > should render error UI when error occurs [34.00ms]
2025-10-06T12:01:52.7887964Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.8023481Z {"level":"ERROR","time":1759752112802,"pid":2212,"hostname":"runnervmwhb2z","msg":"ErrorBoundary caught an error: Test error"}
2025-10-06T12:01:52.8041920Z (pass) ErrorBoundary - Edge cases > should handle multiple children [15.00ms]
2025-10-06T12:01:52.8049411Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.8202178Z {"level":"ERROR","time":1759752112819,"pid":2212,"hostname":"runnervmwhb2z","msg":"ErrorBoundary caught an error: Test error"}
2025-10-06T12:01:52.8231778Z (pass) ErrorBoundary - Edge cases > should handle nested error boundaries [18.00ms]
2025-10-06T12:01:52.8233160Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.8282023Z {"level":"ERROR","time":1759752112823,"pid":2212,"hostname":"runnervmwhb2z","msg":"ErrorBoundary caught an error: Error with stack"}
2025-10-06T12:01:52.8283641Z (pass) ErrorBoundary - Edge cases > should handle error with stack trace [3.00ms]
2025-10-06T12:01:52.8284815Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.8436150Z {"level":"ERROR","time":1759752112843,"pid":2212,"hostname":"runnervmwhb2z","msg":"ErrorBoundary caught an error: String error"}
2025-10-06T12:01:52.8437896Z (pass) ErrorBoundary - Edge cases > should handle non-Error objects [20.00ms]
2025-10-06T12:01:52.8440909Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.8660012Z {"level":"ERROR","time":1759752112865,"pid":2212,"hostname":"runnervmwhb2z","msg":"ErrorBoundary caught an error: Null error"}
2025-10-06T12:01:52.8666784Z (pass) ErrorBoundary - Edge cases > should handle null error [23.00ms]
2025-10-06T12:01:52.8676860Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.8704334Z {"level":"ERROR","time":1759752112870,"pid":2212,"hostname":"runnervmwhb2z","msg":"ErrorBoundary caught an error: Test error"}
2025-10-06T12:01:52.8713652Z (pass) ErrorBoundary - Edge cases > should use custom fallback when provided [3.00ms]
2025-10-06T12:01:52.8714578Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.8728948Z (pass) ErrorBoundaryWrapper > should render children when no error occurs [1.00ms]
2025-10-06T12:01:52.8729898Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.8874444Z {"level":"ERROR","time":1759752112887,"pid":2212,"hostname":"runnervmwhb2z","msg":"ErrorBoundary caught an error: Test error"}
2025-10-06T12:01:52.8876292Z (pass) ErrorBoundaryWrapper > should render error UI when error occurs [16.00ms]
2025-10-06T12:01:52.8896600Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.8897891Z {"level":"ERROR","time":1759752112889,"pid":2212,"hostname":"runnervmwhb2z","msg":"ErrorBoundary caught an error: Test error"}
2025-10-06T12:01:52.8899116Z (pass) ErrorBoundaryWrapper > should use custom fallback when provided [2.00ms]
2025-10-06T12:01:52.8921484Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.8922433Z (pass) SuspenseErrorBoundary > should render children when no error occurs [3.00ms]
2025-10-06T12:01:52.8924457Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.9064591Z {"level":"ERROR","time":1759752112906,"pid":2212,"hostname":"runnervmwhb2z","msg":"ErrorBoundary caught an error: Test error"}
2025-10-06T12:01:52.9066059Z (pass) SuspenseErrorBoundary > should render error UI when error occurs [14.00ms]
2025-10-06T12:01:52.9091394Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.9092968Z {"level":"ERROR","time":1759752112908,"pid":2212,"hostname":"runnervmwhb2z","msg":"ErrorBoundary caught an error: Test error"}
2025-10-06T12:01:52.9094816Z (pass) SuspenseErrorBoundary > should use custom fallback when provided [2.00ms]
2025-10-06T12:01:52.9095937Z The current testing environment is not configured to support act(...)
2025-10-06T12:01:52.9097063Z (pass) ErrorBoundary - Suspense functionality > should handle suspense prop [1.00ms]
2025-10-06T12:01:52.9149595Z 
2025-10-06T12:01:52.9181929Z ##[endgroup]
2025-10-06T12:01:52.9182581Z 
2025-10-06T12:01:52.9183341Z ##[group]packages/cli/src/hooks/use-chat.test.ts:
2025-10-06T12:01:53.0864456Z 
2025-10-06T12:01:53.0896947Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:76:24)
2025-10-06T12:01:53.0909918Z 252 |     throw error;
2025-10-06T12:01:53.0910242Z 253 |   }
2025-10-06T12:01:53.0910694Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.0911333Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.0912111Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.0912622Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.0912997Z                         ^
2025-10-06T12:01:53.0913329Z ReferenceError: document is not defined
2025-10-06T12:01:53.0914466Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.0916434Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.0917905Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:76:24)
2025-10-06T12:01:53.0918773Z (fail) useChat > should initialize with default state [1.00ms]
2025-10-06T12:01:53.0919142Z 
2025-10-06T12:01:53.0925004Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:90:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:89:31)
2025-10-06T12:01:53.0927447Z 252 |     throw error;
2025-10-06T12:01:53.0927693Z 253 |   }
2025-10-06T12:01:53.0928073Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.0928738Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.0929601Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.0930152Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.0930775Z                         ^
2025-10-06T12:01:53.0931039Z ReferenceError: document is not defined
2025-10-06T12:01:53.0931721Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.0933252Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.0934855Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:90:24)
2025-10-06T12:01:53.0936018Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:89:31)
2025-10-06T12:01:53.0937123Z (fail) useChat > should send a message
2025-10-06T12:01:53.0937426Z 
2025-10-06T12:01:53.0943453Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:116:24)
2025-10-06T12:01:53.0947189Z 252 |     throw error;
2025-10-06T12:01:53.0947500Z 253 |   }
2025-10-06T12:01:53.0947926Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.0948602Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.0949424Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.0949982Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.0950410Z                         ^
2025-10-06T12:01:53.0951105Z ReferenceError: document is not defined
2025-10-06T12:01:53.0952362Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.0954413Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.0956058Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:116:24)
2025-10-06T12:01:53.0956923Z (fail) useChat > should not send empty messages
2025-10-06T12:01:53.0957268Z 
2025-10-06T12:01:53.0963622Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:126:24)
2025-10-06T12:01:53.0967346Z 252 |     throw error;
2025-10-06T12:01:53.0967654Z 253 |   }
2025-10-06T12:01:53.0968156Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.0968797Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.0969608Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.0970154Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.0970725Z                         ^
2025-10-06T12:01:53.0971102Z ReferenceError: document is not defined
2025-10-06T12:01:53.0972307Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.0974195Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.0975737Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:126:24)
2025-10-06T12:01:53.0976633Z (fail) useChat > should not send whitespace-only messages
2025-10-06T12:01:53.0977029Z 
2025-10-06T12:01:53.0982998Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:136:24)
2025-10-06T12:01:53.0986982Z 252 |     throw error;
2025-10-06T12:01:53.0987309Z 253 |   }
2025-10-06T12:01:53.0987611Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.0988265Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.0989106Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.0989646Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.0990054Z                         ^
2025-10-06T12:01:53.0990409Z ReferenceError: document is not defined
2025-10-06T12:01:53.0991791Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.0993844Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.0995480Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:136:24)
2025-10-06T12:01:53.0996388Z (fail) useChat > should execute bash command [1.00ms]
2025-10-06T12:01:53.0996750Z 
2025-10-06T12:01:53.1002663Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:147:24)
2025-10-06T12:01:53.1006345Z 252 |     throw error;
2025-10-06T12:01:53.1006659Z 253 |   }
2025-10-06T12:01:53.1006937Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1007613Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1008456Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1008992Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1009378Z                         ^
2025-10-06T12:01:53.1009738Z ReferenceError: document is not defined
2025-10-06T12:01:53.1011180Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1013439Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1015039Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:147:24)
2025-10-06T12:01:53.1015836Z (fail) useChat > should set bash mode
2025-10-06T12:01:53.1016130Z 
2025-10-06T12:01:53.1022228Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:163:24)
2025-10-06T12:01:53.1025985Z 252 |     throw error;
2025-10-06T12:01:53.1026319Z 253 |   }
2025-10-06T12:01:53.1026616Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1027307Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1028143Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1028698Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1029113Z                         ^
2025-10-06T12:01:53.1029476Z ReferenceError: document is not defined
2025-10-06T12:01:53.1030899Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1033182Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1034784Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:163:24)
2025-10-06T12:01:53.1035614Z (fail) useChat > should stop command
2025-10-06T12:01:53.1035931Z 
2025-10-06T12:01:53.1042160Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:174:24)
2025-10-06T12:01:53.1046015Z 252 |     throw error;
2025-10-06T12:01:53.1046329Z 253 |   }
2025-10-06T12:01:53.1046610Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1047284Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1048137Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1048710Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1049100Z                         ^
2025-10-06T12:01:53.1049456Z ReferenceError: document is not defined
2025-10-06T12:01:53.1050896Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1052930Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1054515Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:174:24)
2025-10-06T12:01:53.1055365Z (fail) useChat > should stop message response
2025-10-06T12:01:53.1055698Z 
2025-10-06T12:01:53.1063267Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:184:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:183:41)
2025-10-06T12:01:53.1067837Z 252 |     throw error;
2025-10-06T12:01:53.1068135Z 253 |   }
2025-10-06T12:01:53.1068413Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1069093Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1069945Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1070674Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1071083Z                         ^
2025-10-06T12:01:53.1071459Z ReferenceError: document is not defined
2025-10-06T12:01:53.1072759Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1074812Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1076441Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:184:24)
2025-10-06T12:01:53.1077639Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:183:41)
2025-10-06T12:01:53.1078789Z (fail) useChat > should handle multiple messages
2025-10-06T12:01:53.1079149Z 
2025-10-06T12:01:53.1086680Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:212:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:211:39)
2025-10-06T12:01:53.1091269Z 252 |     throw error;
2025-10-06T12:01:53.1091601Z 253 |   }
2025-10-06T12:01:53.1091873Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1092541Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1093398Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1093966Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1094368Z                         ^
2025-10-06T12:01:53.1094739Z ReferenceError: document is not defined
2025-10-06T12:01:53.1095958Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1098063Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1099743Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:212:24)
2025-10-06T12:01:53.1101103Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:211:39)
2025-10-06T12:01:53.1101983Z (fail) useChat > should maintain message order
2025-10-06T12:01:53.1102322Z 
2025-10-06T12:01:53.1109802Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:245:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:244:54)
2025-10-06T12:01:53.1114399Z 252 |     throw error;
2025-10-06T12:01:53.1114722Z 253 |   }
2025-10-06T12:01:53.1115016Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1115715Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1116563Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1117143Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1117560Z                         ^
2025-10-06T12:01:53.1117931Z ReferenceError: document is not defined
2025-10-06T12:01:53.1119189Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1121439Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1123033Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:245:24)
2025-10-06T12:01:53.1124238Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:244:54)
2025-10-06T12:01:53.1125221Z (fail) useChat > should handle special characters in messages [1.00ms]
2025-10-06T12:01:53.1125921Z 
2025-10-06T12:01:53.1133031Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:263:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:262:37)
2025-10-06T12:01:53.1137461Z 252 |     throw error;
2025-10-06T12:01:53.1137779Z 253 |   }
2025-10-06T12:01:53.1138053Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1138720Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1139562Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1140118Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1140715Z                         ^
2025-10-06T12:01:53.1141102Z ReferenceError: document is not defined
2025-10-06T12:01:53.1142357Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1144434Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1146074Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:263:24)
2025-10-06T12:01:53.1147247Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-chat.test.ts:262:37)
2025-10-06T12:01:53.1148094Z (fail) useChat > should handle long messages
2025-10-06T12:01:53.1148433Z 
2025-10-06T12:01:53.1148935Z ##[endgroup]
2025-10-06T12:01:53.1149116Z 
2025-10-06T12:01:53.1149586Z ##[group]packages/cli/src/hooks/use-input.test.ts:
2025-10-06T12:01:53.1551507Z 
2025-10-06T12:01:53.1556450Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:70:24)
2025-10-06T12:01:53.1559830Z 252 |     throw error;
2025-10-06T12:01:53.1560132Z 253 |   }
2025-10-06T12:01:53.1560400Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1561281Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1562070Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1562581Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1562905Z                         ^
2025-10-06T12:01:53.1563273Z ReferenceError: document is not defined
2025-10-06T12:01:53.1564493Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1566293Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1567796Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:70:24)
2025-10-06T12:01:53.1568669Z (fail) useInput > should initialize with default state [1.00ms]
2025-10-06T12:01:53.1569059Z 
2025-10-06T12:01:53.1574617Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:77:24)
2025-10-06T12:01:53.1578425Z 252 |     throw error;
2025-10-06T12:01:53.1578715Z 253 |   }
2025-10-06T12:01:53.1578975Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1579609Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1580410Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1581080Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1581462Z                         ^
2025-10-06T12:01:53.1581745Z ReferenceError: document is not defined
2025-10-06T12:01:53.1582884Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1584827Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1586317Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:77:24)
2025-10-06T12:01:53.1587088Z (fail) useInput > should process key input
2025-10-06T12:01:53.1587387Z 
2025-10-06T12:01:53.1592633Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:87:24)
2025-10-06T12:01:53.1596090Z 252 |     throw error;
2025-10-06T12:01:53.1596395Z 253 |   }
2025-10-06T12:01:53.1596654Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1597288Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1598059Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1598565Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1598942Z                         ^
2025-10-06T12:01:53.1599494Z ReferenceError: document is not defined
2025-10-06T12:01:53.1600804Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1602702Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1604255Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:87:24)
2025-10-06T12:01:53.1605040Z (fail) useInput > should handle backspace
2025-10-06T12:01:53.1605327Z 
2025-10-06T12:01:53.1610916Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:107:24)
2025-10-06T12:01:53.1614373Z 252 |     throw error;
2025-10-06T12:01:53.1614692Z 253 |   }
2025-10-06T12:01:53.1614952Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1615581Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1616356Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1617144Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1617513Z                         ^
2025-10-06T12:01:53.1617866Z ReferenceError: document is not defined
2025-10-06T12:01:53.1619001Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1621031Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1622544Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:107:24)
2025-10-06T12:01:53.1623326Z (fail) useInput > should clear input
2025-10-06T12:01:53.1623601Z 
2025-10-06T12:01:53.1628768Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:118:24)
2025-10-06T12:01:53.1631087Z 252 |     throw error;
2025-10-06T12:01:53.1631267Z 253 |   }
2025-10-06T12:01:53.1631429Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1631805Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1632265Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1632674Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1633079Z                         ^
2025-10-06T12:01:53.1633440Z ReferenceError: document is not defined
2025-10-06T12:01:53.1636533Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1637996Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1638957Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:118:24)
2025-10-06T12:01:53.1639401Z (fail) useInput > should set value
2025-10-06T12:01:53.1639728Z 
2025-10-06T12:01:53.1644888Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:128:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:127:45)
2025-10-06T12:01:53.1647437Z 252 |     throw error;
2025-10-06T12:01:53.1647626Z 253 |   }
2025-10-06T12:01:53.1647788Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1648169Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1648629Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1648938Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1649157Z                         ^
2025-10-06T12:01:53.1649365Z ReferenceError: document is not defined
2025-10-06T12:01:53.1650030Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1651320Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1652386Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:128:24)
2025-10-06T12:01:53.1653008Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:127:45)
2025-10-06T12:01:53.1653479Z (fail) useInput > should handle submit with enter key
2025-10-06T12:01:53.1653676Z 
2025-10-06T12:01:53.1658552Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:153:24)
2025-10-06T12:01:53.1661726Z 252 |     throw error;
2025-10-06T12:01:53.1662024Z 253 |   }
2025-10-06T12:01:53.1662294Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1662840Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1663554Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1664079Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1664342Z                         ^
2025-10-06T12:01:53.1664578Z ReferenceError: document is not defined
2025-10-06T12:01:53.1665716Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1667207Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1668229Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:153:24)
2025-10-06T12:01:53.1668699Z (fail) useInput > should not submit empty input
2025-10-06T12:01:53.1668888Z 
2025-10-06T12:01:53.1672385Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:163:24)
2025-10-06T12:01:53.1674453Z 252 |     throw error;
2025-10-06T12:01:53.1674630Z 253 |   }
2025-10-06T12:01:53.1674794Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1675163Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1675620Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1675915Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1676148Z                         ^
2025-10-06T12:01:53.1676357Z ReferenceError: document is not defined
2025-10-06T12:01:53.1677010Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1678733Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1680175Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:163:24)
2025-10-06T12:01:53.1680888Z (fail) useInput > should handle bash mode toggle with ! key
2025-10-06T12:01:53.1681111Z 
2025-10-06T12:01:53.1684287Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:173:24)
2025-10-06T12:01:53.1686513Z 252 |     throw error;
2025-10-06T12:01:53.1686698Z 253 |   }
2025-10-06T12:01:53.1686858Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1687238Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1687693Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1687997Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1688220Z                         ^
2025-10-06T12:01:53.1688427Z ReferenceError: document is not defined
2025-10-06T12:01:53.1689393Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1691266Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1692428Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:173:24)
2025-10-06T12:01:53.1693355Z (fail) useInput > should switch to bash mode when ! is typed with existing text
2025-10-06T12:01:53.1693654Z 
2025-10-06T12:01:53.1698622Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:187:24)
2025-10-06T12:01:53.1701776Z 252 |     throw error;
2025-10-06T12:01:53.1702065Z 253 |   }
2025-10-06T12:01:53.1702325Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1702829Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1703611Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1704178Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1704865Z                         ^
2025-10-06T12:01:53.1705240Z ReferenceError: document is not defined
2025-10-06T12:01:53.1706413Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1708309Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1709870Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:187:24)
2025-10-06T12:01:53.1710954Z (fail) useInput > should handle clear screen with Ctrl+L [1.00ms]
2025-10-06T12:01:53.1711356Z 
2025-10-06T12:01:53.1716355Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:197:24)
2025-10-06T12:01:53.1719438Z 252 |     throw error;
2025-10-06T12:01:53.1719757Z 253 |   }
2025-10-06T12:01:53.1720039Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1720812Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1721683Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1722220Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1722597Z                         ^
2025-10-06T12:01:53.1722935Z ReferenceError: document is not defined
2025-10-06T12:01:53.1723652Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1724728Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1725588Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:197:24)
2025-10-06T12:01:53.1726092Z (fail) useInput > should handle delete character with Ctrl+D
2025-10-06T12:01:53.1726791Z 
2025-10-06T12:01:53.1731112Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:221:24)
2025-10-06T12:01:53.1733684Z 252 |     throw error;
2025-10-06T12:01:53.1733878Z 253 |   }
2025-10-06T12:01:53.1734039Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1734413Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1734868Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1735174Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1735396Z                         ^
2025-10-06T12:01:53.1735607Z ReferenceError: document is not defined
2025-10-06T12:01:53.1736270Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1737335Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1738366Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:221:24)
2025-10-06T12:01:53.1738873Z (fail) useInput > should handle stop command with Ctrl+C
2025-10-06T12:01:53.1739087Z 
2025-10-06T12:01:53.1742838Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:232:24)
2025-10-06T12:01:53.1745823Z 252 |     throw error;
2025-10-06T12:01:53.1746116Z 253 |   }
2025-10-06T12:01:53.1746387Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1746998Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1747770Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1748172Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1748437Z                         ^
2025-10-06T12:01:53.1748787Z ReferenceError: document is not defined
2025-10-06T12:01:53.1749787Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1751518Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1753093Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:232:24)
2025-10-06T12:01:53.1753801Z (fail) useInput > should handle Ctrl+C when bash is executing
2025-10-06T12:01:53.1754173Z 
2025-10-06T12:01:53.1758452Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:246:24)
2025-10-06T12:01:53.1761290Z 252 |     throw error;
2025-10-06T12:01:53.1761477Z 253 |   }
2025-10-06T12:01:53.1761633Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1762001Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1762458Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1762761Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1762979Z                         ^
2025-10-06T12:01:53.1763189Z ReferenceError: document is not defined
2025-10-06T12:01:53.1763836Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1764892Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1765740Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:246:24)
2025-10-06T12:01:53.1766281Z (fail) useInput > should allow typing during bash execution but block submission
2025-10-06T12:01:53.1766563Z 
2025-10-06T12:01:53.1769783Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:268:24)
2025-10-06T12:01:53.1771854Z 252 |     throw error;
2025-10-06T12:01:53.1772110Z 253 |   }
2025-10-06T12:01:53.1772383Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1773017Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1773833Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1774367Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1774768Z                         ^
2025-10-06T12:01:53.1775095Z ReferenceError: document is not defined
2025-10-06T12:01:53.1775754Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1776833Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1777688Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:268:24)
2025-10-06T12:01:53.1778155Z (fail) useInput > should handle special characters
2025-10-06T12:01:53.1778347Z 
2025-10-06T12:01:53.1781800Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:281:24)
2025-10-06T12:01:53.1784029Z 252 |     throw error;
2025-10-06T12:01:53.1784212Z 253 |   }
2025-10-06T12:01:53.1784380Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1784768Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1785353Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1785877Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1786246Z                         ^
2025-10-06T12:01:53.1786585Z ReferenceError: document is not defined
2025-10-06T12:01:53.1787708Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1789563Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1791221Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:281:24)
2025-10-06T12:01:53.1792087Z (fail) useInput > should handle Option+Left for word navigation
2025-10-06T12:01:53.1792477Z 
2025-10-06T12:01:53.1796435Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:310:24)
2025-10-06T12:01:53.1798420Z 252 |     throw error;
2025-10-06T12:01:53.1798599Z 253 |   }
2025-10-06T12:01:53.1798755Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1799125Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1799583Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1799880Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1800106Z                         ^
2025-10-06T12:01:53.1800309Z ReferenceError: document is not defined
2025-10-06T12:01:53.1801269Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1802353Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1803449Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:310:24)
2025-10-06T12:01:53.1804428Z (fail) useInput > should handle Option+Right for word navigation
2025-10-06T12:01:53.1804827Z 
2025-10-06T12:01:53.1808315Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:343:24)
2025-10-06T12:01:53.1810337Z 252 |     throw error;
2025-10-06T12:01:53.1810647Z 253 |   }
2025-10-06T12:01:53.1810817Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1811182Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1811635Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1811944Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1812344Z                         ^
2025-10-06T12:01:53.1812558Z ReferenceError: document is not defined
2025-10-06T12:01:53.1813220Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1814290Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1815159Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:343:24)
2025-10-06T12:01:53.1815678Z (fail) useInput > should handle Ctrl+Left for word navigation [1.00ms]
2025-10-06T12:01:53.1815922Z 
2025-10-06T12:01:53.1819025Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:370:24)
2025-10-06T12:01:53.1821063Z 252 |     throw error;
2025-10-06T12:01:53.1821252Z 253 |   }
2025-10-06T12:01:53.1821412Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1821780Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1822434Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1822750Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1822978Z                         ^
2025-10-06T12:01:53.1823179Z ReferenceError: document is not defined
2025-10-06T12:01:53.1823834Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1824891Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1825734Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:370:24)
2025-10-06T12:01:53.1826248Z (fail) useInput > should handle backspace with different key formats
2025-10-06T12:01:53.1826620Z 
2025-10-06T12:01:53.1829719Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:401:24)
2025-10-06T12:01:53.1831804Z 252 |     throw error;
2025-10-06T12:01:53.1831978Z 253 |   }
2025-10-06T12:01:53.1832141Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1832503Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1832961Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1833255Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1833485Z                         ^
2025-10-06T12:01:53.1833693Z ReferenceError: document is not defined
2025-10-06T12:01:53.1834342Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1835406Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1836247Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:401:24)
2025-10-06T12:01:53.1836832Z (fail) useInput > should handle long input
2025-10-06T12:01:53.1837005Z 
2025-10-06T12:01:53.1840088Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:414:24)
2025-10-06T12:01:53.1842138Z 252 |     throw error;
2025-10-06T12:01:53.1842316Z 253 |   }
2025-10-06T12:01:53.1842474Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1842837Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1843293Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1843593Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1843820Z                         ^
2025-10-06T12:01:53.1844018Z ReferenceError: document is not defined
2025-10-06T12:01:53.1844676Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1845727Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1846575Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:414:24)
2025-10-06T12:01:53.1847042Z (fail) useInput > should handle input with newlines
2025-10-06T12:01:53.1847237Z 
2025-10-06T12:01:53.1850284Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:425:24)
2025-10-06T12:01:53.1852287Z 252 |     throw error;
2025-10-06T12:01:53.1852460Z 253 |   }
2025-10-06T12:01:53.1852748Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1853114Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1853573Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1853871Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1854086Z                         ^
2025-10-06T12:01:53.1854294Z ReferenceError: document is not defined
2025-10-06T12:01:53.1854933Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1855989Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1856830Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:425:24)
2025-10-06T12:01:53.1857289Z (fail) useInput > should handle disabled state
2025-10-06T12:01:53.1857471Z 
2025-10-06T12:01:53.1860611Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:436:24)
2025-10-06T12:01:53.1862666Z 252 |     throw error;
2025-10-06T12:01:53.1862847Z 253 |   }
2025-10-06T12:01:53.1863001Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1863361Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1863806Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1864102Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1864331Z                         ^
2025-10-06T12:01:53.1864529Z ReferenceError: document is not defined
2025-10-06T12:01:53.1865177Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1866224Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1867079Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:436:24)
2025-10-06T12:01:53.1867539Z (fail) useInput > should handle unfocused state
2025-10-06T12:01:53.1867721Z 
2025-10-06T12:01:53.1870871Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:447:26)
2025-10-06T12:01:53.1872793Z 252 |     throw error;
2025-10-06T12:01:53.1872968Z 253 |   }
2025-10-06T12:01:53.1873129Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1873492Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1873949Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1874245Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1874470Z                         ^
2025-10-06T12:01:53.1874676Z ReferenceError: document is not defined
2025-10-06T12:01:53.1875327Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1876511Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1877366Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:447:26)
2025-10-06T12:01:53.1877927Z (fail) useInput > Ctrl key combinations > should handle Ctrl+W (delete word backward)
2025-10-06T12:01:53.1878216Z 
2025-10-06T12:01:53.1881354Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:463:26)
2025-10-06T12:01:53.1883288Z 252 |     throw error;
2025-10-06T12:01:53.1883472Z 253 |   }
2025-10-06T12:01:53.1883633Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1884002Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1884453Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1884758Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1884976Z                         ^
2025-10-06T12:01:53.1885181Z ReferenceError: document is not defined
2025-10-06T12:01:53.1885959Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1887011Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1887858Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:463:26)
2025-10-06T12:01:53.1888435Z (fail) useInput > Ctrl key combinations > should handle Ctrl+K (kill line from cursor to end)
2025-10-06T12:01:53.1888749Z 
2025-10-06T12:01:53.1891908Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:484:26)
2025-10-06T12:01:53.1893819Z 252 |     throw error;
2025-10-06T12:01:53.1893996Z 253 |   }
2025-10-06T12:01:53.1894156Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1894516Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1894966Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1895258Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1895482Z                         ^
2025-10-06T12:01:53.1895680Z ReferenceError: document is not defined
2025-10-06T12:01:53.1896326Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1897371Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1898214Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:484:26)
2025-10-06T12:01:53.1898810Z (fail) useInput > Ctrl key combinations > should handle Ctrl+U (kill line from beginning to cursor)
2025-10-06T12:01:53.1899135Z 
2025-10-06T12:01:53.1902418Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:505:26)
2025-10-06T12:01:53.1904376Z 252 |     throw error;
2025-10-06T12:01:53.1904552Z 253 |   }
2025-10-06T12:01:53.1904714Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1905077Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1905523Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1905821Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1906037Z                         ^
2025-10-06T12:01:53.1906240Z ReferenceError: document is not defined
2025-10-06T12:01:53.1906886Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1907938Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1908779Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:505:26)
2025-10-06T12:01:53.1909470Z (fail) useInput > Ctrl key combinations > should handle Ctrl+E (move to end of line) [1.00ms]
2025-10-06T12:01:53.1909781Z 
2025-10-06T12:01:53.1913180Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:522:26)
2025-10-06T12:01:53.1915148Z 252 |     throw error;
2025-10-06T12:01:53.1915324Z 253 |   }
2025-10-06T12:01:53.1915621Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1937664Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1938140Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1938450Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1938690Z                         ^
2025-10-06T12:01:53.1938895Z ReferenceError: document is not defined
2025-10-06T12:01:53.1939574Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1940773Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1941658Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:522:26)
2025-10-06T12:01:53.1942206Z (fail) useInput > Ctrl key combinations > should handle Ctrl+B (move cursor left)
2025-10-06T12:01:53.1942478Z 
2025-10-06T12:01:53.1945667Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:542:26)
2025-10-06T12:01:53.1947683Z 252 |     throw error;
2025-10-06T12:01:53.1947864Z 253 |   }
2025-10-06T12:01:53.1948207Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1948601Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1949068Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1949382Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1949606Z                         ^
2025-10-06T12:01:53.1949812Z ReferenceError: document is not defined
2025-10-06T12:01:53.1950469Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1951658Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1952516Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:542:26)
2025-10-06T12:01:53.1953068Z (fail) useInput > Ctrl key combinations > should handle Ctrl+F (move cursor right)
2025-10-06T12:01:53.1953347Z 
2025-10-06T12:01:53.1956436Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:559:26)
2025-10-06T12:01:53.1958495Z 252 |     throw error;
2025-10-06T12:01:53.1958675Z 253 |   }
2025-10-06T12:01:53.1958833Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1959201Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1959652Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1959958Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1960204Z                         ^
2025-10-06T12:01:53.1960408Z ReferenceError: document is not defined
2025-10-06T12:01:53.1961169Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1962211Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1963489Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:559:26)
2025-10-06T12:01:53.1964133Z (fail) useInput > Ctrl key combinations > should handle Ctrl+H (backspace)
2025-10-06T12:01:53.1964579Z 
2025-10-06T12:01:53.1968044Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:579:26)
2025-10-06T12:01:53.1970024Z 252 |     throw error;
2025-10-06T12:01:53.1970199Z 253 |   }
2025-10-06T12:01:53.1970366Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1970862Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1971326Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1971626Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1971845Z                         ^
2025-10-06T12:01:53.1972048Z ReferenceError: document is not defined
2025-10-06T12:01:53.1972855Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1973933Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1974782Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:579:26)
2025-10-06T12:01:53.1975342Z (fail) useInput > Ctrl key combinations > should handle Ctrl+P (history up)
2025-10-06T12:01:53.1975605Z 
2025-10-06T12:01:53.1978733Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:589:26)
2025-10-06T12:01:53.1980772Z 252 |     throw error;
2025-10-06T12:01:53.1980953Z 253 |   }
2025-10-06T12:01:53.1981115Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1981481Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1981936Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1982236Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1982461Z                         ^
2025-10-06T12:01:53.1982663Z ReferenceError: document is not defined
2025-10-06T12:01:53.1983454Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1984502Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1985363Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:589:26)
2025-10-06T12:01:53.1985899Z (fail) useInput > Ctrl key combinations > should handle Ctrl+N (history down)
2025-10-06T12:01:53.1986159Z 
2025-10-06T12:01:53.1989210Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:601:26)
2025-10-06T12:01:53.1991233Z 252 |     throw error;
2025-10-06T12:01:53.1991410Z 253 |   }
2025-10-06T12:01:53.1991572Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.1991927Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.1992385Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.1992678Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.1992904Z                         ^
2025-10-06T12:01:53.1993109Z ReferenceError: document is not defined
2025-10-06T12:01:53.1993756Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.1994818Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.1995664Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:601:26)
2025-10-06T12:01:53.1996223Z (fail) useInput > Word navigation tests > should handle Meta+Left for word navigation
2025-10-06T12:01:53.1996506Z 
2025-10-06T12:01:53.1999700Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:622:26)
2025-10-06T12:01:53.2001743Z 252 |     throw error;
2025-10-06T12:01:53.2001924Z 253 |   }
2025-10-06T12:01:53.2002085Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2002451Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2002897Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2003195Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2003413Z                         ^
2025-10-06T12:01:53.2003620Z ReferenceError: document is not defined
2025-10-06T12:01:53.2004303Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2005352Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2006199Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:622:26)
2025-10-06T12:01:53.2006880Z (fail) useInput > Word navigation tests > should handle Meta+Right for word navigation
2025-10-06T12:01:53.2007173Z 
2025-10-06T12:01:53.2010217Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:642:26)
2025-10-06T12:01:53.2012237Z 252 |     throw error;
2025-10-06T12:01:53.2012408Z 253 |   }
2025-10-06T12:01:53.2012570Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2012927Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2013384Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2013690Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2013918Z                         ^
2025-10-06T12:01:53.2014118Z ReferenceError: document is not defined
2025-10-06T12:01:53.2014763Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2015829Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2016667Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:642:26)
2025-10-06T12:01:53.2017223Z (fail) useInput > Word navigation tests > should handle Ctrl+Left for word navigation
2025-10-06T12:01:53.2017503Z 
2025-10-06T12:01:53.2020618Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:663:26)
2025-10-06T12:01:53.2022515Z 252 |     throw error;
2025-10-06T12:01:53.2022689Z 253 |   }
2025-10-06T12:01:53.2022970Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2023338Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2024001Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2024314Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2024530Z                         ^
2025-10-06T12:01:53.2024742Z ReferenceError: document is not defined
2025-10-06T12:01:53.2025387Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2026436Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2027278Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:663:26)
2025-10-06T12:01:53.2027872Z (fail) useInput > Word navigation tests > should handle Ctrl+Right for word navigation [1.00ms]
2025-10-06T12:01:53.2028188Z 
2025-10-06T12:01:53.2031381Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:683:26)
2025-10-06T12:01:53.2033524Z 252 |     throw error;
2025-10-06T12:01:53.2033701Z 253 |   }
2025-10-06T12:01:53.2033861Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2034220Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2034679Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2034977Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2035203Z                         ^
2025-10-06T12:01:53.2035404Z ReferenceError: document is not defined
2025-10-06T12:01:53.2036051Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2037112Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2037964Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:683:26)
2025-10-06T12:01:53.2038540Z (fail) useInput > Word navigation tests > should handle Meta+B for word navigation backward
2025-10-06T12:01:53.2038842Z 
2025-10-06T12:01:53.2041990Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:701:26)
2025-10-06T12:01:53.2043904Z 252 |     throw error;
2025-10-06T12:01:53.2044083Z 253 |   }
2025-10-06T12:01:53.2044239Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2044605Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2045073Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2045382Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2045601Z                         ^
2025-10-06T12:01:53.2045811Z ReferenceError: document is not defined
2025-10-06T12:01:53.2046582Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2047660Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2048504Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:701:26)
2025-10-06T12:01:53.2049072Z (fail) useInput > Word navigation tests > should handle Meta+F for word navigation forward
2025-10-06T12:01:53.2049382Z 
2025-10-06T12:01:53.2052531Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:720:26)
2025-10-06T12:01:53.2054438Z 252 |     throw error;
2025-10-06T12:01:53.2054618Z 253 |   }
2025-10-06T12:01:53.2054778Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2055133Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2055582Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2055876Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2056099Z                         ^
2025-10-06T12:01:53.2056426Z ReferenceError: document is not defined
2025-10-06T12:01:53.2057073Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2058129Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2058972Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:720:26)
2025-10-06T12:01:53.2059544Z (fail) useInput > History navigation tests > should handle Up arrow for history navigation
2025-10-06T12:01:53.2059844Z 
2025-10-06T12:01:53.2062991Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:730:26)
2025-10-06T12:01:53.2064894Z 252 |     throw error;
2025-10-06T12:01:53.2065063Z 253 |   }
2025-10-06T12:01:53.2065221Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2065586Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2066029Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2066328Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2066543Z                         ^
2025-10-06T12:01:53.2066744Z ReferenceError: document is not defined
2025-10-06T12:01:53.2067383Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2068438Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2069278Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:730:26)
2025-10-06T12:01:53.2069847Z (fail) useInput > History navigation tests > should handle Down arrow for history navigation
2025-10-06T12:01:53.2070280Z 
2025-10-06T12:01:53.2073425Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:742:26)
2025-10-06T12:01:53.2075336Z 252 |     throw error;
2025-10-06T12:01:53.2075509Z 253 |   }
2025-10-06T12:01:53.2075669Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2076035Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2076494Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2076790Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2077017Z                         ^
2025-10-06T12:01:53.2077220Z ReferenceError: document is not defined
2025-10-06T12:01:53.2077870Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2078919Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2079761Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:742:26)
2025-10-06T12:01:53.2080452Z (fail) useInput > Word deletion tests > should handle Ctrl+Backspace for word deletion
2025-10-06T12:01:53.2081160Z 
2025-10-06T12:01:53.2084567Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:761:26)
2025-10-06T12:01:53.2086589Z 252 |     throw error;
2025-10-06T12:01:53.2086762Z 253 |   }
2025-10-06T12:01:53.2086924Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2087289Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2087751Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2088048Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2088270Z                         ^
2025-10-06T12:01:53.2088473Z ReferenceError: document is not defined
2025-10-06T12:01:53.2089120Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2090183Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2091175Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:761:26)
2025-10-06T12:01:53.2091744Z (fail) useInput > Word deletion tests > should handle Ctrl+Delete for forward word deletion
2025-10-06T12:01:53.2092050Z 
2025-10-06T12:01:53.2095141Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:784:26)
2025-10-06T12:01:53.2097223Z 252 |     throw error;
2025-10-06T12:01:53.2097422Z 253 |   }
2025-10-06T12:01:53.2097579Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2097948Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2098403Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2098699Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2098926Z                         ^
2025-10-06T12:01:53.2099125Z ReferenceError: document is not defined
2025-10-06T12:01:53.2099785Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2100949Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2101811Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:784:26)
2025-10-06T12:01:53.2102402Z (fail) useInput > Line deletion tests > should handle Meta+Backspace for complete line deletion
2025-10-06T12:01:53.2102712Z 
2025-10-06T12:01:53.2105771Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:803:26)
2025-10-06T12:01:53.2107822Z 252 |     throw error;
2025-10-06T12:01:53.2107994Z 253 |   }
2025-10-06T12:01:53.2108156Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2108514Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2108972Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2109268Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2109485Z                         ^
2025-10-06T12:01:53.2109690Z ReferenceError: document is not defined
2025-10-06T12:01:53.2110327Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2111489Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2112530Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:803:26)
2025-10-06T12:01:53.2113101Z (fail) useInput > Line deletion tests > should handle Meta+Delete for complete line deletion
2025-10-06T12:01:53.2113405Z 
2025-10-06T12:01:53.2116502Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:822:26)
2025-10-06T12:01:53.2118430Z 252 |     throw error;
2025-10-06T12:01:53.2118613Z 253 |   }
2025-10-06T12:01:53.2118767Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2119139Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2119590Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2119882Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2120103Z                         ^
2025-10-06T12:01:53.2120302Z ReferenceError: document is not defined
2025-10-06T12:01:53.2121231Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2122284Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2123483Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:822:26)
2025-10-06T12:01:53.2124206Z (fail) useInput > Line deletion tests > should handle Ctrl+Shift+Backspace for complete line deletion [1.00ms]
2025-10-06T12:01:53.2124859Z 
2025-10-06T12:01:53.2128232Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:845:26)
2025-10-06T12:01:53.2130224Z 252 |     throw error;
2025-10-06T12:01:53.2130397Z 253 |   }
2025-10-06T12:01:53.2130684Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2131051Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2131506Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2131970Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2132189Z                         ^
2025-10-06T12:01:53.2132397Z ReferenceError: document is not defined
2025-10-06T12:01:53.2133045Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2134114Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2134982Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:845:26)
2025-10-06T12:01:53.2135576Z (fail) useInput > Special key sequence tests > should handle \x01 (Ctrl+A) for home navigation
2025-10-06T12:01:53.2135888Z 
2025-10-06T12:01:53.2138994Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:863:26)
2025-10-06T12:01:53.2141015Z 252 |     throw error;
2025-10-06T12:01:53.2141192Z 253 |   }
2025-10-06T12:01:53.2141350Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2141710Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2142158Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2142453Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2142675Z                         ^
2025-10-06T12:01:53.2142875Z ReferenceError: document is not defined
2025-10-06T12:01:53.2143525Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2144589Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2145445Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:863:26)
2025-10-06T12:01:53.2146160Z (fail) useInput > Special key sequence tests > should handle \x05 (Ctrl+E) for end navigation
2025-10-06T12:01:53.2146480Z 
2025-10-06T12:01:53.2149553Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:880:26)
2025-10-06T12:01:53.2151588Z 252 |     throw error;
2025-10-06T12:01:53.2151764Z 253 |   }
2025-10-06T12:01:53.2151925Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2152282Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2152733Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2153034Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2153257Z                         ^
2025-10-06T12:01:53.2153461Z ReferenceError: document is not defined
2025-10-06T12:01:53.2154099Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2155150Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2156164Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:880:26)
2025-10-06T12:01:53.2156721Z (fail) useInput > Special key sequence tests > should handle \x7F backspace sequence
2025-10-06T12:01:53.2157001Z 
2025-10-06T12:01:53.2160059Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:900:26)
2025-10-06T12:01:53.2162087Z 252 |     throw error;
2025-10-06T12:01:53.2162262Z 253 |   }
2025-10-06T12:01:53.2162417Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2162776Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2163228Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2163525Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2163742Z                         ^
2025-10-06T12:01:53.2163940Z ReferenceError: document is not defined
2025-10-06T12:01:53.2164586Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2165632Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2166473Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:900:26)
2025-10-06T12:01:53.2167024Z (fail) useInput > Special key sequence tests > should handle \x08 backspace sequence
2025-10-06T12:01:53.2167307Z 
2025-10-06T12:01:53.2170469Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:922:26)
2025-10-06T12:01:53.2172497Z 252 |     throw error;
2025-10-06T12:01:53.2172670Z 253 |   }
2025-10-06T12:01:53.2172827Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2173181Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2173631Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2173925Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2174146Z                         ^
2025-10-06T12:01:53.2174357Z ReferenceError: document is not defined
2025-10-06T12:01:53.2174998Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2176064Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2176902Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:922:26)
2025-10-06T12:01:53.2177459Z (fail) useInput > Escape key behavior tests > should handle escape key in normal mode
2025-10-06T12:01:53.2177741Z 
2025-10-06T12:01:53.2180879Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:933:26)
2025-10-06T12:01:53.2182944Z 252 |     throw error;
2025-10-06T12:01:53.2183126Z 253 |   }
2025-10-06T12:01:53.2183283Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2183647Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2184097Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2184393Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2184610Z                         ^
2025-10-06T12:01:53.2184812Z ReferenceError: document is not defined
2025-10-06T12:01:53.2185463Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2186510Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2187355Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:933:26)
2025-10-06T12:01:53.2187895Z (fail) useInput > Escape key behavior tests > should handle escape key in bash mode
2025-10-06T12:01:53.2188184Z 
2025-10-06T12:01:53.2191353Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:944:26)
2025-10-06T12:01:53.2193265Z 252 |     throw error;
2025-10-06T12:01:53.2193447Z 253 |   }
2025-10-06T12:01:53.2193604Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2193960Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2194410Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2194709Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2194930Z                         ^
2025-10-06T12:01:53.2195252Z ReferenceError: document is not defined
2025-10-06T12:01:53.2195913Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2196969Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2197805Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:944:26)
2025-10-06T12:01:53.2198374Z (fail) useInput > Escape key behavior tests > should handle escape when bash is executing
2025-10-06T12:01:53.2198666Z 
2025-10-06T12:01:53.2201817Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:955:26)
2025-10-06T12:01:53.2203735Z 252 |     throw error;
2025-10-06T12:01:53.2203910Z 253 |   }
2025-10-06T12:01:53.2204064Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2204455Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2204902Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2205329Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2205547Z                         ^
2025-10-06T12:01:53.2205750Z ReferenceError: document is not defined
2025-10-06T12:01:53.2206395Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2207446Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2208296Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:955:26)
2025-10-06T12:01:53.2208832Z (fail) useInput > Escape key behavior tests > should handle escape when typing
2025-10-06T12:01:53.2209107Z 
2025-10-06T12:01:53.2212269Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:971:26)
2025-10-06T12:01:53.2214421Z 252 |     throw error;
2025-10-06T12:01:53.2214603Z 253 |   }
2025-10-06T12:01:53.2214767Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2215123Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2215581Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2215875Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2216106Z                         ^
2025-10-06T12:01:53.2216304Z ReferenceError: document is not defined
2025-10-06T12:01:53.2216987Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2218064Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2219043Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:971:26)
2025-10-06T12:01:53.2219722Z (fail) useInput > Escape key behavior tests > should handle escape when bash is executing even with focus lost [1.00ms]
2025-10-06T12:01:53.2220107Z 
2025-10-06T12:01:53.2223289Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:982:26)
2025-10-06T12:01:53.2225438Z 252 |     throw error;
2025-10-06T12:01:53.2225731Z 253 |   }
2025-10-06T12:01:53.2225894Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2226272Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2226732Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2227037Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2227261Z                         ^
2025-10-06T12:01:53.2227471Z ReferenceError: document is not defined
2025-10-06T12:01:53.2228135Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2229213Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2230235Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:982:26)
2025-10-06T12:01:53.2231205Z (fail) useInput > Escape key behavior tests > should handle escape when typing even with focus lost
2025-10-06T12:01:53.2231553Z 
2025-10-06T12:01:53.2234697Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:994:26)
2025-10-06T12:01:53.2236670Z 252 |     throw error;
2025-10-06T12:01:53.2236851Z 253 |   }
2025-10-06T12:01:53.2237013Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2237391Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2237861Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2238162Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2238390Z                         ^
2025-10-06T12:01:53.2238592Z ReferenceError: document is not defined
2025-10-06T12:01:53.2239251Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2240321Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2241354Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:994:26)
2025-10-06T12:01:53.2241994Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle shortcuts at beginning of empty input
2025-10-06T12:01:53.2242358Z 
2025-10-06T12:01:53.2245957Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1008:26)
2025-10-06T12:01:53.2249531Z 252 |     throw error;
2025-10-06T12:01:53.2249714Z 253 |   }
2025-10-06T12:01:53.2249878Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2250252Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2251029Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2251356Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2251576Z                         ^
2025-10-06T12:01:53.2251779Z ReferenceError: document is not defined
2025-10-06T12:01:53.2252431Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2253496Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2254353Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1008:26)
2025-10-06T12:01:53.2254966Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle shortcuts at beginning of line
2025-10-06T12:01:53.2255328Z 
2025-10-06T12:01:53.2258435Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1026:26)
2025-10-06T12:01:53.2260665Z 252 |     throw error;
2025-10-06T12:01:53.2260843Z 253 |   }
2025-10-06T12:01:53.2261007Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2261370Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2261825Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2262121Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2262344Z                         ^
2025-10-06T12:01:53.2262544Z ReferenceError: document is not defined
2025-10-06T12:01:53.2263191Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2264252Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2265107Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1026:26)
2025-10-06T12:01:53.2265702Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle shortcuts at end of line
2025-10-06T12:01:53.2266017Z 
2025-10-06T12:01:53.2269050Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1044:26)
2025-10-06T12:01:53.2271159Z 252 |     throw error;
2025-10-06T12:01:53.2271334Z 253 |   }
2025-10-06T12:01:53.2271500Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2271864Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2272308Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2272739Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2272964Z                         ^
2025-10-06T12:01:53.2273170Z ReferenceError: document is not defined
2025-10-06T12:01:53.2273835Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2274895Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2275762Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1044:26)
2025-10-06T12:01:53.2276376Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle word navigation with single word
2025-10-06T12:01:53.2276718Z 
2025-10-06T12:01:53.2279773Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1070:26)
2025-10-06T12:01:53.2281810Z 252 |     throw error;
2025-10-06T12:01:53.2281990Z 253 |   }
2025-10-06T12:01:53.2282147Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2282640Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2283440Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2283945Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2284319Z                         ^
2025-10-06T12:01:53.2284666Z ReferenceError: document is not defined
2025-10-06T12:01:53.2285851Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2287796Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2288939Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1070:26)
2025-10-06T12:01:53.2289581Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle word navigation with multiple spaces
2025-10-06T12:01:53.2289938Z 
2025-10-06T12:01:53.2293411Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1095:26)
2025-10-06T12:01:53.2295402Z 252 |     throw error;
2025-10-06T12:01:53.2295575Z 253 |   }
2025-10-06T12:01:53.2295738Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2296103Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2296553Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2296854Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2297078Z                         ^
2025-10-06T12:01:53.2297284Z ReferenceError: document is not defined
2025-10-06T12:01:53.2297927Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2299148Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2300019Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1095:26)
2025-10-06T12:01:53.2300747Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle Ctrl+C double press behavior
2025-10-06T12:01:53.2301082Z 
2025-10-06T12:01:53.2304147Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1113:26)
2025-10-06T12:01:53.2306097Z 252 |     throw error;
2025-10-06T12:01:53.2306276Z 253 |   }
2025-10-06T12:01:53.2306435Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2306801Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2307254Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2307547Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2307773Z                         ^
2025-10-06T12:01:53.2307974Z ReferenceError: document is not defined
2025-10-06T12:01:53.2308624Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2309813Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2310913Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1113:26)
2025-10-06T12:01:53.2311509Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle Tab key gracefully
2025-10-06T12:01:53.2311811Z 
2025-10-06T12:01:53.2314882Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1127:26)
2025-10-06T12:01:53.2316815Z 252 |     throw error;
2025-10-06T12:01:53.2316988Z 253 |   }
2025-10-06T12:01:53.2317153Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2317510Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2317985Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2318292Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2318512Z                         ^
2025-10-06T12:01:53.2318717Z ReferenceError: document is not defined
2025-10-06T12:01:53.2319367Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2320431Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2321621Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1127:26)
2025-10-06T12:01:53.2322257Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle bash mode toggle edge cases [1.00ms]
2025-10-06T12:01:53.2322621Z 
2025-10-06T12:01:53.2325921Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1150:26)
2025-10-06T12:01:53.2328058Z 252 |     throw error;
2025-10-06T12:01:53.2328244Z 253 |   }
2025-10-06T12:01:53.2328400Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2328772Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2329238Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2329529Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2329759Z                         ^
2025-10-06T12:01:53.2329958Z ReferenceError: document is not defined
2025-10-06T12:01:53.2330762Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2331827Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2332706Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1150:26)
2025-10-06T12:01:53.2333365Z (fail) useInput > Multi-line input keyboard shortcut tests > should handle cursor navigation across multiple lines
2025-10-06T12:01:53.2333870Z 
2025-10-06T12:01:53.2337023Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1171:26)
2025-10-06T12:01:53.2338928Z 252 |     throw error;
2025-10-06T12:01:53.2339101Z 253 |   }
2025-10-06T12:01:53.2339260Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2339620Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2340075Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2340372Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2340713Z                         ^
2025-10-06T12:01:53.2340922Z ReferenceError: document is not defined
2025-10-06T12:01:53.2341563Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2342618Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2343468Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1171:26)
2025-10-06T12:01:53.2344089Z (fail) useInput > Multi-line input keyboard shortcut tests > should handle home and end in multi-line text
2025-10-06T12:01:53.2344440Z 
2025-10-06T12:01:53.2347478Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1195:26)
2025-10-06T12:01:53.2349370Z 252 |     throw error;
2025-10-06T12:01:53.2349549Z 253 |   }
2025-10-06T12:01:53.2349702Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2350189Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2350892Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2351196Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2351422Z                         ^
2025-10-06T12:01:53.2351621Z ReferenceError: document is not defined
2025-10-06T12:01:53.2352269Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2353322Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2354174Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1195:26)
2025-10-06T12:01:53.2354804Z (fail) useInput > Multi-line input keyboard shortcut tests > should handle backspace at line boundaries
2025-10-06T12:01:53.2355145Z 
2025-10-06T12:01:53.2358203Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1213:26)
2025-10-06T12:01:53.2360251Z 252 |     throw error;
2025-10-06T12:01:53.2360426Z 253 |   }
2025-10-06T12:01:53.2360829Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2361197Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2361654Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2361959Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2362185Z                         ^
2025-10-06T12:01:53.2362388Z ReferenceError: document is not defined
2025-10-06T12:01:53.2363031Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2364116Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2364993Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1213:26)
2025-10-06T12:01:53.2365607Z (fail) useInput > Multi-line input keyboard shortcut tests > should handle delete at line boundaries
2025-10-06T12:01:53.2365955Z 
2025-10-06T12:01:53.2369036Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1236:26)
2025-10-06T12:01:53.2371233Z 252 |     throw error;
2025-10-06T12:01:53.2371414Z 253 |   }
2025-10-06T12:01:53.2371570Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2371935Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2372395Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2372693Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2372919Z                         ^
2025-10-06T12:01:53.2373119Z ReferenceError: document is not defined
2025-10-06T12:01:53.2373918Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2375025Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2375891Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input.test.ts:1236:26)
2025-10-06T12:01:53.2376484Z (fail) useInput > Multi-line input keyboard shortcut tests > should handle newline insertion
2025-10-06T12:01:53.2376808Z 
2025-10-06T12:01:53.2377062Z ##[endgroup]
2025-10-06T12:01:53.2377176Z 
2025-10-06T12:01:53.2377458Z ##[group]packages/cli/src/hooks/use-ui-state.test.ts:
2025-10-06T12:01:53.2377667Z 
2025-10-06T12:01:53.2381543Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:54:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:53:46)
2025-10-06T12:01:53.2383826Z 252 |     throw error;
2025-10-06T12:01:53.2384000Z 253 |   }
2025-10-06T12:01:53.2384163Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2384519Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2385108Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2385406Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2385633Z                         ^
2025-10-06T12:01:53.2385837Z ReferenceError: document is not defined
2025-10-06T12:01:53.2386498Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2387586Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2388443Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:54:24)
2025-10-06T12:01:53.2389087Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:53:46)
2025-10-06T12:01:53.2389575Z (fail) useUiState > should initialize with default state
2025-10-06T12:01:53.2389781Z 
2025-10-06T12:01:53.2393083Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:63:24)
2025-10-06T12:01:53.2395035Z 252 |     throw error;
2025-10-06T12:01:53.2395213Z 253 |   }
2025-10-06T12:01:53.2395377Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2395747Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2396214Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2396517Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2396746Z                         ^
2025-10-06T12:01:53.2396953Z ReferenceError: document is not defined
2025-10-06T12:01:53.2397608Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2398805Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2399681Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:63:24)
2025-10-06T12:01:53.2400162Z (fail) useUiState > should handle loading state
2025-10-06T12:01:53.2400346Z 
2025-10-06T12:01:53.2404223Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:72:5)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:71:44)
2025-10-06T12:01:53.2406527Z 252 |     throw error;
2025-10-06T12:01:53.2406710Z 253 |   }
2025-10-06T12:01:53.2406865Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2407236Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2407699Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2407993Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2408222Z                         ^
2025-10-06T12:01:53.2408423Z ReferenceError: document is not defined
2025-10-06T12:01:53.2409073Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2410318Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2411422Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:72:5)
2025-10-06T12:01:53.2412067Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:71:44)
2025-10-06T12:01:53.2412545Z (fail) useUiState > should handle bash executing state
2025-10-06T12:01:53.2412751Z 
2025-10-06T12:01:53.2416498Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:82:34)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:81:46)
2025-10-06T12:01:53.2418763Z 252 |     throw error;
2025-10-06T12:01:53.2418938Z 253 |   }
2025-10-06T12:01:53.2419107Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2419472Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2419932Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2420225Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2420456Z                         ^
2025-10-06T12:01:53.2420769Z ReferenceError: document is not defined
2025-10-06T12:01:53.2421419Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2422484Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2423330Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:82:34)
2025-10-06T12:01:53.2424098Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:81:46)
2025-10-06T12:01:53.2424588Z (fail) useUiState > should handle multiple state changes
2025-10-06T12:01:53.2424800Z 
2025-10-06T12:01:53.2430285Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:111:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:110:35)
2025-10-06T12:01:53.2434567Z 252 |     throw error;
2025-10-06T12:01:53.2434850Z 253 |   }
2025-10-06T12:01:53.2435111Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2435745Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2436549Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2437067Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2437431Z                         ^
2025-10-06T12:01:53.2437766Z ReferenceError: document is not defined
2025-10-06T12:01:53.2438924Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2441182Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2442738Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:111:24)
2025-10-06T12:01:53.2443897Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:110:35)
2025-10-06T12:01:53.2444713Z (fail) useUiState > should handle timer state
2025-10-06T12:01:53.2445019Z 
2025-10-06T12:01:53.2451991Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:120:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:119:36)
2025-10-06T12:01:53.2456116Z 252 |     throw error;
2025-10-06T12:01:53.2456401Z 253 |   }
2025-10-06T12:01:53.2456660Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2457285Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2458073Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2458588Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2458960Z                         ^
2025-10-06T12:01:53.2459296Z ReferenceError: document is not defined
2025-10-06T12:01:53.2460459Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2462542Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2464102Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:120:24)
2025-10-06T12:01:53.2465245Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:119:36)
2025-10-06T12:01:53.2466284Z (fail) useUiState > should provide status info [1.00ms]
2025-10-06T12:01:53.2466646Z 
2025-10-06T12:01:53.2473611Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:130:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:129:32)
2025-10-06T12:01:53.2477878Z 252 |     throw error;
2025-10-06T12:01:53.2478168Z 253 |   }
2025-10-06T12:01:53.2478420Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2479041Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2479830Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2480345Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2480847Z                         ^
2025-10-06T12:01:53.2481187Z ReferenceError: document is not defined
2025-10-06T12:01:53.2482346Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2484569Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2486423Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:130:24)
2025-10-06T12:01:53.2487670Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:129:32)
2025-10-06T12:01:53.2488678Z (fail) useUiState > should handle git info
2025-10-06T12:01:53.2489012Z 
2025-10-06T12:01:53.2496378Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:140:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:139:47)
2025-10-06T12:01:53.2500896Z 252 |     throw error;
2025-10-06T12:01:53.2501318Z 253 |   }
2025-10-06T12:01:53.2501719Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2502486Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2503392Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2504096Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2504542Z                         ^
2025-10-06T12:01:53.2505038Z ReferenceError: document is not defined
2025-10-06T12:01:53.2506330Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2508376Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2510107Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:140:24)
2025-10-06T12:01:53.2511583Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:139:47)
2025-10-06T12:01:53.2512572Z (fail) useUiState > should set spinner state when loading
2025-10-06T12:01:53.2512973Z 
2025-10-06T12:01:53.2520298Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:153:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:148:52)
2025-10-06T12:01:53.2524910Z 252 |     throw error;
2025-10-06T12:01:53.2525320Z 253 |   }
2025-10-06T12:01:53.2525654Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2526466Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2527395Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2527980Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2528585Z                         ^
2025-10-06T12:01:53.2528994Z ReferenceError: document is not defined
2025-10-06T12:01:53.2530277Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2532532Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2534218Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:153:24)
2025-10-06T12:01:53.2535698Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-ui-state.test.ts:148:52)
2025-10-06T12:01:53.2536712Z (fail) useUiState > should update execution timer when loading
2025-10-06T12:01:53.2605635Z 
2025-10-06T12:01:53.2606134Z ##[endgroup]
2025-10-06T12:01:53.2606320Z 
2025-10-06T12:01:53.2606817Z ##[group]packages/cli/src/hooks/use-input-history.test.ts:
2025-10-06T12:01:53.2607275Z 
2025-10-06T12:01:53.2614621Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:121:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:120:46)
2025-10-06T12:01:53.2618944Z 252 |     throw error;
2025-10-06T12:01:53.2619234Z 253 |   }
2025-10-06T12:01:53.2619492Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2620131Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2621067Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2621570Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2621948Z                         ^
2025-10-06T12:01:53.2622277Z ReferenceError: document is not defined
2025-10-06T12:01:53.2623432Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2625364Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2625941Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:121:24)
2025-10-06T12:01:53.2626502Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:120:46)
2025-10-06T12:01:53.2626717Z (fail) useHistory > should initialize with default state
2025-10-06T12:01:53.2626991Z 
2025-10-06T12:01:53.2634145Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:131:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:130:36)
2025-10-06T12:01:53.2634956Z 252 |     throw error;
2025-10-06T12:01:53.2635055Z 253 |   }
2025-10-06T12:01:53.2635175Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2635583Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2635824Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2635973Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2636076Z                         ^
2025-10-06T12:01:53.2636220Z ReferenceError: document is not defined
2025-10-06T12:01:53.2637123Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2638018Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2638737Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:131:24)
2025-10-06T12:01:53.2639187Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:130:36)
2025-10-06T12:01:53.2639292Z (fail) useHistory > should add item to history
2025-10-06T12:01:53.2639298Z 
2025-10-06T12:01:53.2643566Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:141:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:140:47)
2025-10-06T12:01:53.2644096Z 252 |     throw error;
2025-10-06T12:01:53.2644158Z 253 |   }
2025-10-06T12:01:53.2644233Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2644477Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2644623Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2644714Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2644780Z                         ^
2025-10-06T12:01:53.2644872Z ReferenceError: document is not defined
2025-10-06T12:01:53.2645365Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2645874Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2646196Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:141:24)
2025-10-06T12:01:53.2646498Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:140:47)
2025-10-06T12:01:53.2646653Z (fail) useHistory > should not add empty items to history [1.00ms]
2025-10-06T12:01:53.2646658Z 
2025-10-06T12:01:53.2650731Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:151:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:150:57)
2025-10-06T12:01:53.2651353Z 252 |     throw error;
2025-10-06T12:01:53.2651416Z 253 |   }
2025-10-06T12:01:53.2651490Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2651737Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2651875Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2651963Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2652039Z                         ^
2025-10-06T12:01:53.2652132Z ReferenceError: document is not defined
2025-10-06T12:01:53.2652618Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2653110Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2653533Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:151:24)
2025-10-06T12:01:53.2653830Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:150:57)
2025-10-06T12:01:53.2653994Z (fail) useHistory > should not add whitespace-only items to history
2025-10-06T12:01:53.2653999Z 
2025-10-06T12:01:53.2657814Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:161:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:160:39)
2025-10-06T12:01:53.2658281Z 252 |     throw error;
2025-10-06T12:01:53.2658346Z 253 |   }
2025-10-06T12:01:53.2658428Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2658670Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2658808Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2658900Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2658971Z                         ^
2025-10-06T12:01:53.2659061Z ReferenceError: document is not defined
2025-10-06T12:01:53.2659556Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2660050Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2660359Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:161:24)
2025-10-06T12:01:53.2660796Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:160:39)
2025-10-06T12:01:53.2660905Z (fail) useHistory > should navigate up in history
2025-10-06T12:01:53.2660910Z 
2025-10-06T12:01:53.2664801Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:176:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:175:41)
2025-10-06T12:01:53.2665283Z 252 |     throw error;
2025-10-06T12:01:53.2665351Z 253 |   }
2025-10-06T12:01:53.2665427Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2665663Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2665807Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2665894Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2665962Z                         ^
2025-10-06T12:01:53.2666061Z ReferenceError: document is not defined
2025-10-06T12:01:53.2666544Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2667034Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2667338Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:176:24)
2025-10-06T12:01:53.2667779Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:175:41)
2025-10-06T12:01:53.2667891Z (fail) useHistory > should navigate down in history
2025-10-06T12:01:53.2667896Z 
2025-10-06T12:01:53.2671920Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:186:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:185:51)
2025-10-06T12:01:53.2672425Z 252 |     throw error;
2025-10-06T12:01:53.2672489Z 253 |   }
2025-10-06T12:01:53.2672568Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2672804Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2672942Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2673027Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2673101Z                         ^
2025-10-06T12:01:53.2673189Z ReferenceError: document is not defined
2025-10-06T12:01:53.2673672Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2674166Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2674467Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:186:24)
2025-10-06T12:01:53.2674765Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:185:51)
2025-10-06T12:01:53.2674908Z (fail) useHistory > should not navigate beyond history bounds
2025-10-06T12:01:53.2674914Z 
2025-10-06T12:01:53.2678923Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:203:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:202:38)
2025-10-06T12:01:53.2679425Z 252 |     throw error;
2025-10-06T12:01:53.2679487Z 253 |   }
2025-10-06T12:01:53.2679564Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2679808Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2679953Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2680041Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2680109Z                         ^
2025-10-06T12:01:53.2680203Z ReferenceError: document is not defined
2025-10-06T12:01:53.2680932Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2681430Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2681742Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:203:24)
2025-10-06T12:01:53.2682174Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:202:38)
2025-10-06T12:01:53.2682285Z (fail) useHistory > should not navigate below -1
2025-10-06T12:01:53.2682290Z 
2025-10-06T12:01:53.2686104Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:214:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:212:41)
2025-10-06T12:01:53.2686591Z 252 |     throw error;
2025-10-06T12:01:53.2686654Z 253 |   }
2025-10-06T12:01:53.2686728Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2686973Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2687111Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2687197Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2687270Z                         ^
2025-10-06T12:01:53.2687358Z ReferenceError: document is not defined
2025-10-06T12:01:53.2687849Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2688342Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2688642Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:214:24)
2025-10-06T12:01:53.2688937Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:212:41)
2025-10-06T12:01:53.2689079Z (fail) useHistory > should handle bash mode history [1.00ms]
2025-10-06T12:01:53.2689084Z 
2025-10-06T12:01:53.2693075Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:224:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:223:46)
2025-10-06T12:01:53.2693542Z 252 |     throw error;
2025-10-06T12:01:53.2693612Z 253 |   }
2025-10-06T12:01:53.2693685Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2693916Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2694055Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2694147Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2694213Z                         ^
2025-10-06T12:01:53.2694301Z ReferenceError: document is not defined
2025-10-06T12:01:53.2694830Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2695366Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2695715Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:224:24)
2025-10-06T12:01:53.2696066Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:223:46)
2025-10-06T12:01:53.2696318Z (fail) useHistory > should handle multiple history items
2025-10-06T12:01:53.2696323Z 
2025-10-06T12:01:53.2700108Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:236:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:235:53)
2025-10-06T12:01:53.2700683Z 252 |     throw error;
2025-10-06T12:01:53.2700745Z 253 |   }
2025-10-06T12:01:53.2700819Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2701054Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2701199Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2701283Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2701352Z                         ^
2025-10-06T12:01:53.2701443Z ReferenceError: document is not defined
2025-10-06T12:01:53.2701932Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2702423Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2702728Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:236:24)
2025-10-06T12:01:53.2703023Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:235:53)
2025-10-06T12:01:53.2703175Z (fail) useHistory > should handle special characters in history
2025-10-06T12:01:53.2703180Z 
2025-10-06T12:01:53.2707143Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:247:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:246:48)
2025-10-06T12:01:53.2707628Z 252 |     throw error;
2025-10-06T12:01:53.2707691Z 253 |   }
2025-10-06T12:01:53.2707767Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2708009Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2708149Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2708234Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2708308Z                         ^
2025-10-06T12:01:53.2708398Z ReferenceError: document is not defined
2025-10-06T12:01:53.2708895Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2709409Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2709718Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:247:24)
2025-10-06T12:01:53.2710016Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:246:48)
2025-10-06T12:01:53.2710159Z (fail) useHistory > should handle long commands in history
2025-10-06T12:01:53.2710276Z 
2025-10-06T12:01:53.2714347Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:260:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:259:51)
2025-10-06T12:01:53.2714853Z 252 |     throw error;
2025-10-06T12:01:53.2714921Z 253 |   }
2025-10-06T12:01:53.2714996Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2715235Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2715373Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2715471Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2715538Z                         ^
2025-10-06T12:01:53.2715628Z ReferenceError: document is not defined
2025-10-06T12:01:53.2716124Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2716619Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2716923Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:260:24)
2025-10-06T12:01:53.2717247Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:259:51)
2025-10-06T12:01:53.2717388Z (fail) useHistory > should handle lazy loading initialization
2025-10-06T12:01:53.2717396Z 
2025-10-06T12:01:53.2721794Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:275:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:269:59)
2025-10-06T12:01:53.2722314Z 252 |     throw error;
2025-10-06T12:01:53.2722379Z 253 |   }
2025-10-06T12:01:53.2722453Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2722690Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2722833Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2722924Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2722990Z                         ^
2025-10-06T12:01:53.2723082Z ReferenceError: document is not defined
2025-10-06T12:01:53.2723564Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2724062Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2724372Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:275:24)
2025-10-06T12:01:53.2724670Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:269:59)
2025-10-06T12:01:53.2724827Z (fail) useHistory > should handle large history files with pagination
2025-10-06T12:01:53.2724969Z 
2025-10-06T12:01:53.2728784Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:287:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:286:61)
2025-10-06T12:01:53.2729255Z 252 |     throw error;
2025-10-06T12:01:53.2729319Z 253 |   }
2025-10-06T12:01:53.2729399Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2729651Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2729795Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2729887Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2729960Z                         ^
2025-10-06T12:01:53.2730052Z ReferenceError: document is not defined
2025-10-06T12:01:53.2730678Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2731191Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2731498Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:287:24)
2025-10-06T12:01:53.2731797Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:286:61)
2025-10-06T12:01:53.2731999Z (fail) useHistory > should handle history state with performance fields [1.00ms]
2025-10-06T12:01:53.2732003Z 
2025-10-06T12:01:53.2735930Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:298:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:297:53)
2025-10-06T12:01:53.2736405Z 252 |     throw error;
2025-10-06T12:01:53.2736473Z 253 |   }
2025-10-06T12:01:53.2736545Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2736783Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2736921Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2737013Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2737085Z                         ^
2025-10-06T12:01:53.2737172Z ReferenceError: document is not defined
2025-10-06T12:01:53.2737663Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2738162Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2738462Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:298:24)
2025-10-06T12:01:53.2738764Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:297:53)
2025-10-06T12:01:53.2738911Z (fail) useHistory > should handle concurrent history operations
2025-10-06T12:01:53.2738916Z 
2025-10-06T12:01:53.2742830Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:317:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:316:63)
2025-10-06T12:01:53.2743483Z 252 |     throw error;
2025-10-06T12:01:53.2743545Z 253 |   }
2025-10-06T12:01:53.2743620Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2743862Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2744000Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2744086Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2744158Z                         ^
2025-10-06T12:01:53.2744251Z ReferenceError: document is not defined
2025-10-06T12:01:53.2744731Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2745221Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2745527Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:317:24)
2025-10-06T12:01:53.2745823Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:316:63)
2025-10-06T12:01:53.2745994Z (fail) useHistory > should handle history with special unicode characters
2025-10-06T12:01:53.2745999Z 
2025-10-06T12:01:53.2749899Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:329:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:328:65)
2025-10-06T12:01:53.2750369Z 252 |     throw error;
2025-10-06T12:01:53.2750433Z 253 |   }
2025-10-06T12:01:53.2750631Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2750986Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2751198Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2751288Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2751370Z                         ^
2025-10-06T12:01:53.2751459Z ReferenceError: document is not defined
2025-10-06T12:01:53.2751946Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2752449Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2752749Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:329:24)
2025-10-06T12:01:53.2753046Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:328:65)
2025-10-06T12:01:53.2753231Z (fail) useHistory > should handle empty and whitespace-only history entries
2025-10-06T12:01:53.2753237Z 
2025-10-06T12:01:53.2757113Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:342:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:341:53)
2025-10-06T12:01:53.2757747Z 252 |     throw error;
2025-10-06T12:01:53.2757816Z 253 |   }
2025-10-06T12:01:53.2757889Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2758122Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2758261Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2758344Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2758407Z                         ^
2025-10-06T12:01:53.2758499Z ReferenceError: document is not defined
2025-10-06T12:01:53.2758984Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2759475Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2759835Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:342:24)
2025-10-06T12:01:53.2760152Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:341:53)
2025-10-06T12:01:53.2760296Z (fail) useHistory > should handle history navigation edge cases
2025-10-06T12:01:53.2760301Z 
2025-10-06T12:01:53.2764469Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:369:36)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:365:60)
2025-10-06T12:01:53.2765019Z 252 |     throw error;
2025-10-06T12:01:53.2765081Z 253 |   }
2025-10-06T12:01:53.2765162Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2765394Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2765530Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2765618Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2765688Z                         ^
2025-10-06T12:01:53.2765780Z ReferenceError: document is not defined
2025-10-06T12:01:53.2766267Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2766762Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2767068Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:369:36)
2025-10-06T12:01:53.2767365Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:365:60)
2025-10-06T12:01:53.2767529Z (fail) useHistory > should handle mode switching between chat and bash
2025-10-06T12:01:53.2767534Z 
2025-10-06T12:01:53.2771449Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:381:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:380:41)
2025-10-06T12:01:53.2772047Z 252 |     throw error;
2025-10-06T12:01:53.2772116Z 253 |   }
2025-10-06T12:01:53.2772189Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2772424Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2772558Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2772646Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2772717Z                         ^
2025-10-06T12:01:53.2772806Z ReferenceError: document is not defined
2025-10-06T12:01:53.2773297Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2773783Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2774084Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:381:24)
2025-10-06T12:01:53.2774383Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-input-history.test.ts:380:41)
2025-10-06T12:01:53.2774517Z (fail) useHistory > should reset history navigation [1.00ms]
2025-10-06T12:01:53.2774522Z 
2025-10-06T12:01:53.2774762Z ##[endgroup]
2025-10-06T12:01:53.2774767Z 
2025-10-06T12:01:53.2775024Z ##[group]packages/cli/src/hooks/use-bash.test.ts:
2025-10-06T12:01:53.2775133Z 
2025-10-06T12:01:53.2778258Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:69:24)
2025-10-06T12:01:53.2778752Z 252 |     throw error;
2025-10-06T12:01:53.2778819Z 253 |   }
2025-10-06T12:01:53.2778895Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2779137Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2779273Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2779363Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2779431Z                         ^
2025-10-06T12:01:53.2779519Z ReferenceError: document is not defined
2025-10-06T12:01:53.2780018Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2780644Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2780915Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:69:24)
2025-10-06T12:01:53.2781063Z (fail) useBash > should initialize with default state [1.00ms]
2025-10-06T12:01:53.2781067Z 
2025-10-06T12:01:53.2784700Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:78:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:77:34)
2025-10-06T12:01:53.2785295Z 252 |     throw error;
2025-10-06T12:01:53.2785363Z 253 |   }
2025-10-06T12:01:53.2785436Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2785675Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2785809Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2785900Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2785966Z                         ^
2025-10-06T12:01:53.2786053Z ReferenceError: document is not defined
2025-10-06T12:01:53.2786539Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2787035Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2787296Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:78:24)
2025-10-06T12:01:53.2787562Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:77:34)
2025-10-06T12:01:53.2787652Z (fail) useBash > should execute a command
2025-10-06T12:01:53.2787656Z 
2025-10-06T12:01:53.2791511Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:96:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:95:50)
2025-10-06T12:01:53.2792018Z 252 |     throw error;
2025-10-06T12:01:53.2792081Z 253 |   }
2025-10-06T12:01:53.2792156Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2792392Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2792672Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2792764Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2792832Z                         ^
2025-10-06T12:01:53.2792925Z ReferenceError: document is not defined
2025-10-06T12:01:53.2793411Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2793902Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2794176Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:96:24)
2025-10-06T12:01:53.2794433Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:95:50)
2025-10-06T12:01:53.2794562Z (fail) useBash > should stop current command when running
2025-10-06T12:01:53.2794567Z 
2025-10-06T12:01:53.2797603Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:116:24)
2025-10-06T12:01:53.2798184Z 252 |     throw error;
2025-10-06T12:01:53.2798249Z 253 |   }
2025-10-06T12:01:53.2798324Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2798565Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2798712Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2798863Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2798976Z                         ^
2025-10-06T12:01:53.2799116Z ReferenceError: document is not defined
2025-10-06T12:01:53.2799870Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2800854Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2801298Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:116:24)
2025-10-06T12:01:53.2801563Z (fail) useBash > should always try to cancel when stopCommand is called
2025-10-06T12:01:53.2801571Z 
2025-10-06T12:01:53.2806811Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:128:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:127:48)
2025-10-06T12:01:53.2807389Z 252 |     throw error;
2025-10-06T12:01:53.2807453Z 253 |   }
2025-10-06T12:01:53.2807528Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2807778Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2807924Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2808011Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2808079Z                         ^
2025-10-06T12:01:53.2808174Z ReferenceError: document is not defined
2025-10-06T12:01:53.2808827Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2809331Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2809610Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:128:24)
2025-10-06T12:01:53.2809876Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:127:48)
2025-10-06T12:01:53.2810007Z (fail) useBash > should handle output from bash manager
2025-10-06T12:01:53.2810018Z 
2025-10-06T12:01:53.2814064Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:140:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:139:42)
2025-10-06T12:01:53.2814594Z 252 |     throw error;
2025-10-06T12:01:53.2814657Z 253 |   }
2025-10-06T12:01:53.2814737Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2814979Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2815270Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2815360Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2815429Z                         ^
2025-10-06T12:01:53.2815518Z ReferenceError: document is not defined
2025-10-06T12:01:53.2816006Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2816499Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2816768Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:140:24)
2025-10-06T12:01:53.2817033Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:139:42)
2025-10-06T12:01:53.2817146Z (fail) useBash > should handle command completion
2025-10-06T12:01:53.2817154Z 
2025-10-06T12:01:53.2821089Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:152:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:151:38)
2025-10-06T12:01:53.2821592Z 252 |     throw error;
2025-10-06T12:01:53.2821660Z 253 |   }
2025-10-06T12:01:53.2821735Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2821970Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2822116Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2822208Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2822276Z                         ^
2025-10-06T12:01:53.2822366Z ReferenceError: document is not defined
2025-10-06T12:01:53.2822861Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2823486Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2823762Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:152:24)
2025-10-06T12:01:53.2824029Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:151:38)
2025-10-06T12:01:53.2824150Z (fail) useBash > should execute empty command [1.00ms]
2025-10-06T12:01:53.2824154Z 
2025-10-06T12:01:53.2827842Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:169:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:168:48)
2025-10-06T12:01:53.2828297Z 252 |     throw error;
2025-10-06T12:01:53.2828359Z 253 |   }
2025-10-06T12:01:53.2828434Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2828677Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2828817Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2828903Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2829088Z                         ^
2025-10-06T12:01:53.2829182Z ReferenceError: document is not defined
2025-10-06T12:01:53.2829663Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2830152Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2830424Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:169:24)
2025-10-06T12:01:53.2830817Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:168:48)
2025-10-06T12:01:53.2830943Z (fail) useBash > should execute whitespace-only command
2025-10-06T12:01:53.2830948Z 
2025-10-06T12:01:53.2834617Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:186:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:185:54)
2025-10-06T12:01:53.2835093Z 252 |     throw error;
2025-10-06T12:01:53.2835157Z 253 |   }
2025-10-06T12:01:53.2835236Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2835471Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2835607Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2835693Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2835765Z                         ^
2025-10-06T12:01:53.2835859Z ReferenceError: document is not defined
2025-10-06T12:01:53.2836351Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2836849Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2837243Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:186:24)
2025-10-06T12:01:53.2837524Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:185:54)
2025-10-06T12:01:53.2837673Z (fail) useBash > should handle multiple commands sequentially
2025-10-06T12:01:53.2837678Z 
2025-10-06T12:01:53.2841585Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:233:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:232:55)
2025-10-06T12:01:53.2842094Z 252 |     throw error;
2025-10-06T12:01:53.2842160Z 253 |   }
2025-10-06T12:01:53.2842236Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2842475Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2842612Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2842704Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2842769Z                         ^
2025-10-06T12:01:53.2842858Z ReferenceError: document is not defined
2025-10-06T12:01:53.2843493Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2843984Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2844257Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:233:24)
2025-10-06T12:01:53.2844523Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:232:55)
2025-10-06T12:01:53.2844663Z (fail) useBash > should handle command with special characters
2025-10-06T12:01:53.2844668Z 
2025-10-06T12:01:53.2848427Z ##[error]
      at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
      at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:251:24)
      at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:250:54)
2025-10-06T12:01:53.2848981Z 252 |     throw error;
2025-10-06T12:01:53.2849043Z 253 |   }
2025-10-06T12:01:53.2849136Z 254 |   if (!baseElement) {
2025-10-06T12:01:53.2849419Z 255 |     // default to document.body instead of documentElement to avoid output of potentially-large
2025-10-06T12:01:53.2849580Z 256 |     // head elements (such as JSS style blocks) in debug output
2025-10-06T12:01:53.2849679Z 257 |     baseElement = document.body;
2025-10-06T12:01:53.2849746Z                         ^
2025-10-06T12:01:53.2849855Z ReferenceError: document is not defined
2025-10-06T12:01:53.2850369Z       at render (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:257:19)
2025-10-06T12:01:53.2851083Z       at renderHook (/home/runner/work/terminai/terminai/node_modules/.bun/@testing-library+react@16.3.0+69401ed1f2179b1b/node_modules/@testing-library/react/dist/pure.js:340:7)
2025-10-06T12:01:53.2851358Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:251:24)
2025-10-06T12:01:53.2851960Z       at <anonymous> (/home/runner/work/terminai/terminai/packages/cli/src/hooks/use-bash.test.ts:250:54)
2025-10-06T12:01:53.2852133Z (fail) useBash > should allow executing commands sequentially
2025-10-06T12:01:53.2852138Z 
2025-10-06T12:01:53.2852396Z ##[endgroup]
2025-10-06T12:01:53.2852401Z 
2025-10-06T12:01:53.2852689Z ##[group]packages/cli/src/utils/bash/bash-manager.test.ts:
2025-10-06T12:01:53.2852889Z (pass) BashManager > Basic Functionality > should initialize with correct state
2025-10-06T12:01:53.2853095Z (pass) BashManager > Basic Functionality > should attempt to execute a simple command
2025-10-06T12:01:53.2853353Z (pass) BashManager > Basic Functionality > should use current working directory when none provided
2025-10-06T12:01:53.2853650Z (pass) BashManager > Concurrent Command Prevention > should prevent multiple commands from running simultaneously
2025-10-06T12:01:53.2853903Z (pass) BashManager > Process Cancellation > should handle cancellation when no command is running
2025-10-06T12:01:53.2854086Z (pass) BashManager > State Management > should track running state correctly
2025-10-06T12:01:53.2854301Z (pass) BashManager > Working Directory Handling > should use provided working directory
2025-10-06T12:01:53.2854548Z (pass) BashManager > Working Directory Handling > should handle relative paths in working directory
2025-10-06T12:01:53.2854711Z (pass) BashManager > Command Types > should handle simple echo commands
2025-10-06T12:01:53.2854882Z (pass) BashManager > Command Types > should handle complex shell commands
2025-10-06T12:01:53.2855194Z (pass) BashManager > Command Types > should handle commands with environment variables
2025-10-06T12:01:53.2855341Z (pass) BashManager > Edge Cases > should handle very long commands
2025-10-06T12:01:53.2855501Z (pass) BashManager > Edge Cases > should handle commands with newlines
2025-10-06T12:01:53.2855655Z (pass) BashManager > Edge Cases > should handle commands with quotes
2025-10-06T12:01:53.2855861Z (pass) BashManager > Manager Lifecycle > should create multiple managers independently
2025-10-06T12:01:53.2856072Z (pass) BashManager > Manager Lifecycle > should handle multiple commands on same manager
2025-10-06T12:01:53.2856254Z (pass) BashManager > Error Handling > should handle invalid commands gracefully
2025-10-06T12:01:53.2856398Z (pass) BashManager > Error Handling > should handle empty commands
2025-10-06T12:01:53.2856590Z (pass) BashManager > Error Handling > should handle commands with special characters
2025-10-06T12:01:53.2856770Z (pass) BashManager > Interface Compliance > should have all required methods
2025-10-06T12:01:53.2856947Z (pass) BashManager > Interface Compliance > should accept string parameters
2025-10-06T12:01:53.2857147Z (pass) BashManager > Interface Compliance > should return boolean from executeCommand
2025-10-06T12:01:53.2857339Z (pass) BashManager > Interface Compliance > should return boolean from isRunning
2025-10-06T12:01:53.2857531Z (pass) BashManager > Manager State Transitions > should start in non-running state
2025-10-06T12:01:53.2857710Z (pass) BashManager > Manager State Transitions > should handle state transitions
2025-10-06T12:01:53.2857903Z (pass) BashManager > Handler Integration > should call handlers when appropriate
2025-10-06T12:01:53.2858143Z (pass) BashManager > Stream Processing > should process output streams correctly [100.00ms]
2025-10-06T12:01:53.3814535Z (pass) BashManager > Stream Processing > should handle stderr streams [102.00ms]
2025-10-06T12:01:53.4825713Z (pass) BashManager > Stream Processing > should handle multiple lines of output [101.00ms]
2025-10-06T12:01:53.6839007Z (pass) BashManager > Buffer Limits > should handle output buffer limits [201.00ms]
2025-10-06T12:01:53.9840420Z (pass) BashManager > Buffer Limits > should truncate output when buffer limit exceeded [300.00ms]
2025-10-06T12:01:54.1346084Z (pass) BashManager > Process Cancellation > should cancel running processes [151.00ms]
2025-10-06T12:01:54.1347912Z (pass) BashManager > Process Cancellation > should handle cancellation when no process is running
2025-10-06T12:01:54.2358370Z (pass) BashManager > Error Handling > should handle process errors [101.00ms]
2025-10-06T12:01:54.2360044Z (pass) BashManager > Error Handling > should handle spawn errors
2025-10-06T12:01:54.3855194Z (pass) BashManager > State Management > should track running state during execution [150.00ms]
2025-10-06T12:01:54.4860122Z (pass) BashManager > State Management > should reset state after completion [100.00ms]
2025-10-06T12:01:54.4861775Z (pass) BashManager > Concurrent Execution > should prevent concurrent command execution
2025-10-06T12:01:54.5878444Z (pass) BashManager > Environment Variables > should set correct environment variables [102.00ms]
2025-10-06T12:01:54.6886562Z (pass) BashManager > Working Directory > should use provided working directory [101.00ms]
2025-10-06T12:01:54.7890022Z (pass) BashManager > Process Lifecycle > should handle process completion with exit code [100.00ms]
2025-10-06T12:01:54.8893923Z (pass) BashManager > Process Lifecycle > should handle process completion with signal [101.00ms]
2025-10-06T12:01:54.8894545Z 
2025-10-06T12:01:54.8895498Z ##[endgroup]
2025-10-06T12:01:54.8907196Z 
2025-10-06T12:01:54.8907879Z ##[group]packages/cli/src/components/bash/bash-message.test.tsx:
2025-10-06T12:01:54.8932109Z (pass) BashMessage Utilities > processContent > should process content with newlines correctly [1.00ms]
2025-10-06T12:01:54.8933125Z (pass) BashMessage Utilities > processContent > should handle empty content
2025-10-06T12:01:54.8934020Z (pass) BashMessage Utilities > processContent > should handle content without newlines
2025-10-06T12:01:54.9036843Z (pass) BashMessage Utilities > formatTime > should format timestamp correctly [10.00ms]
2025-10-06T12:01:54.9038352Z (pass) BashMessage Utilities > Output Processing Logic > should handle output chunk sorting by timestamp
2025-10-06T12:01:54.9039514Z (pass) BashMessage Utilities > Output Processing Logic > should combine output chunks correctly
2025-10-06T12:01:54.9041194Z (pass) BashMessage Utilities > Output Processing Logic > should truncate output when exceeding MAX_OUTPUT_LINES
2025-10-06T12:01:54.9042621Z (pass) BashMessage Utilities > Output Processing Logic > should not truncate output when within MAX_OUTPUT_LINES limit [1.00ms]
2025-10-06T12:01:54.9044022Z (pass) BashMessage Utilities > OutputHint Components > message state utilities > should correctly identify streaming state
2025-10-06T12:01:54.9045562Z (pass) BashMessage Utilities > OutputHint Components > TruncationHint component > should show expand hint when collapsed
2025-10-06T12:01:54.9047001Z (pass) BashMessage Utilities > OutputHint Components > TruncationHint component > should show collapse hint when expanded
2025-10-06T12:01:54.9048357Z (pass) BashMessage Utilities > OutputHint Components > OutputHint integration > should handle streaming state correctly
2025-10-06T12:01:54.9049703Z (pass) BashMessage Utilities > OutputHint Components > OutputHint integration > should handle truncation state correctly
2025-10-06T12:01:54.9051310Z (pass) BashMessage Utilities > OutputHint Components > OutputHint integration > should return null when no hints should be shown
2025-10-06T12:01:54.9052578Z (pass) BashMessage Utilities > Utility Functions > getStatusInfo > should return null for canceled messages
2025-10-06T12:01:54.9053324Z (pass) BashMessage Utilities > Utility Functions > getStatusInfo > should return null for streaming messages
2025-10-06T12:01:54.9053963Z (pass) BashMessage Utilities > Utility Functions > getStatusInfo > should return exit code for completed messages
2025-10-06T12:01:54.9054635Z (pass) BashMessage Utilities > Utility Functions > getStatusInfo > should return exit code for successful messages
2025-10-06T12:01:54.9055320Z (pass) BashMessage Utilities > Utility Functions > getStatusInfo > should return null for messages with no exit code
2025-10-06T12:01:54.9056033Z (pass) BashMessage Utilities > Utility Functions > shouldShowNoOutputMessage > should return true when all conditions are met
2025-10-06T12:01:54.9056978Z (pass) BashMessage Utilities > Utility Functions > shouldShowNoOutputMessage > should return false when message is streaming
2025-10-06T12:01:54.9057725Z (pass) BashMessage Utilities > Utility Functions > shouldShowNoOutputMessage > should return false when has output value
2025-10-06T12:01:54.9058515Z (pass) BashMessage Utilities > Utility Functions > shouldShowNoOutputMessage > should return false when message is canceled [1.00ms]
2025-10-06T12:01:54.9058951Z 
2025-10-06T12:01:54.9059252Z ##[endgroup]
2025-10-06T12:01:54.9059369Z 
2025-10-06T12:01:54.9059434Z 121 tests failed:
2025-10-06T12:01:54.9059678Z (fail) useChat > should initialize with default state [1.00ms]
2025-10-06T12:01:54.9059972Z (fail) useChat > should send a message
2025-10-06T12:01:54.9060231Z (fail) useChat > should not send empty messages
2025-10-06T12:01:54.9060737Z (fail) useChat > should not send whitespace-only messages
2025-10-06T12:01:54.9061287Z (fail) useChat > should execute bash command [1.00ms]
2025-10-06T12:01:54.9061756Z (fail) useChat > should set bash mode
2025-10-06T12:01:54.9062165Z (fail) useChat > should stop command
2025-10-06T12:01:54.9062579Z (fail) useChat > should stop message response
2025-10-06T12:01:54.9062904Z (fail) useChat > should handle multiple messages
2025-10-06T12:01:54.9063179Z (fail) useChat > should maintain message order
2025-10-06T12:01:54.9063499Z (fail) useChat > should handle special characters in messages [1.00ms]
2025-10-06T12:01:54.9063829Z (fail) useChat > should handle long messages
2025-10-06T12:01:54.9064286Z (fail) useInput > should initialize with default state [1.00ms]
2025-10-06T12:01:54.9064606Z (fail) useInput > should process key input
2025-10-06T12:01:54.9064861Z (fail) useInput > should handle backspace
2025-10-06T12:01:54.9065131Z (fail) useInput > should clear input
2025-10-06T12:01:54.9065366Z (fail) useInput > should set value
2025-10-06T12:01:54.9065634Z (fail) useInput > should handle submit with enter key
2025-10-06T12:01:54.9065940Z (fail) useInput > should not submit empty input
2025-10-06T12:01:54.9066240Z (fail) useInput > should handle bash mode toggle with ! key
2025-10-06T12:01:54.9066626Z (fail) useInput > should switch to bash mode when ! is typed with existing text
2025-10-06T12:01:54.9067035Z (fail) useInput > should handle clear screen with Ctrl+L [1.00ms]
2025-10-06T12:01:54.9067391Z (fail) useInput > should handle delete character with Ctrl+D
2025-10-06T12:01:54.9067716Z (fail) useInput > should handle stop command with Ctrl+C
2025-10-06T12:01:54.9068046Z (fail) useInput > should handle Ctrl+C when bash is executing
2025-10-06T12:01:54.9068448Z (fail) useInput > should allow typing during bash execution but block submission
2025-10-06T12:01:54.9068819Z (fail) useInput > should handle special characters
2025-10-06T12:01:54.9069142Z (fail) useInput > should handle Option+Left for word navigation
2025-10-06T12:01:54.9069502Z (fail) useInput > should handle Option+Right for word navigation
2025-10-06T12:01:54.9069886Z (fail) useInput > should handle Ctrl+Left for word navigation [1.00ms]
2025-10-06T12:01:54.9070268Z (fail) useInput > should handle backspace with different key formats
2025-10-06T12:01:54.9070775Z (fail) useInput > should handle long input
2025-10-06T12:01:54.9071052Z (fail) useInput > should handle input with newlines
2025-10-06T12:01:54.9071331Z (fail) useInput > should handle disabled state
2025-10-06T12:01:54.9071603Z (fail) useInput > should handle unfocused state
2025-10-06T12:01:54.9071967Z (fail) useInput > Ctrl key combinations > should handle Ctrl+W (delete word backward)
2025-10-06T12:01:54.9072470Z (fail) useInput > Ctrl key combinations > should handle Ctrl+K (kill line from cursor to end)
2025-10-06T12:01:54.9072999Z (fail) useInput > Ctrl key combinations > should handle Ctrl+U (kill line from beginning to cursor)
2025-10-06T12:01:54.9073530Z (fail) useInput > Ctrl key combinations > should handle Ctrl+E (move to end of line) [1.00ms]
2025-10-06T12:01:54.9074112Z (fail) useInput > Ctrl key combinations > should handle Ctrl+B (move cursor left)
2025-10-06T12:01:54.9074554Z (fail) useInput > Ctrl key combinations > should handle Ctrl+F (move cursor right)
2025-10-06T12:01:54.9074983Z (fail) useInput > Ctrl key combinations > should handle Ctrl+H (backspace)
2025-10-06T12:01:54.9075399Z (fail) useInput > Ctrl key combinations > should handle Ctrl+P (history up)
2025-10-06T12:01:54.9075820Z (fail) useInput > Ctrl key combinations > should handle Ctrl+N (history down)
2025-10-06T12:01:54.9076263Z (fail) useInput > Word navigation tests > should handle Meta+Left for word navigation
2025-10-06T12:01:54.9076739Z (fail) useInput > Word navigation tests > should handle Meta+Right for word navigation
2025-10-06T12:01:54.9077209Z (fail) useInput > Word navigation tests > should handle Ctrl+Left for word navigation
2025-10-06T12:01:54.9077699Z (fail) useInput > Word navigation tests > should handle Ctrl+Right for word navigation [1.00ms]
2025-10-06T12:01:54.9078221Z (fail) useInput > Word navigation tests > should handle Meta+B for word navigation backward
2025-10-06T12:01:54.9078719Z (fail) useInput > Word navigation tests > should handle Meta+F for word navigation forward
2025-10-06T12:01:54.9079218Z (fail) useInput > History navigation tests > should handle Up arrow for history navigation
2025-10-06T12:01:54.9079726Z (fail) useInput > History navigation tests > should handle Down arrow for history navigation
2025-10-06T12:01:54.9080215Z (fail) useInput > Word deletion tests > should handle Ctrl+Backspace for word deletion
2025-10-06T12:01:54.9080867Z (fail) useInput > Word deletion tests > should handle Ctrl+Delete for forward word deletion
2025-10-06T12:01:54.9081520Z (fail) useInput > Line deletion tests > should handle Meta+Backspace for complete line deletion
2025-10-06T12:01:54.9082036Z (fail) useInput > Line deletion tests > should handle Meta+Delete for complete line deletion
2025-10-06T12:01:54.9082609Z (fail) useInput > Line deletion tests > should handle Ctrl+Shift+Backspace for complete line deletion [1.00ms]
2025-10-06T12:01:54.9083262Z (fail) useInput > Special key sequence tests > should handle \x01 (Ctrl+A) for home navigation
2025-10-06T12:01:54.9083775Z (fail) useInput > Special key sequence tests > should handle \x05 (Ctrl+E) for end navigation
2025-10-06T12:01:54.9084256Z (fail) useInput > Special key sequence tests > should handle \x7F backspace sequence
2025-10-06T12:01:54.9084717Z (fail) useInput > Special key sequence tests > should handle \x08 backspace sequence
2025-10-06T12:01:54.9085171Z (fail) useInput > Escape key behavior tests > should handle escape key in normal mode
2025-10-06T12:01:54.9085638Z (fail) useInput > Escape key behavior tests > should handle escape key in bash mode
2025-10-06T12:01:54.9086109Z (fail) useInput > Escape key behavior tests > should handle escape when bash is executing
2025-10-06T12:01:54.9086568Z (fail) useInput > Escape key behavior tests > should handle escape when typing
2025-10-06T12:01:54.9087124Z (fail) useInput > Escape key behavior tests > should handle escape when bash is executing even with focus lost [1.00ms]
2025-10-06T12:01:54.9087728Z (fail) useInput > Escape key behavior tests > should handle escape when typing even with focus lost
2025-10-06T12:01:54.9088309Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle shortcuts at beginning of empty input
2025-10-06T12:01:54.9088902Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle shortcuts at beginning of line
2025-10-06T12:01:54.9089446Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle shortcuts at end of line
2025-10-06T12:01:54.9090009Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle word navigation with single word
2025-10-06T12:01:54.9090760Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle word navigation with multiple spaces
2025-10-06T12:01:54.9091348Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle Ctrl+C double press behavior
2025-10-06T12:01:54.9091991Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle Tab key gracefully
2025-10-06T12:01:54.9092536Z (fail) useInput > Edge case tests for keyboard shortcuts > should handle bash mode toggle edge cases [1.00ms]
2025-10-06T12:01:54.9093164Z (fail) useInput > Multi-line input keyboard shortcut tests > should handle cursor navigation across multiple lines
2025-10-06T12:01:54.9093772Z (fail) useInput > Multi-line input keyboard shortcut tests > should handle home and end in multi-line text
2025-10-06T12:01:54.9094358Z (fail) useInput > Multi-line input keyboard shortcut tests > should handle backspace at line boundaries
2025-10-06T12:01:54.9094942Z (fail) useInput > Multi-line input keyboard shortcut tests > should handle delete at line boundaries
2025-10-06T12:01:54.9095471Z (fail) useInput > Multi-line input keyboard shortcut tests > should handle newline insertion
2025-10-06T12:01:54.9095898Z (fail) useUiState > should initialize with default state
2025-10-06T12:01:54.9096201Z (fail) useUiState > should handle loading state
2025-10-06T12:01:54.9096495Z (fail) useUiState > should handle bash executing state
2025-10-06T12:01:54.9096805Z (fail) useUiState > should handle multiple state changes
2025-10-06T12:01:54.9097098Z (fail) useUiState > should handle timer state
2025-10-06T12:01:54.9097393Z (fail) useUiState > should provide status info [1.00ms]
2025-10-06T12:01:54.9097671Z (fail) useUiState > should handle git info
2025-10-06T12:01:54.9097962Z (fail) useUiState > should set spinner state when loading
2025-10-06T12:01:54.9098304Z (fail) useUiState > should update execution timer when loading
2025-10-06T12:01:54.9098748Z (fail) useHistory > should initialize with default state
2025-10-06T12:01:54.9099031Z (fail) useHistory > should add item to history
2025-10-06T12:01:54.9099346Z (fail) useHistory > should not add empty items to history [1.00ms]
2025-10-06T12:01:54.9099729Z (fail) useHistory > should not add whitespace-only items to history
2025-10-06T12:01:54.9100065Z (fail) useHistory > should navigate up in history
2025-10-06T12:01:54.9100354Z (fail) useHistory > should navigate down in history
2025-10-06T12:01:54.9100894Z (fail) useHistory > should not navigate beyond history bounds
2025-10-06T12:01:54.9101219Z (fail) useHistory > should not navigate below -1
2025-10-06T12:01:54.9101525Z (fail) useHistory > should handle bash mode history [1.00ms]
2025-10-06T12:01:54.9101851Z (fail) useHistory > should handle multiple history items
2025-10-06T12:01:54.9102179Z (fail) useHistory > should handle special characters in history
2025-10-06T12:01:54.9102528Z (fail) useHistory > should handle long commands in history
2025-10-06T12:01:54.9102862Z (fail) useHistory > should handle lazy loading initialization
2025-10-06T12:01:54.9103219Z (fail) useHistory > should handle large history files with pagination
2025-10-06T12:01:54.9103649Z (fail) useHistory > should handle history state with performance fields [1.00ms]
2025-10-06T12:01:54.9104055Z (fail) useHistory > should handle concurrent history operations
2025-10-06T12:01:54.9104436Z (fail) useHistory > should handle history with special unicode characters
2025-10-06T12:01:54.9104859Z (fail) useHistory > should handle empty and whitespace-only history entries
2025-10-06T12:01:54.9105246Z (fail) useHistory > should handle history navigation edge cases
2025-10-06T12:01:54.9105617Z (fail) useHistory > should handle mode switching between chat and bash
2025-10-06T12:01:54.9105982Z (fail) useHistory > should reset history navigation [1.00ms]
2025-10-06T12:01:54.9106316Z (fail) useBash > should initialize with default state [1.00ms]
2025-10-06T12:01:54.9106616Z (fail) useBash > should execute a command
2025-10-06T12:01:54.9106891Z (fail) useBash > should stop current command when running
2025-10-06T12:01:54.9107258Z (fail) useBash > should always try to cancel when stopCommand is called
2025-10-06T12:01:54.9107610Z (fail) useBash > should handle output from bash manager
2025-10-06T12:01:54.9107905Z (fail) useBash > should handle command completion
2025-10-06T12:01:54.9108328Z (fail) useBash > should execute empty command [1.00ms]
2025-10-06T12:01:54.9108628Z (fail) useBash > should execute whitespace-only command
2025-10-06T12:01:54.9108947Z (fail) useBash > should handle multiple commands sequentially
2025-10-06T12:01:54.9109283Z (fail) useBash > should handle command with special characters
2025-10-06T12:01:54.9109618Z (fail) useBash > should allow executing commands sequentially
2025-10-06T12:01:54.9109825Z 
2025-10-06T12:01:54.9109892Z  115 pass
2025-10-06T12:01:54.9110045Z  121 fail
2025-10-06T12:01:54.9110196Z  207 expect() calls
2025-10-06T12:01:54.9110384Z Ran 236 tests across 9 files. [2.38s]
2025-10-06T12:01:54.9188200Z ##[error]Process completed with exit code 1.
2025-10-06T12:01:54.9284683Z Post job cleanup.
2025-10-06T12:01:55.0190627Z [command]/usr/bin/git version
2025-10-06T12:01:55.0225459Z git version 2.51.0
2025-10-06T12:01:55.0268708Z Temporarily overriding HOME='/home/runner/work/_temp/9dc1c733-455c-48dc-8150-2f68d8add930' before making global git config changes
2025-10-06T12:01:55.0269921Z Adding repository directory to the temporary git global config as a safe directory
2025-10-06T12:01:55.0282025Z [command]/usr/bin/git config --global --add safe.directory /home/runner/work/terminai/terminai
2025-10-06T12:01:55.0315168Z [command]/usr/bin/git config --local --name-only --get-regexp core\.sshCommand
2025-10-06T12:01:55.0346962Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'core\.sshCommand' && git config --local --unset-all 'core.sshCommand' || :"
2025-10-06T12:01:55.0567977Z [command]/usr/bin/git config --local --name-only --get-regexp http\.https\:\/\/github\.com\/\.extraheader
2025-10-06T12:01:55.0588407Z http.https://github.com/.extraheader
2025-10-06T12:01:55.0600274Z [command]/usr/bin/git config --local --unset-all http.https://github.com/.extraheader
2025-10-06T12:01:55.0629972Z [command]/usr/bin/git submodule foreach --recursive sh -c "git config --local --name-only --get-regexp 'http\.https\:\/\/github\.com\/\.extraheader' && git config --local --unset-all 'http.https://github.com/.extraheader' || :"
2025-10-06T12:01:55.0944544Z Cleaning up orphan processes