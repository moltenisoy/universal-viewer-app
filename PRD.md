# Planning Guide

A professional multi-format document viewer application that enables users to view images, text files, PDFs, and Office documents in a tabbed interface with zoom, selection, and copy capabilities, designed for Windows desktop environments.

**Experience Qualities**:
1. **Professional** - Clean, desktop-application aesthetic that feels native to Windows with clear typography and structured layouts
2. **Efficient** - Fast switching between multiple open documents with intuitive keyboard shortcuts and toolbar controls
3. **Precise** - High-fidelity rendering that maintains document formatting with accurate zoom and selection tools

**Complexity Level**: Light Application (multiple features with basic state)
This is a document viewing tool with tab management, file type detection, and rendering engines for different formats. It focuses on viewing capabilities rather than editing or complex workflows.

## Essential Features

### Multi-Format Document Viewer
- **Functionality**: Renders images (PNG, JPG, SVG, etc.), text files (.txt, .json, .xml, .log), PDFs, and Office documents (.docx, .xlsx, .doc) in a unified viewer
- **Purpose**: Provides a single interface for viewing all common document types with appropriate rendering for each format
- **Trigger**: User opens files through a file selection dialog or drag-and-drop
- **Progression**: User clicks "Open File" → File picker appears → User selects file(s) → Document opens in new tab → Content renders with appropriate viewer for file type
- **Success criteria**: All supported file types render accurately with maintained formatting, colors, and layout

### Tabbed Interface
- **Functionality**: Displays multiple open documents as tabs that users can switch between, close individually, or close all at once
- **Purpose**: Allows efficient multi-document workflows without cluttering the interface
- **Trigger**: Opening additional files or clicking between existing tabs
- **Progression**: File opens → New tab appears in tab bar → User clicks tab to switch → Active document updates → Close button (×) removes tab
- **Success criteria**: Tabs respond instantly, maintain document state when switching, and clearly indicate active tab

### Text/Code Viewer
- **Functionality**: Displays plain text and code files with syntax highlighting, line numbers, and text selection
- **Purpose**: Makes code and structured text files readable with visual structure
- **Trigger**: Opening .txt, .json, .xml, .log, or other text-based files
- **Progression**: Text file opens → Content parses → Syntax highlighting applies based on file extension → User can select and copy text
- **Success criteria**: Syntax highlighting works for JSON/XML/log formats, text is selectable, and copy operations preserve formatting

### PDF Viewer
- **Functionality**: Renders PDF documents page-by-page with navigation, text selection, and zoom controls
- **Purpose**: Provides high-fidelity PDF viewing with native-like capabilities
- **Trigger**: Opening .pdf files
- **Progression**: PDF opens → Pages render via pdf.js → User navigates pages → Zoom controls scale content → Text selection enables copying
- **Success criteria**: PDFs render accurately, text is selectable, images are visible, and multi-page navigation works smoothly

### Office Document Viewer
- **Functionality**: Parses and displays Word documents (.docx, .doc) and Excel spreadsheets (.xlsx) with formatting preservation
- **Purpose**: Enables viewing Office documents without requiring Office software
- **Trigger**: Opening .docx, .doc, or .xlsx files
- **Progression**: Office file opens → Parser extracts content → Renderer displays with tables, formatting, styles → User views structured content
- **Success criteria**: Tables render as grids, text formatting (bold, italic) is visible, and spreadsheet cells display in proper rows/columns

### Zoom Controls
- **Functionality**: Toolbar buttons for zoom in (+), zoom out (-), fit to width, fit to page, and actual size (100%)
- **Purpose**: Allows users to adjust document scale for readability and detail inspection
- **Trigger**: User clicks zoom buttons or uses keyboard shortcuts
- **Progression**: User clicks zoom control → Document scales → Content reflows or scales appropriately → Zoom level displays
- **Success criteria**: All document types respond to zoom, content remains readable, and zoom level indicator updates

### Selection & Copy
- **Functionality**: Users can select text and images in documents and copy to clipboard
- **Purpose**: Enables extracting content from documents for use elsewhere
- **Trigger**: User drags to select text or clicks on copyable content
- **Progression**: User selects content → Selection highlights → User copies (Ctrl+C or context menu) → Content copies to clipboard
- **Success criteria**: Text selection works in all text-based formats, PDF text is extractable, and copy operations succeed

## Edge Case Handling

- **Large Files**: Show loading indicator for large PDFs or spreadsheets with many rows; implement virtual scrolling for Excel files
- **Corrupted Files**: Display error message with file name when document fails to parse or render
- **Unsupported Formats**: Show friendly message indicating file type is not supported with list of supported formats
- **Empty Files**: Display "Empty document" message in viewer area
- **No Files Open**: Show welcome screen with "Open File" prompt and supported formats list
- **Memory Limits**: Close least-recently-used tabs when too many documents are open (>10 tabs)

## Design Direction

The design should evoke a professional desktop application with a Windows-native feel—think Visual Studio Code or Adobe Reader. Clean toolbars, subtle borders, and a focus on content visibility. The interface should feel solid, responsive, and purpose-built for document examination.

