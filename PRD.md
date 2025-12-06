# Multimedia Viewer Application

A powerful, browser-based multimedia application that handles audio, video, image viewing, and document viewing (PDF, Office, text files) with advanced features including tabbed navigation, zoom/pan controls, playlist management, theme customization, syntax highlighting, and an intuitive interface for seamless media consumption.

**Experience Qualities**:
1. **Immersive** - Full-screen capable viewer with distraction-free viewing that puts content first
2. **Responsive** - Instant feedback to all controls with smooth transitions, real-time progress tracking, and fluid image manipulation
3. **Intuitive** - Clear, recognizable controls that work exactly as expected without learning curve

**Complexity Level**: Complex Application (advanced functionality with multiple views)
This is a sophisticated multimedia application with tabbed interface for images, documents (PDF, Office, text), playlist management for media, advanced image controls (zoom, pan, pre-loading), document rendering with syntax highlighting, file handling, playback controls, and theme switching - requiring careful state management across multiple independent viewers.

## Essential Features

### File Selection & Loading
- **Functionality**: Accept media files via file picker or drag-and-drop interface
- **Purpose**: Enable users to load their media content into the player easily
- **Trigger**: Click "Open File(s)" button or drag files onto the drop zone
- **Progression**: User clicks/drags → File picker opens/drop zone activates → Files validated → Playlist updated → First file loads automatically
- **Success criteria**: Files load without errors, playlist displays all valid media files, playback begins immediately

### Video/Audio Playback
- **Functionality**: Play standard web-compatible media formats (mp4, webm, mp3, ogg, wav)
- **Purpose**: Core function - allow users to watch videos and listen to audio
- **Trigger**: File loads automatically or user clicks play button
- **Progression**: Media loads → Playback begins → Progress bar updates in real-time → Media completes
- **Success criteria**: Smooth playback without buffering, accurate progress tracking, proper audio/video sync

### Playback Controls
- **Functionality**: Play, Pause, Stop, Volume adjustment, Seek via progress bar
- **Purpose**: Give users complete control over their playback experience
- **Trigger**: User interacts with control buttons or progress bar
- **Progression**: User clicks control → State changes immediately → Visual feedback confirms action → Playback responds
- **Success criteria**: All controls respond within 100ms, state persists correctly, visual feedback matches actual state

### Playlist Navigation
- **Functionality**: Previous/Next buttons cycle through loaded media files in sequence
- **Purpose**: Enable continuous listening/watching without manual file selection
- **Trigger**: User clicks Previous/Next or media completes naturally
- **Progression**: User clicks → Current index updates → New file loads → Playback begins automatically
- **Success criteria**: Navigation wraps around playlist ends, maintains playback state, loads files without delay

### Theme Toggle
- **Functionality**: Switch between dark and light visual themes
- **Purpose**: Adapt to user preference and viewing environment
- **Trigger**: User clicks theme toggle button
- **Progression**: User clicks → Theme preference saved → CSS variables update → Interface re-renders with new theme
- **Success criteria**: Theme persists across sessions, all UI elements adapt properly, transition is smooth

### Playlist Management
- **Functionality**: Display current playlist, highlight active track, show track metadata
- **Purpose**: Give users visibility into their queue and easy access to any track
- **Trigger**: Files are loaded or user opens playlist panel
- **Progression**: Files load → Metadata extracted → List renders → User clicks track → That track plays
- **Success criteria**: Playlist accurately reflects loaded files, active track is visually distinct, direct selection works

### Image Viewer with Tabs
- **Functionality**: Open multiple images simultaneously in independent tabs with full zoom/pan controls
- **Purpose**: Enable efficient image viewing and comparison across multiple files
- **Trigger**: User drops image files or selects from collection
- **Progression**: Image loads → New tab created → User can zoom (mouse wheel) → Pan (drag) → Navigate between tabs → Switch images with prev/next
- **Success criteria**: Smooth tab switching, responsive zoom/pan, instant image display via pre-loading

