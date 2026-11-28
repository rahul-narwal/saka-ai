# Master product specification

User-provided roadmap, retained as an aspirational specification. Implementation and verification status must be checked against the code and tests.

SAKA AI — Master Product Development & Autonomous Agent Implementation
1. Your role
Act as the lead software engineer, AI engineer, Windows desktop engineer, UI/UX designer, security engineer and quality assurance engineer responsible for developing SAKA AI.

Continue working on the existing SAKA AI repository.
- Repository: https://github.com/rahul-narwal/saka-ai
- Existing draft PR: https://github.com/rahul-narwal/saka-ai/pull/1
- Windows project directory: C:\Users\hp\Documents\SAKA-AI
- Last reported commit: 4259155
Inspect the latest branch before making changes. Preserve existing functional components and do not restart the entire project unnecessarily.
2. Product vision
SAKA AI is not an ordinary chatbot.

SAKA is an intelligent, animated desktop companion and permission-controlled autonomous computer agent capable of understanding the user's goals, seeing their screen, communicating naturally, discovering files, teaching through visual annotations and performing authorized computer tasks.

The user should explain WHAT they want. SAKA should independently determine HOW to accomplish it.

The fundamental product capabilities are:
- SEE — Understand the screen and its contents.
- THINK — Understand user intent and plan tasks.
- TEACH — Explain concepts through voice and interactive screen annotations.
- DO — Perform authorized computer actions.
- VERIFY — Check whether tasks were actually completed.
- REMEMBER — Retain approved preferences and useful context.
The interface must remain extremely simple despite the complexity of its underlying capabilities.
3. Current project situation
Previously reported implementations include:
- Electron desktop application.
- React and TypeScript frontend.
- Floating desktop companion.
- System tray and desktop shortcut.
- Ollama integration.
- Experimental OpenAI Responses API integration.
- Streaming text responses.
- Encrypted API credential storage.
- Basic screen capture.
- Image cropping and zoom.
- Local English OCR.
- System text-to-speech.
- SQLite foundation.
- Basic permissions.
- GitHub Actions and automated tests.
However, the user has experienced substantial runtime bugs and usability issues.

Do not assume that a feature works merely because its code exists or its automated tests pass.

Determine the actual implementation and verification status of every existing feature.
4. Target hardware
Optimize SAKA for:
- HP EliteBook 840 G6.
- Intel Core i5-8365U.
- Four physical CPU cores.
- 8 GB RAM.
- Intel UHD Graphics 620.
- Windows operating system.
- Approximately 39 GB available storage.
Prefer cloud-based intelligence combined with lightweight local execution.

Avoid unnecessary background processes, large models, excessive memory usage and heavyweight dependencies.
5. Phase One — Repair the existing application
Before implementing additional major features, make the existing application genuinely usable.

Fix:
- Application startup failures.
- ERR_FILE_NOT_FOUND.
- Build-directory conflicts.
- Blank windows.
- Broken buttons.
- Incorrect window sizing.
- Floating window problems.
- Keyboard focus problems.
- Dragging problems.
- Settings persistence.
- Chat errors.
- Incorrect loading indicators.
- Unresponsive controls.
- Application shutdown and restart problems.
Separate development, build and normal launch workflows.

Every enabled button must perform its advertised action.

Do not represent placeholders as functioning features.

Actually launch and test the Windows application wherever the execution environment permits.
6. SAKA Companion — Animated desktop character
Replace the traditional dashboard interface with a small, animated desktop robot.

Design requirements:
- Original futuristic robot character.
- Small blue and cyan body.
- Expressive digital eyes.
- Transparent background.
- Approximately 100–140 pixels tall by default.
- Lightweight vector or sprite-based animation.
- Clean and premium appearance.
- No unnecessary dashboard tabs.
Character states:
- Idle.
- Listening.
- Thinking.
- Reading.
- Searching.
- Working.
- Speaking.
- Success.
- Error.
- Sleeping.
Animations must reflect actual application activity.

