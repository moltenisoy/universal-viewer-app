# Planning Guide

A modern multimedia player application that supports audio and video playback with playlist management, media controls, and theme switching capabilities.

**Experience Qualities**:
1. **Immersive** - Full-screen capable media experience with cinematic controls that fade when not in use, focusing attention on content
2. **Intuitive** - Familiar media controls that respond instantly with clear visual feedback and accessible keyboard shortcuts
3. **Elegant** - Refined interface with smooth animations and a sophisticated dark/light theme system that adapts to user preference

**Complexity Level**: Light Application (multiple features with basic state)
A focused media player with file management, playback controls, and theme switching. It handles multiple media formats and provides playlist navigation without complex editing or streaming features.

## Essential Features

### Multi-Format Media Playback
- **Functionality**: Plays video (mp4, webm, mkv, avi, mov) and audio (mp3, wav, ogg, m4a) files using HTML5 media APIs with broad codec support
- **Purpose**: Provides universal playback capability for common media formats in a browser environment
- **Trigger**: User selects media files through file picker or drag-and-drop
- **Progression**: User clicks "Open Files" → File picker appears → User selects one or multiple files → First file loads → Playback begins → Additional files queue in playlist
- **Success criteria**: Video displays with correct aspect ratio, audio plays with clear quality, format detection is automatic, and playback is smooth without stuttering

### Playback Controls
- **Functionality**: Standard media controls including Play/Pause, Stop, Previous/Next track, volume slider, mute toggle, and seek bar with time display
- **Purpose**: Gives users complete control over media playback with familiar patterns
- **Trigger**: User interacts with control buttons or uses keyboard shortcuts (Space, Arrow keys)
- **Progression**: User clicks Play → Media starts → Progress bar advances → User adjusts volume → Audio level changes → User seeks → Playback jumps to position
- **Success criteria**: Controls respond within 100ms, keyboard shortcuts work globally, progress bar is draggable, and time displays show current/total duration accurately

### Playlist Navigation
- **Functionality**: Displays loaded media files in a sidebar list with Previous/Next buttons that automatically advance through the queue
- **Purpose**: Enables continuous playback across multiple files without manual intervention
- **Trigger**: Multiple files are loaded, or user clicks Previous/Next buttons
- **Progression**: Files load into playlist → Current track highlights → User clicks Next → Next file loads and plays → Auto-advance on completion → Loop back to first when end reached
- **Success criteria**: Playlist shows all loaded files with active track highlighted, Previous/Next buttons wrap around list, and auto-play advances seamlessly

### Theme Switching
- **Functionality**: Toggle button that switches between dark and light interface themes, persisting preference across sessions
- **Purpose**: Provides comfortable viewing in different lighting conditions and matches user aesthetic preference
- **Trigger**: User clicks theme toggle button in header
- **Progression**: User clicks theme icon → Interface transitions colors → New theme applies to all elements → Preference saves to storage → Theme persists on reload
- **Success criteria**: Toggle is visible and accessible, transition is smooth (300ms), all UI elements adapt to both themes, and preference persists

### File Information Display
- **Functionality**: Shows currently playing file name, duration, and format type in the player interface
- **Purpose**: Keeps users informed about what's playing and helps identify files in playlist
- **Trigger**: Media file loads or user switches tracks
- **Progression**: File loads → Name displays in player header → Format badge appears → Duration calculates → Information updates on track change
- **Success criteria**: File name truncates gracefully for long names, format detection is accurate, and duration shows in MM:SS format

## Edge Case Handling

- **Unsupported Formats**: Display error message with format name and suggest compatible formats when file fails to load
- **Corrupted Files**: Show "Unable to play file" notification and auto-advance to next track in playlist
- **Empty Playlist**: Display welcome screen with "Open Files" prompt and list of supported formats
- **Large Files**: Show loading spinner during file processing and buffer progress on seek bar
- **No Audio Output**: Display muted icon and tooltip if system audio is unavailable or muted
- **Rapid Track Switching**: Debounce navigation to prevent playback issues when user rapidly clicks Previous/Next

## Design Direction

The design should evoke modern streaming platforms like Spotify or Apple Music—sleek, content-focused, with elegant controls that enhance rather than distract from the media experience. The interface should feel polished, responsive, and cinematic.

## Color Selection

A sophisticated dual-theme system with rich, saturated colors that create visual depth and atmosphere.

- **Primary Color**: Vibrant purple (oklch(0.55 0.22 285)) - Bold, modern, used for active states and primary actions
- **Secondary Colors**: 
  - Deep charcoal (oklch(0.18 0 0)) for dark theme backgrounds
  - Warm white (oklch(0.98 0.01 85)) for light theme backgrounds
  - Slate gray (oklch(0.45 0.02 250)) for secondary text