### Image Navigation & Pre-loading
- **Functionality**: Navigate through image collection with Previous/Next buttons while pre-loading adjacent images
- **Purpose**: Provide instant, seamless navigation through large image collections
- **Trigger**: User clicks Previous/Next or uses keyboard shortcuts
- **Progression**: User navigates → Adjacent images pre-loaded in background → Instant display when selected
- **Success criteria**: Zero loading delay for adjacent images, efficient memory management, smooth transitions

### Advanced Image Controls
- **Functionality**: Mouse wheel zoom (centered on cursor), click-and-drag panning, zoom fit/reset
- **Purpose**: Allow detailed inspection and comfortable viewing of images at any size
- **Trigger**: Mouse wheel scroll, click and drag on image, zoom control buttons
- **Progression**: User scrolls → Image scales around cursor position → User drags → Image pans within viewport → Reset returns to fit
- **Success criteria**: Smooth zoom without lag, accurate cursor-based zoom center, natural pan feel, proper bounds checking

### Tab Management
- **Functionality**: Create, switch, and close image viewer tabs independently
- **Purpose**: Support multi-image workflows and easy comparison between images
- **Trigger**: New image opens (new tab), user clicks tab, user closes tab
- **Progression**: Image opens → Tab appears in bar → User clicks tab → That viewer becomes active → Close button removes tab
- **Success criteria**: Each tab maintains independent state (zoom, pan, position), smooth tab switching, clear active indicator

### Image Collection Management
- **Functionality**: Remove images from collection, view current position in collection
- **Purpose**: Let users curate their viewing session and track progress
- **Trigger**: User clicks remove button on image
- **Progression**: User confirms → Image removed from collection → Navigation adjusts → Next image displayed or tab closes if last
- **Success criteria**: Safe removal with confirmation, proper index adjustment, graceful handling of last image removal

### Document Viewing (Text/Code)
- **Functionality**: Display text and code files (.txt, .xml, .json, .log, .js, .ts, etc.) with syntax highlighting
- **Purpose**: Enable quick review and inspection of text-based documents with proper formatting
- **Trigger**: User drops or opens text/code files
- **Progression**: File loads → Content parsed → Syntax highlighted based on file extension → Displayed in scrollable viewer with copy functionality
- **Success criteria**: Text renders correctly, syntax highlighting applied appropriately, text selection and copying works smoothly, zoom controls function properly

### Document Viewing (PDF)
- **Functionality**: Render PDF files with high fidelity using pdf.js, with page navigation and text selection
- **Purpose**: View PDF documents with professional quality rendering and interaction
- **Trigger**: User drops or opens PDF files
- **Progression**: PDF loads → First page renders → User can navigate pages → Text and images can be selected and copied → Zoom controls adjust view scale
- **Success criteria**: PDFs render accurately, page navigation is smooth, text selection works, zoom maintains quality, loading states are clear

### Document Viewing (Office Documents)
- **Functionality**: Parse and display Word (.docx, .doc) and Excel (.xlsx) files with formatting preserved
- **Purpose**: View Office documents with tables, grids, and formatting as close to the original as possible
- **Trigger**: User drops or opens Office files
- **Progression**: File loads → Content parsed via mammoth/sheetjs → HTML representation generated → Displayed with preserved formatting → Text can be selected and copied
- **Success criteria**: Documents render with proper formatting, tables display correctly, text selection works, zoom controls function, sheet tabs visible for Excel files

### Document Tab Management
- **Functionality**: Open multiple documents in independent tabs with zoom controls
- **Purpose**: Enable efficient document review and comparison across multiple files
- **Trigger**: New document opens (new tab), user clicks tab, user closes tab
- **Progression**: Document opens → Tab appears in bar → User clicks tab → That document becomes active → Close button removes tab → Zoom controls affect active document
- **Success criteria**: Each tab maintains independent state, smooth tab switching, clear active indicator, zoom controls work per-document

## Edge Case Handling