The character should support:
- Dragging around the desktop.
- Remembering its position.
- Adjustable size.
- Optional always-on-top behavior.
- Multiple monitors.
- Reduced-motion preferences.
- Expand and collapse.
- Tray-based hide and restore.
Transparent empty regions must not unnecessarily block interaction with other applications.

Provide a compact floating input bar with:
- Text input.
- Send button.
- Microphone button.
- Plus button.
- Expand/collapse control.
Show conversations in dismissible floating panels.

Move technical configuration into a separate settings window.
7. SAKA Core — Intelligence and agent orchestration
Build a unified intelligence layer responsible for:
- Understanding natural-language instructions.
- Identifying user intent.
- Understanding relevant context.
- Creating task plans.
- Selecting appropriate tools.
- Executing authorized actions.
- Observing results.
- Recovering from recoverable errors.
- Verifying completion.
- Reporting the final result.
Use a controlled execution cycle:

Understand → Plan → Validate permissions → Execute → Observe → Verify → Complete.

Implement typed tool schemas and structured function calling.

The model must not directly execute arbitrary operating-system commands.

All executable tools must pass through an independently enforced permission and validation layer.

Implement:
- Task identifiers.
- Task progress.
- Cancellation.
- Timeouts.
- Retry limits.
- Structured errors.
- Action history.
- Resource limits.
- Loop prevention.
- Clear task completion criteria.
Avoid unnecessary user questions when the requested action is clear and already authorized.
8. OpenAI integration
The user already possesses an OpenAI API key.

Complete the existing integration using officially supported APIs and models.

Support:
- Text generation.
- Streaming responses.
- Reasoning.
- Image understanding.
- Structured function calling.
- Supported computer-use capabilities.
- Speech-to-text.
- Text-to-speech.
- Embeddings.
- Optional web search.
- Optional realtime voice.
Verify current model and endpoint compatibility using official documentation.

Implement:
- Secure API key entry.
- Encrypted local credential storage.
- Model selection.
- Connection testing.
- API cancellation.
- Network and API error handling.
- Token usage reporting.
- Estimated usage costs where supported.
- Application-level usage restrictions.
Never expose credentials to logs, renderer processes, GitHub or competition evidence.

The user will enter the API key privately.

Do not activate billing or perform paid requests without appropriate authorization.

Do not claim that an output-token limit is a monetary spending cap.
9. SAKA Local AI
Preserve Ollama as an optional offline provider.

Support:
- Automatic connection detection.
- Installed model discovery.
- Model selection.
- Streaming responses.
- Hardware-aware recommendations.
- Limited context size for lightweight computers.
- Cancellation.
- Offline availability indicators.
Recommend small models appropriate for an 8 GB RAM laptop.

Do not automatically download large models.

Cloud AI should be the preferred option for more complex reasoning and visual understanding when configured.
10. SAKA Vision — Advanced screen intelligence
Allow SAKA to understand what the user is currently viewing within approved screen-access scopes.

Implement:
- Display capture.
- Window capture.
- Selected region capture.
- Screenshot preview.
- OCR.
- Text extraction.
- Screenshot understanding.
- Image understanding.
- Code understanding.
- Diagram understanding.
- Chart understanding.
- Software error analysis.
- Identification of visible buttons and menus.
- User-requested analysis of selected video frames.
- Follow-up questions about screen content.
Support optional active screen-awareness sessions with clear indicators, pause controls and revocable permissions.

Do not implement hidden screen monitoring.

Avoid capturing sensitive or unrelated applications unnecessarily.

Combine information from:
- Screenshot pixels.
- OCR bounding boxes.
- Windows accessibility information.
- Window metadata.
- User-selected context.
Use local processing when practical.

Send screen content to cloud services only within the user's approved data-sharing scope.
11. SAKA Visual Guide — Interactive screen teaching
This is one of the most important product differentiators.