## Color Selection

A professional, neutral color scheme with deep grays and subtle blues for accents, creating a distraction-free viewing environment.

- **Primary Color**: Deep slate blue (oklch(0.35 0.08 250)) - Professional, authoritative, used for active tabs and primary buttons
- **Secondary Colors**: 
  - Light gray backgrounds (oklch(0.96 0 0)) for inactive UI areas
  - Medium gray (oklch(0.65 0 0)) for secondary text and borders
- **Accent Color**: Bright blue (oklch(0.55 0.15 250)) - Clear, actionable, used for hover states and interactive elements
- **Foreground/Background Pairings**: 
  - Background (Light gray #F5F5F5): Dark text (oklch(0.25 0 0)) - Ratio 11.2:1 ✓
  - Primary (Deep slate #3A4D6B): White text (oklch(1 0 0)) - Ratio 5.8:1 ✓
  - Accent (Bright blue #3B82F6): White text (oklch(1 0 0)) - Ratio 4.7:1 ✓
  - Active tab: Primary background with white text for strong contrast

## Font Selection

Typography should prioritize readability for long documents while maintaining a technical, professional appearance. Use monospace for code and sans-serif for UI.

- **Typographic Hierarchy**: 
  - App UI (Toolbars/Tabs): Inter Medium/14px/normal tracking - Clean sans-serif for interface
  - Document Text: System UI/16px/1.6 line height - Default for rendered documents
  - Code Viewer: JetBrains Mono/14px/1.5 line height - Monospace with excellent clarity
  - Tab Labels: Inter Medium/13px/tight tracking - Compact but readable
  - Zoom Indicator: Inter Regular/12px - Subtle status text

## Animations

Animations should feel immediate and purposeful, reinforcing user actions without creating delays. Focus on state transitions and loading feedback.

- **Tab Switching**: 150ms fade transition when changing active tab—smooth but instant feeling
- **Zoom Operations**: 200ms scale animation with ease-out curve when zooming documents
- **Button Hover**: 100ms background color transition for toolbar buttons
- **Loading States**: Subtle spinner fade-in after 300ms delay (prevents flash for fast loads)
- **Tab Open/Close**: 200ms slide and fade for new tabs, fade-out for closed tabs
- **No animation on**: Document scrolling, text selection, or content rendering

## Component Selection

- **Components**: 
  - `Tabs` for document switching with custom styling for horizontal layout
  - `Button` for toolbar actions (zoom, open file) with icon-only variants
  - `ScrollArea` for document content rendering with smooth scrollbars
  - `Separator` for visual division between toolbar and content area
  - `Dialog` for error messages and unsupported file warnings
  - `Tooltip` for toolbar button hints (Zoom In, Zoom Out, etc.)
  - Custom `FileViewer` component that switches rendering based on file type
  - Custom `TextViewer` with highlight.js integration for syntax
  - Custom `PDFViewer` wrapping pdf.js canvas rendering
  - Custom `OfficeViewer` using mammoth/sheetjs for parsing

- **Customizations**: 
  - Tab bar with fixed height (48px) and horizontal scrolling for many tabs
  - Toolbar with grouped buttons and dividers between action groups
  - Custom zoom level indicator showing percentage (75%, 100%, 150%)
  - Code viewer with line numbers in gutter (gray background, right-aligned)
  - PDF page navigator showing "Page X of Y"

- **States**: 
  - Tabs: Default (gray bg), Active (primary color bg), Hover (slight darken)
  - Buttons: Rest, Hover (accent tint), Active (pressed state), Disabled (50% opacity)
  - Document area: Loading (centered spinner), Error (warning icon + message), Empty (welcome text)
  - Zoom: Min (25%), Max (400%), with visual feedback on limit reach

- **Icon Selection**: 
  - File operations: `FolderOpen` (open file)
  - Zoom: `MagnifyingGlassPlus` (zoom in), `MagnifyingGlassMinus` (zoom out)
  - View modes: `ArrowsOut` (fit width), `FrameCorners` (fit page), `TextAa` (actual size)
  - Navigation: `CaretLeft`/`CaretRight` for PDF pages
  - Tab close: `X` icon on each tab
  - File types: `FileText`, `FilePdf`, `FileCode`, `MicrosoftExcelLogo`, `MicrosoftWordLogo`

- **Spacing**: 
  - Toolbar padding: `px-4 py-2` with `gap-2` between button groups
  - Tab padding: `px-4 py-3` for comfortable click targets
  - Document content: `p-8` for comfortable reading margins
  - Button groups: `gap-1` for tight clustering, `gap-4` between groups
  - Toolbar to content: 1px border separator

- **Mobile**: 
  - This is a desktop-focused application (Windows environment)
  - On smaller screens: Stack toolbar vertically, reduce zoom controls to dropdown
  - Tabs switch to dropdown selector instead of horizontal bar when width < 768px
  - Document area remains scrollable with touch gestures on tablets
  - Minimum supported width: 640px (below this, show "desktop required" message)