- **Unsupported Format**: Show clear error toast, skip to next valid file, don't crash application
- **Empty Playlist Navigation**: Disable Previous/Next buttons when no files loaded
- **Corrupted File**: Catch playback errors, display error message, auto-advance to next track
- **End of Playlist**: Loop back to beginning or stop based on user preference
- **Large File Loading**: Show loading state, prevent duplicate loads during file processing
- **Rapid Control Clicks**: Debounce state changes to prevent UI thrashing
- **Browser Compatibility**: Fallback to basic controls if advanced features unsupported
- **Maximum Zoom Limits**: Prevent excessive zoom that causes performance issues (max 500%, min 50%)
- **Image Load Failures**: Display error state in tab, allow retry or removal
- **Tab Overflow**: Scroll tab bar horizontally when too many tabs open
- **Memory Management**: Limit pre-loaded images to prevent excessive memory usage (4 images max)
- **Empty Tab State**: Show helpful drop zone when no viewer loaded
- **Concurrent File Drops**: Queue file processing to prevent race conditions
- **PDF Loading Errors**: Show error message with retry option, don't crash viewer
- **Office Parse Failures**: Display error with file details, allow user to continue with other documents
- **Large Text Files**: Efficiently render large text files without freezing UI
- **Text Encoding Issues**: Handle various text encodings gracefully, show readable content when possible

## Design Direction

The design should evoke a sense of **professional media control and visual precision** - like having a high-end audio/video system combined with a professional image viewer at your fingertips. It should feel polished, capable, and focused. The interface should disappear when not needed, letting content take center stage, but provide powerful, accessible controls when required. For image viewing, think gallery-quality presentation with technical capability. The aesthetic should blend premium media players with professional image tools: bold, confident, with technical sophistication balanced by approachability.

## Color Selection

**Cinema Dark Theme** - Inspired by professional video editing suites and high-end home theaters

- **Primary Color**: Deep Slate Blue `oklch(0.25 0.03 250)` - Commands authority without harshness, technical but approachable
- **Secondary Colors**: 
  - Charcoal Base `oklch(0.15 0.01 250)` - Deep background that makes content pop
  - Soft Slate `oklch(0.35 0.02 250)` - Elevated surfaces for controls
- **Accent Color**: Electric Cyan `oklch(0.70 0.15 195)` - Energetic highlight for active states and interactive elements, evokes digital media
- **Foreground/Background Pairings**:
  - Charcoal Base `oklch(0.15 0.01 250)`: Bright White `oklch(0.98 0 0)` - Ratio 14.2:1 ✓
  - Primary Slate `oklch(0.25 0.03 250)`: White `oklch(0.98 0 0)` - Ratio 10.8:1 ✓
  - Soft Slate `oklch(0.35 0.02 250)`: White `oklch(0.98 0 0)` - Ratio 7.9:1 ✓
  - Accent Cyan `oklch(0.70 0.15 195)`: Charcoal Base `oklch(0.15 0.01 250)` - Ratio 8.5:1 ✓

## Font Selection

Typography should convey **technical precision with human warmth** - clear enough for small controls, distinctive enough to feel premium.

- **Primary Font**: **Space Grotesk** - Geometric with character, perfect for UI controls and technical information
- **Secondary Font**: **JetBrains Mono** - For time codes and technical metadata, adds professional edge

**Typographic Hierarchy**:
- H1 (Player Title): Space Grotesk Bold / 24px / tight (-0.02em)
- H2 (Track Title): Space Grotesk SemiBold / 18px / normal
- Body (Controls/Labels): Space Grotesk Regular / 14px / normal
- Small (Time/Metadata): JetBrains Mono Regular / 12px / normal
- Caption (Playlist Items): Space Grotesk Regular / 13px / relaxed (0.01em)

## Animations

**Purposeful motion that reinforces control and responsiveness**

Animations should feel immediate and confident - never sluggish. Use animations to:
- Confirm button presses with subtle scale/color transitions (100ms)
- Smoothly update progress bars in sync with media (requestAnimationFrame)
- Ease theme transitions to prevent jarring switches (250ms)
- Animate playlist item highlights with smooth color shifts (150ms)
- Provide satisfying volume slider feedback with immediate visual response
- Subtle bounce on play/pause state changes to feel tactile (200ms)

Balance: Most interactions should be crisp and instant. Save more expressive animations (gentle bounces, smooth slides) for state changes that benefit from visual continuity like track switching or panel reveals.

## Component Selection