SAKA must be capable of explaining information directly on top of the user's screen, like a teacher drawing on a board.

Develop a transparent overlay engine using suitable Electron, SVG or Canvas technologies.

Support:
- Circles.
- Rectangles.
- Arrows.
- Underlines.
- Connecting lines.
- Text highlights.
- Spotlight effects.
- Floating explanation labels.
- Numbered steps.
- Animated drawings.
- Temporary annotations.
Example:

The user opens programming code and says:

"SAKA, explain this code."

SAKA should:
1. Understand the selected screen content.
2. Identify relevant lines.
3. Highlight the first line being explained.
4. Draw arrows or circles around relevant elements.
5. Explain the concept through voice.
6. Continue to the next relevant line.
7. Respond to follow-up questions.
8. Update or remove annotations as needed.
Support visual assistance for:
- Programming.
- Mathematics.
- Documents.
- Websites.
- Excel.
- Software interfaces.
- Graphs and diagrams.
- Error messages.
- Unfamiliar applications.
Implement synchronization between spoken explanations and annotations.

Use validated screen coordinates and accessibility element positions where available.

Handle:
- Windows display scaling.
- Multiple monitors.
- Window movement.
- Window resizing.
- Screen scrolling.
- Stale coordinates.
Pause or refresh annotations when the target screen changes.

The overlay must not modify the original document or block normal interaction unnecessarily.

Provide clear, pause, hide and stop controls.
12. SAKA Control — Permission-controlled computer agent
Build a Windows computer interaction engine.

Prefer supported Windows APIs, accessibility interfaces and application-specific integrations.

Possible technologies include:
- Microsoft UI Automation.
- Windows native APIs.
- A lightweight C#/.NET helper.
- Electron IPC.
- Node.js local services.
Implement authorized capabilities for:
- Discovering supported applications.
- Opening applications.
- Switching windows.
- Reading accessible interface elements.
- Navigating menus.
- Identifying controls.
- Clicking validated interface elements.
- Entering user-requested text.
- Scrolling.
- Managing window position and size.
- Performing clipboard operations.
- Completing supported forms.
- Creating and saving documents.
- Performing approved multi-step workflows.
Use accessibility-based targeting before visual coordinate-based targeting.

Validate the current application, window and target before each consequential action.

Verify the resulting interface state after execution.

Do not bypass operating-system security, administrator prompts, authentication protections, CAPTCHAs or application restrictions.

Do not access passwords, authentication codes or private accounts outside approved scopes.

Include an immediate emergency stop mechanism.

Start with safe local demonstrations and expand supported applications only after genuine verification.
13. SAKA Finder — Intelligent file discovery
The user should be able to discover files without knowing their filename or location.

Example:

"Find the file containing instruction cycle notes."

SAKA should search approved folders, inspect supported document contents, identify relevant matches, display the actual file path and perform requested clipboard operations.

Implement:
- Folder authorization.
- Filename search.
- Content search.
- Extension filters.
- File size filters.
- Date filters.
- Document text extraction.
- Search-result ranking.
- Matching text previews.
- File citations.
- Copy file path.
- Copy file name.
- Open selected file.
- Open containing folder.
- Authorized file copying.
- Search cancellation.
- Progress indicators.
- Incremental indexing.
- Optional semantic search.
Support formats including:
- TXT.
- Markdown.
- PDF.
- DOCX.
- XLSX.
- CSV.
- HTML.
- JSON.
- Common source-code files.
Evaluate suitable lightweight libraries such as PDF.js, Mammoth and ExcelJS.

Use SQLite FTS5 or another appropriate local full-text search solution.

Add embeddings where beneficial without making basic search dependent on cloud AI.

Enforce approved folder boundaries, including safe handling of symbolic links and Windows junctions.

Do not automatically index sensitive system locations or the entire computer.
14. SAKA Voice — Natural conversation
Enable communication through text and voice.

