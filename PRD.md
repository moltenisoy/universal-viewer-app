# Media Player Application

A powerful, browser-based multimedia player that handles audio and video playback with playlist management, theme customization, and an intuitive interface for seamless media consumption.

**Experience Qualities**:
1. **Immersive** - Full-screen capable player with distraction-free viewing that puts content first
2. **Responsive** - Instant feedback to all controls with smooth transitions and real-time progress tracking
3. **Intuitive** - Clear, recognizable controls that work exactly as expected without learning curve

**Complexity Level**: Light Application (multiple features with basic state)
This is a focused media player with playlist management, file handling, playback controls, and theme switching - classic light application territory without the complexity of multi-view navigation or advanced data relationships.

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

## Edge Case Handling

- **Unsupported Format**: Show clear error toast, skip to next valid file, don't crash player
- **Empty Playlist Navigation**: Disable Previous/Next buttons when no files loaded
- **Corrupted File**: Catch playback errors, display error message, auto-advance to next track
- **End of Playlist**: Loop back to beginning or stop based on user preference
- **Large File Loading**: Show loading state, prevent duplicate loads during file processing
- **Rapid Control Clicks**: Debounce state changes to prevent UI thrashing
- **Browser Compatibility**: Fallback to basic controls if advanced features unsupported

## Design Direction

The design should evoke a sense of **professional media control** - like having a high-end audio/video system at your fingertips. It should feel polished, capable, and focused. The interface should disappear when not needed, letting content take center stage, but provide powerful, accessible controls when required. Think of the aesthetic of premium media players: bold, confident, with a touch of technical sophistication balanced by approachability.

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
- **Button** (Shadcn) - All control buttons (play, pause, stop, etc.) with custom icon sizing
- **Slider** (Shadcn) - Volume control and seek bar, customized for media context
- **Card** (Shadcn) - Media area container and playlist panel
- **ScrollArea** (Shadcn) - Playlist overflow handling
- **Progress** (Shadcn) - Loading states for file processing
- **Switch** (Shadcn) - Theme toggle control
- **Separator** (Shadcn) - Visual breaks between control groups

**Customizations**:
- Custom video/audio element wrapper component for unified playback interface
- Custom waveform-style progress bar with hover preview
- Custom playlist item component with metadata display and selection state
- Drag-and-drop zone component with visual feedback states
- Custom time display component with elapsed/remaining toggle

**States**:
- Buttons: Subtle scale on hover (scale-105), accent color on active, muted when disabled
- Sliders: Accent thumb with shadow, thicker track on hover, smooth value updates
- Playlist items: Subtle background shift on hover, accent border when active, muted text when unavailable
- Drop zone: Dashed border pulses on drag-over, solid accent border on valid drop
- Theme toggle: Smooth icon transition with rotation, color shift matches theme

**Icon Selection** (Phosphor Icons):
- Play: `Play` - Universally recognized
- Pause: `Pause` - Clear two-bar pause icon
- Stop: `Stop` - Square stop icon
- Previous: `SkipBack` - Clear directional with bar
- Next: `SkipForward` - Directional with bar
- Volume: `SpeakerHigh` / `SpeakerLow` / `SpeakerSlash` - Contextual based on level
- Theme: `Moon` / `Sun` - Classic theme indicators
- Playlist: `List` - Simple list icon
- Upload: `Upload` or `FilePlus` - For file selection

**Spacing**:
- Control button groups: gap-2 (8px)
- Major sections: gap-6 (24px)
- Playlist padding: p-4 (16px)
- Card padding: p-6 (24px)
- Media area margin: m-4 (16px)
- Inline controls: gap-3 (12px)

**Mobile**:
- Stack controls vertically below media on <768px
- Enlarge touch targets to minimum 44px
- Simplify playlist to drawer overlay instead of side panel
- Hide less critical controls (stop button) on smallest screens
- Make progress bar taller for easier seeking
- Full-width media player with controls overlaying on tap