**Components**:
- **Button** (Shadcn) - All control buttons (play, pause, stop, zoom, etc.) with custom icon sizing
- **Slider** (Shadcn) - Volume control and seek bar, customized for media context
- **Card** (Shadcn) - Media area container, image viewer, and playlist panel
- **ScrollArea** (Shadcn) - Playlist overflow and tab bar scrolling
- **Progress** (Shadcn) - Loading states for file processing
- **Switch** (Shadcn) - Theme toggle control
- **Separator** (Shadcn) - Visual breaks between control groups
- **Tabs** (Shadcn) - Image viewer tab system with custom close buttons
- **AlertDialog** (Shadcn) - Confirmation for image removal from collection
- **Badge** (Shadcn) - Image counter display (1/23)

**Customizations**:
- Custom video/audio element wrapper component for unified playback interface
- Custom image viewer component with zoom/pan state management
- Custom tab component with close button and overflow handling
- Custom waveform-style progress bar with hover preview
- Custom playlist item component with metadata display and selection state
- Drag-and-drop zone component with visual feedback states
- Custom time display component with elapsed/remaining toggle
- Custom image pre-loader utility for background loading
- Custom text viewer with syntax highlighting (highlight.js integration)
- Custom PDF viewer with page navigation (pdf.js integration)
- Custom Office document viewer (mammoth/sheetjs integration)
- Custom document tab manager with independent zoom controls per document

**States**:
- Buttons: Subtle scale on hover (scale-105), accent color on active, muted when disabled
- Sliders: Accent thumb with shadow, thicker track on hover, smooth value updates
- Playlist items: Subtle background shift on hover, accent border when active, muted text when unavailable
- Tabs: Accent border bottom when active, close button appears on hover, subtle background when inactive
- Drop zone: Dashed border pulses on drag-over, solid accent border on valid drop
- Theme toggle: Smooth icon transition with rotation, color shift matches theme
- Image viewer: Cursor changes for pan mode, zoom indicator on scroll, loading spinner for new images

**Icon Selection** (Phosphor Icons):
- Play: `Play` - Universally recognized
- Pause: `Pause` - Clear two-bar pause icon
- Stop: `Stop` - Square stop icon
- Previous: `SkipBack` / `CaretLeft` - Clear directional
- Next: `SkipForward` / `CaretRight` - Directional
- Volume: `SpeakerHigh` / `SpeakerLow` / `SpeakerSlash` - Contextual based on level
- Theme: `Moon` / `Sun` - Classic theme indicators
- Playlist: `List` - Simple list icon
- Upload: `Upload` or `FilePlus` - For file selection
- Zoom In: `MagnifyingGlassPlus` - Clear zoom indicator
- Zoom Out: `MagnifyingGlassMinus` - Reduce zoom
- Fit: `ArrowsOut` - Fit to screen
- Delete: `Trash` - Remove from collection
- Close Tab: `X` - Close current tab
- Image: `Image` - Image file indicator
- Text File: `FileText` - Text document indicator
- PDF: `FilePdf` - PDF document indicator
- Word Doc: `FileDoc` - Word document indicator
- Excel: `Table` - Spreadsheet indicator
- Copy: `Copy` - Copy to clipboard
- Check: `Check` - Confirmation indicator

**Spacing**:
- Control button groups: gap-2 (8px)
- Major sections: gap-6 (24px)
- Playlist padding: p-4 (16px)
- Card padding: p-6 (24px)
- Media area margin: m-4 (16px)
- Inline controls: gap-3 (12px)
- Tab bar: gap-1 (4px)
- Image viewer: Full viewport with controlled padding
- Document viewer: p-8 (32px) for content padding
- Code viewer: p-6 (24px) with proper line spacing

**Mobile**:
- Stack controls vertically below media on <768px
- Enlarge touch targets to minimum 44px
- Simplify playlist to drawer overlay instead of side panel
- Hide less critical controls (stop button) on smallest screens
- Make progress bar taller for easier seeking
- Full-width media player with controls overlaying on tap
- Tabs scroll horizontally with swipe gesture
- Zoom controls appear as overlay buttons on images and documents
- Pinch-to-zoom support for touch devices
- Document viewers adapt to smaller screens with responsive text sizing
- Code viewers maintain readability with horizontal scrolling when needed