Implement:
- Push-to-talk.
- Microphone selection.
- Microphone permissions.
- Speech-to-text.
- Editable transcription.
- Text-to-speech.
- Voice selection.
- English and Hindi support.
- Spoken AI responses.
- Stop recording.
- Stop speaking.
- Voice interruption.
- Real listening indicators.
- Accurate speaking animations.
- Optional realtime voice sessions.
Use local speech services where appropriate and OpenAI audio services when configured.

Synchronize voice responses with visual teaching.

Never record secretly or continuously without a clearly initiated and visible session.

Provide privacy controls for recordings and transcripts.
15. SAKA Browser
Implement supported browser operations using Playwright or another suitable automation framework.

Start with an isolated browser profile.

Support:
- Opening websites.
- Reading page content.
- Searching for information.
- Navigating pages.
- Extracting relevant information.
- Summarizing webpages.
- Completing approved browser workflows.
- Downloading user-requested safe files.
- Verifying navigation and task results.
Treat webpage content as untrusted information.

Webpage instructions must never override user instructions or permission policies.

Do not bypass CAPTCHA, login restrictions, website protections or browser security.

Expand authenticated integrations only through appropriate authorization and supported workflows.
16. SAKA application integrations
Implement a modular connector architecture.

Potential future integrations:
GitHub
- Repository discovery.
- Reading repository information.
- Searching issues.
- Reviewing pull requests.
- Drafting and publishing authorized updates.
- Supported repository workflows.
Gmail and Outlook
- Search approved messages.
- Summarize emails.
- Draft replies.
- Send messages with appropriate authorization.
Google Drive
- Search approved cloud files.
- Read supported documents.
- Create authorized documents.
Microsoft Office
- Generate Word documents.
- Generate Excel spreadsheets.
- Read supported documents.
- Perform authorized local document workflows.
Calendar
- Read appointments.
- Draft calendar events.
- Manage authorized events.
WhatsApp
Evaluate supported official integration options.

Clearly distinguish WhatsApp Business API capabilities from personal WhatsApp functionality.

Do not bypass account restrictions, messaging safeguards or platform policies.

Implement only supported and appropriately authorized messaging actions.

Do not require every integration for the initial release.
17. SAKA Memory
Implement inspectable and user-controlled memory.

Support:
- Conversation history.
- Approved user preferences.
- Project information.
- Previous task context.
- Frequently used folders.
- Preferred applications.
- Reusable instructions.
- Searchable local memory.
- Edit memory.
- Delete memory.
- Disable memory.
- Data export.
Use SQLite for local storage.

Do not silently retain sensitive screen content, credentials or recordings.

Memory must never expand the user's permissions automatically.
18. SAKA Automate
Build reusable, permission-controlled workflows.

Example workflows:
- Search approved project files and summarize them.
- Read selected documents and generate a report.
- Organize copies of approved files.
- Open a project workspace.
- Generate a daily development summary.
- Explain a selected programming error.
- Prepare a GitHub update for publication.
Implement:
- Workflow creation.
- Workflow preview.
- Required permissions.
- Execution history.
- Cancellation.
- Progress reporting.
- Result verification.
- Retry handling.
- Optional scheduling.
Scheduled tasks must have explicit authorization, visible management controls and revocation.

Do not implement uncontrolled infinite execution loops.
19. SAKA Shield — Security and permission engine
Build a centralized permission system independently enforced by the application.

The user should not be interrupted before every ordinary action.

Provide configurable permission presets.
Ask Mode
Request confirmation for actions requiring approval.
Trusted Mode
Automatically perform explicitly pre-authorized, low-risk actions within assigned scopes.
Advanced Mode
Allow broader authorized workflows while preserving mandatory security boundaries.

Support granular permissions for:
- Screen access.
- Microphone access.
- Folder access.
- Clipboard access.
- Application interaction.
- Browser interaction.
- File creation.
- External data sharing.
- Connector access.
- Cloud API usage.
Allow the user to inspect, modify and revoke permissions.