- **Accent Color**: Electric cyan (oklch(0.65 0.18 195)) - Energetic, attention-grabbing, used for progress indicators and hover states
- **Foreground/Background Pairings**: 
  - Dark theme - Background (Charcoal oklch(0.18 0 0)): White text (oklch(0.98 0 0)) - Ratio 13.5:1 ✓
  - Light theme - Background (Warm white oklch(0.98 0.01 85)): Dark text (oklch(0.22 0 0)) - Ratio 12.8:1 ✓
  - Primary (Vibrant purple): White text (oklch(1 0 0)) - Ratio 5.2:1 ✓
  - Accent (Electric cyan): Dark text (oklch(0.15 0 0)) - Ratio 6.8:1 ✓

## Font Selection

Typography should be modern and clean with excellent readability at various sizes, combining geometric sans-serif for UI with tabular numerals for time displays.

- **Typographic Hierarchy**: 
  - App Title: Space Grotesk Bold/24px/tight tracking - Distinctive, modern personality
  - Track Name: Space Grotesk Medium/18px/normal tracking - Clear hierarchy for current media
  - Controls/UI: Inter Medium/14px/normal tracking - Clean, highly legible
  - Time Display: JetBrains Mono Regular/13px/tabular nums - Fixed-width for time stability
  - Playlist Items: Inter Regular/14px/1.4 line height - Comfortable reading in lists
  - Format Badges: Inter SemiBold/11px/uppercase/wide tracking - Compact technical info

## Animations

Animations should feel fluid and responsive, creating a premium experience that guides attention without creating delays.

- **Play/Pause Transition**: 200ms morph animation between play and pause icons using framer-motion
- **Volume Slider**: 150ms smooth expansion on hover, revealing full slider from compact icon
- **Progress Bar**: Continuous smooth animation with 100ms spring response on drag
- **Track Change**: 300ms crossfade between media items, 200ms slide animation for playlist highlight
- **Theme Toggle**: 400ms smooth color transition across all elements with ease-in-out curve
- **Control Fade**: 2-second delay then 300ms fade-out when mouse is idle over video (fullscreen mode)
- **Loading State**: Pulsing animation on file icons while buffering, fade-in for newly loaded media

## Component Selection

- **Components**: 
  - `Card` for player container with shadow and rounded corners
  - `Button` for all control buttons with icon-only variants
  - `Slider` for volume and seek controls with custom track styling
  - `ScrollArea` for playlist with smooth scrolling behavior
  - `Switch` or `Button` with icon for theme toggle
  - `Badge` for media format indicators (MP4, MP3, etc.)
  - `Separator` between control groups and playlist sections
  - `Tooltip` for control button labels on hover
  - Custom `VideoPlayer` component wrapping HTML5 video element
  - Custom `AudioPlayer` component with visualizer waveform
  - Custom `PlaylistItem` component with hover actions

- **Customizations**: 
  - Progress bar with hover preview showing time tooltip at cursor position
  - Volume slider that expands vertically from icon on hover
  - Playlist items with play icon appearing on hover, active state with accent border
  - Full-screen mode with overlay controls that auto-hide after inactivity
  - Custom audio visualizer using Web Audio API for audio-only files
  - Time display with current/total format (2:34 / 5:12)

- **States**: 
  - Play button: Morphs to Pause icon when playing, Stop resets to beginning
  - Controls: Default, Hover (scale 1.05 + accent color), Active (pressed), Disabled (opacity 40%)
  - Playlist items: Default, Hover (background tint), Active/Playing (accent border + bold text), Loading (skeleton pulse)
  - Progress bar: Dragging (larger thumb), Buffering (striped background), Complete (solid accent color)
  - Theme toggle: Sun icon for light mode, Moon icon for dark mode, smooth rotation on switch

- **Icon Selection**: 
  - Playback: `Play`, `Pause`, `Stop`, `SkipBack`, `SkipForward` from Phosphor icons
  - Volume: `SpeakerHigh`, `SpeakerLow`, `SpeakerSlash` (muted)
  - View: `Playlist`, `Queue`, `Repeat`, `Shuffle` for future features
  - Theme: `Sun` (light mode), `Moon` (dark mode)
  - File actions: `FolderOpen`, `MusicNotes`, `VideoCamera`
  - Playlist: `DotsThreeVertical` for item actions

- **Spacing**: 
  - Player container: `p-6` with responsive adjustment to `p-4` on mobile
  - Control bar: `gap-3` between button groups, `gap-1` within groups
  - Playlist items: `px-4 py-3` for comfortable touch targets
  - Video area: Full width with 16:9 aspect ratio maintained, black letterboxing
  - Control groups: 4-column grid (Previous/Play/Pause/Stop | Seek Bar | Volume | Next)

- **Mobile**: 
  - Responsive breakpoints at 768px and 640px
  - Below 768px: Stack controls vertically, collapse playlist to bottom sheet
  - Touch-optimized controls with 44px minimum touch targets
  - Swipe gestures: Left/right to skip tracks, up to show playlist
  - Full-screen by default on mobile for video, controls overlay at bottom
  - Volume control switches to system volume on mobile devices
