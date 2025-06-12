# Diagram Commenter

This project is a collaborative annotation system for SysML diagrams, allowing users to add comments and annotations to diagrams while maintaining their positions during zoom and pan operations.

## Features

- **SVG-based Diagram Display**: Supports zooming and panning.
- **Annotation Layer**: Overlay annotations on diagrams using SVG.
- **Relative Coordinate System**: Ensures annotations scale and move with the diagram.
- **Comment Management**: Add, update, and view comments.
- **JSON Export**: Export comments in a structured format.

## Getting Started

### Prerequisites

- Node.js (>=14.x)
- npm (>=6.x)

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd commenter
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

### Running the Application

Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:3000`.

## Project Structure

- `src/index.js`: Entry point of the application.
- `src/App.js`: Main application component.
- `src/DiagramCanvas.js`: Core component for rendering diagrams and annotations.
- `src/CommentLayer.js`: Renders annotations on top of the diagram.
- `src/CommentTool.js`: Handles annotation creation.
- `src/CommentSidebar.js`: Displays a list of comments.
- `src/useDiagramViewBox.js`: Manages the viewBox for zooming and panning.
- `src/commentStore.js`: Stores and manages comments.
- `src/styles.css`: Application styles.

## Future Enhancements

- Support for additional annotation types (e.g., arrows, text boxes).
- Real-time collaboration using WebSocket.
- Export diagrams with annotations as SVG or PDF.

## License

This project is licensed under the MIT License.