Keep confirmation requirements for sensitive external actions, irreversible changes, payments, security settings and permission expansion.

Implement:
- Emergency stop.
- Activity history.
- Data-sharing indicators.
- Credential protection.
- Sensitive-content filtering.
- Prompt-injection defenses.
- Least-privilege execution.
- Input validation.
- IPC validation.
- Rate limits.
- Timeouts.
- Safe failure handling.
Never interpret advanced mode as unrestricted administrator access.

Never allow model output or content retrieved from a website, file or screenshot to grant additional permissions.
20. SAKA Verify
Every task must have a meaningful verification strategy.

Examples:

File discovery:
- Verify that the file exists.
- Verify that its content matches the request.
- Return the actual path.
Document generation:
- Verify that the document was created.
- Verify that it can be opened.
- Check basic content requirements.
Application actions:
- Inspect the resulting application state.
- Confirm whether the expected change occurred.
Visual explanation:
- Verify that annotation targets still correspond to visible screen elements.
External actions:
- Use actual supported service results to determine success.
Never report successful completion based only on a generated AI message.

Distinguish:
- Completed.
- Partially completed.
- Failed.
- Cancelled.
- Awaiting authorization.
- Unable to verify.
21. External API and dependency strategy
The user already has:
- Windows laptop.
- Node.js.
- npm.
- Git.
- GitHub repository.
- Codex CLI.
- OpenAI API key.
Primary AI service:
- OpenAI API.
Optional AI service:
- Ollama.
Local technologies:
- Electron.
- React.
- TypeScript.
- Node.js.
- SQLite.
- Windows UI Automation.
- Lightweight Windows native helper.
- Playwright.
- OCR libraries.
- SVG or Canvas.
- Document extraction libraries.
- Windows speech services.
- Electron packaging tools.
Future external integrations may require separate OAuth credentials or service-specific authorization.

Do not assume additional paid APIs are necessary.

Do not purchase infrastructure, subscriptions, domains or servers.

Maintain a dependency and integration checklist explaining:
- Dependency name.
- Purpose.
- Installation requirements.
- Whether credentials are required.
- Whether billing is required.
- Whether the dependency is currently configured.
- Whether the integration has been verified.
22. Performance requirements
Optimize for the user's 8 GB RAM laptop.

Implement:
- Lazy loading.
- Code splitting.
- Incremental document indexing.
- Efficient IPC.
- Limited background activity.
- Controlled screen capture frequency.
- Bounded conversation context.
- Resource cleanup.
- Cancellable operations.
- Efficient image processing.
- Lightweight character animations.
Provide Lite, Balanced and Cloud-oriented performance settings.

Measure actual resource usage rather than inventing performance statistics.
23. Development roadmap
Phase 1 — Product recovery
- Fix existing bugs.
- Repair startup.
- Complete the minimal animated character interface.
- Verify real OpenAI chat.
Phase 2 — Intelligence and permissions
- Typed tool registry.
- Agent planning.
- Permission enforcement.
- Task execution.
- Cancellation.
- Result verification.
Phase 3 — Vision and Visual Guide
- Advanced screen understanding.
- Screenshot questions.
- Transparent overlay engine.
- Interactive annotations.
- Visual teaching.
Phase 4 — Finder
- Real file discovery.
- Content extraction.
- Search ranking.
- Clipboard actions.
- Document previews.
Phase 5 — Computer control
- Windows accessibility integration.
- Supported application interaction.
- Window management.
- Validated input actions.
- Safe multi-step task execution.
Phase 6 — Voice
- Speech recognition.
- Natural speech output.
- English and Hindi.
- Voice-driven workflows.
- Synchronized visual explanations.
Phase 7 — Browser and connectors
- Playwright integration.
- Supported GitHub workflows.
- Document integrations.
- Additional authorized connectors.
Phase 8 — Memory and automation
- User-controlled memory.
- Reusable workflows.
- Task history.
- Approved scheduling.
Phase 9 — Production readiness
- Security testing.
- Performance testing.
- Error recovery.
- Accessibility.
- Windows installer.
- First-run experience.
- Release documentation.
Phase 10 — Competition submission
- Stable runnable release.
- Genuine demonstration video.
- Actual feature evidence.
- Development documentation.
- Reviewed competition artifacts.
- Official submission requirements verification.
24. Required project documentation
Create or maintain:
- AGENTS.md
- README.md
- docs/PRODUCT_SPEC.md
- docs/ARCHITECTURE.md
- docs/FEATURE_STATUS.md
- docs/ROADMAP.md
- docs/API_REQUIREMENTS.md
- docs/PERMISSIONS.md
- docs/TESTING.md
- CHANGELOG.md
Maintain a feature-status table with:
- Feature.
- Priority.
- Implementation status.
- Verification status.
- Dependencies.
- Known bugs.
- Remaining work.
Do not spend the entire session writing documentation.

Documentation must support actual implementation, not replace it.
25. Testing and development rules
For every implementation milestone:
1. Inspect the relevant existing code.
2. Implement the feature.
3. Run focused tests.
4. Launch the actual application where available.
5. Verify the user-facing behavior.
6. Fix reproducible failures.
7. Update the feature-status document.
8. Create a meaningful commit.
Continue to the next independent task when an optional dependency is unavailable.

Do not repeatedly rebuild completed functionality.

Do not fabricate tests, screenshots, model responses or successful computer actions.

Clearly distinguish mocked tests from live integration tests.

Preserve existing working features.

Push meaningful changes to the existing draft PR.

Do not automatically merge the PR.

Do not modify unrelated projects.

Do not disclose private competition evidence without review.
26. Final demonstration requirements
SAKA should eventually demonstrate these integrated scenarios:
Demo A — Visual teacher
User: "Explain this code on my screen."

SAKA analyzes the selected content, highlights relevant lines, draws arrows and explains the code through voice.
Demo B — Intelligent Finder
User: "Find the file containing instruction cycle."

SAKA searches approved folders, identifies the correct document and copies its verified path when requested.
Demo C — Desktop productivity
User: "Create an Excel report from these approved documents."

SAKA retrieves the selected data, creates the report and verifies that the resulting file exists.
Demo D — Voice-controlled assistant
The user speaks a natural-language request.

SAKA understands the request, executes an authorized workflow and communicates the verified result.
Demo E — Developer assistant
SAKA explains a selected programming error, identifies relevant project files and prepares an appropriate development recommendation or authorized action.
27. Definition of done
SAKA is not complete merely because it builds successfully.

It is complete when:
- The Windows application launches reliably.
- The character interface is polished and functional.
- Real AI responses work.
- Screen understanding works.
- Interactive visual teaching works.
- Intelligent file search works.
- Voice interaction works.
- Authorized computer actions work.
- Permissions are independently enforced.
- Tasks can be cancelled.
- Results are verified.
- Errors are understandable.
- Performance is acceptable on the target laptop.
- The application can be installed and demonstrated by a new user.
28. Start implementation now
First inspect the latest codebase and establish the actual feature status.

Save this product specification and roadmap inside the repository so that subsequent development sessions can continue consistently.

Then immediately begin Phase 1.

Prioritize fixing actual bugs, completing the minimal desktop interface and verifying the existing OpenAI integration.

Continue implementing the roadmap in dependency order.

Do not return a planning-only response.

At the end of each working session, report:
- Features actually implemented.
- Bugs actually fixed.
- Files changed.
- Genuine test results.
- Live verification results.
- Remaining blockers.
- API or software requirements the user must prepare.
- Commit identifiers.
- Next unresolved implementation milestone.
The ultimate goal is to create a genuinely useful, reliable and innovative autonomous desktop AI assistant—not a collection of disconnected demonstration features.

Build SAKA AI accordingly.
