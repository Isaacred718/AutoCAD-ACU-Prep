/* Flashcards for the Autodesk Certified User: AutoCAD exam.
   Original study cards written from the official Certiport objective
   domains (Certiport, 2022). Practice material only. */
const CARDS = [
  /* Draw and Modify Objects */
  { "domain": "Draw and Modify Objects", "front": "PLINE", "back": "Draws connected line and arc segments as one object. Segments can have width, and the whole polyline can be closed, hatched and measured as a single shape." },
  { "domain": "Draw and Modify Objects", "front": "Selection window, left to right vs right to left", "back": "Left to right: selects only objects fully inside the window. Right to left (crossing): selects anything the window touches or encloses." },
  { "domain": "Draw and Modify Objects", "front": "Remove one object from a selection set", "back": "Hold Shift and click the object. It leaves the selection set without being erased." },
  { "domain": "Draw and Modify Objects", "front": "Layer state: Freeze", "back": "Objects are hidden, do not plot, and are skipped during regeneration. Use it to speed up big drawings. Different from Off, which still regenerates the objects." },
  { "domain": "Draw and Modify Objects", "front": "Layer state: Lock", "back": "Objects stay visible, snappable and plotted, but cannot be edited or erased. Protection against accidental changes." },
  { "domain": "Draw and Modify Objects", "front": "Why build blocks on Layer 0?", "back": "Objects on Layer 0 inside a block adopt the color, linetype and lineweight of the layer the block is inserted on. Layer 0 makes blocks flexible." },
  { "domain": "Draw and Modify Objects", "front": "Block base point", "back": "The insertion reference point of the block. When you insert the block, this point follows the cursor, so pick a meaningful point like a corner or mounting hole." },
  { "domain": "Draw and Modify Objects", "front": "DesignCenter", "back": "A tree-style browser of other drawings' named contents: blocks, layers, text styles, dimension styles and layouts. Drag items from it into the current drawing." },
  { "domain": "Draw and Modify Objects", "front": "COPYBASE (Copy with Base Point)", "back": "Copies selected objects to the clipboard together with a base point you choose, so PASTECLIP places them precisely in this or another drawing." },
  { "domain": "Draw and Modify Objects", "front": "ISODRAFT", "back": "Turns 2D isometric drafting on and off and sets the active isoplane (left, top, right). The F5 key cycles between isoplanes while drawing." },
  { "domain": "Draw and Modify Objects", "front": "RAY vs XLINE", "back": "A ray has one endpoint and runs to infinity in one direction. An XLINE (construction line) has no endpoints and runs to infinity in both directions." },
  { "domain": "Draw and Modify Objects", "front": "Polygon: inscribed vs circumscribed", "back": "Inscribed: the size given is the radius to a corner, and all corners sit on the circle. Circumscribed: the size is the radius to the middle of a side, and the sides are tangent to the circle." },
  { "domain": "Draw and Modify Objects", "front": "Grips", "back": "The small squares shown on a selected object at endpoints, midpoints, centers and other key points. Clicking a grip makes it hot and starts grip editing." },

  /* Draw with Accuracy */
  { "domain": "Draw with Accuracy", "front": "Absolute coordinates", "back": "A plain X,Y entry, measured from the origin of the current coordinate system. Example: 6,3 means X = 6, Y = 3." },
  { "domain": "Draw with Accuracy", "front": "Relative coordinates", "back": "An entry starting with @, measured from the previous point. @4,0 moves 4 units in X and 0 in Y from wherever you were." },
  { "domain": "Draw with Accuracy", "front": "Polar coordinates", "back": "Distance and angle entry: @5<45 means 5 units from the previous point at 45 degrees. Without the @, the point is measured from the origin." },
  { "domain": "Draw with Accuracy", "front": "Object snap: Center vs Geometric Center", "back": "Center finds the center of a circle or arc. Geometric Center finds the centroid of a closed polyline or region." },
  { "domain": "Draw with Accuracy", "front": "Object snap: Quadrant", "back": "Snaps to the 0, 90, 180 and 270 degree points on a circle or ellipse. It does not snap to the center." },
  { "domain": "Draw with Accuracy", "front": "Object snap: Extension", "back": "Snaps to points along the imaginary continuation of a line or arc beyond its endpoint, shown as a temporary dashed path." },
  { "domain": "Draw with Accuracy", "front": "M2P (Midpoint Between 2 Points)", "back": "A snap modifier used mid-command: pick any two points and AutoCAD uses the exact point halfway between them. Ideal for centering objects without construction lines." },
  { "domain": "Draw with Accuracy", "front": "Object snap tracking (OTRACK)", "back": "Hover over a snap point to acquire it, then place new points along horizontal, vertical or polar alignment paths from it. F11 toggles it; it works together with running object snaps." },
  { "domain": "Draw with Accuracy", "front": "Function keys: F3, F8, F10, F12", "back": "F3 running object snaps, F8 Ortho, F10 polar tracking, F12 dynamic input. Know F3 cold; it is the one beginners hit by accident." },
  { "domain": "Draw with Accuracy", "front": "Direct distance entry", "back": "Point the cursor in a direction (ideally locked by Ortho or polar tracking), type only the distance, and press Enter. Faster and safer than typing full coordinates for most segments." },
  { "domain": "Draw with Accuracy", "front": "Dynamic input", "back": "A tooltip interface near the cursor that accepts coordinates and distances as you draw. Toggle with F12. Entries behave like command line entries, including @ and < for polar." },
  { "domain": "Draw with Accuracy", "front": "Polar tracking default increment", "back": "90 degrees out of the box, so guides appear only horizontally and vertically until you change the increment (45, 30, 15 and others are available)." },
  { "domain": "Draw with Accuracy", "front": "Perpendicular snap", "back": "Snaps to the point on an object that makes the new segment exactly 90 degrees to that object. Nearest snap only guarantees the point is on the object, at any angle." },

  /* Basic Editing */
  { "domain": "Basic Editing", "front": "MATCHPROP (MA)", "back": "The paintbrush: copies properties such as layer, color, linetype and lineweight from a source object to the objects you click next." },
  { "domain": "Basic Editing", "front": "OFFSET on circles", "back": "Offsetting a circle outward increases its radius by the offset distance; inward decreases it. Radius 10 offset out by 3 gives radius 13." },
  { "domain": "Basic Editing", "front": "TRIM Quick mode", "back": "The default in current AutoCAD: every object is a potential cutting edge, and you click the segments to remove. Standard mode, where you pick cutting edges first, is still available inside the command." },
  { "domain": "Basic Editing", "front": "LENGTHEN", "back": "Changes a line or arc to an exact length or included angle: by a delta, by percent, dynamically, or to a stated total. Different from EXTEND, which stops at a boundary edge." },
  { "domain": "Basic Editing", "front": "Rectangular array count", "back": "Total items = rows x columns, including the original object. 4 rows and 6 columns make 24 items." },
  { "domain": "Basic Editing", "front": "Polar array spacing", "back": "Angle between items = fill angle divided by number of items. A full 360 degree fill with 8 items spaces them 45 degrees apart." },
  { "domain": "Basic Editing", "front": "FILLET with radius 0", "back": "Makes a sharp corner: the two objects are trimmed or extended until they meet. The standard corner cleanup move." },
  { "domain": "Basic Editing", "front": "CHAMFER with equal distances", "back": "Cuts a straight bevel measured along each edge. Equal distances on a 90 degree corner give a 45 degree bevel." },
  { "domain": "Basic Editing", "front": "STRETCH selection rule", "back": "Use a crossing window or polygon. Endpoints inside the selection move; endpoints outside stay fixed. Objects fully inside move whole instead of stretching." },
  { "domain": "Basic Editing", "front": "Grip editing cycle", "back": "Clicking a grip starts in Stretch mode. Pressing spacebar or Enter cycles: Stretch, Move, Rotate, Scale, Mirror." },
  { "domain": "Basic Editing", "front": "SCALE with Reference", "back": "Scales by example instead of a factor: show a current length and type the length it should become. AutoCAD computes the scale factor." },
  { "domain": "Basic Editing", "front": "Positive rotation direction", "back": "Counterclockwise by default in the XY plane. Enter a negative angle to rotate clockwise." },
  { "domain": "Basic Editing", "front": "MIRRTEXT = 0", "back": "The default: mirrored text keeps its position with the geometry but stays readable instead of reading backwards." },
  { "domain": "Basic Editing", "front": "ByLayer properties", "back": "The object inherits color, linetype or lineweight from its layer. Change the layer and every ByLayer object follows. The recommended default for organized drawings." },

  /* Annotation */
  { "domain": "Annotation", "front": "MTEXT vs TEXT", "back": "MTEXT is one paragraph object with word wrap, columns and in-place formatting. TEXT (single-line) makes each line its own object, which is slow to edit." },
  { "domain": "Annotation", "front": "Text justification", "back": "The point of the text that sits on the insertion point. Middle Center puts the exact center of the text where you click, which is how labels get centered in boxes." },
  { "domain": "Annotation", "front": "Text style", "back": "A saved bundle of font, height, width factor, oblique angle and orientation settings. Apply styles for consistent notes instead of formatting text one object at a time." },
  { "domain": "Annotation", "front": "Multileader (MLEADER)", "back": "One object combining an arrowhead, leader line, landing and attached text or a block, all controlled by a multileader style. A plain leader is just the arrow and line." },
  { "domain": "Annotation", "front": "Aligned dimension", "back": "Runs parallel to the measured object and reports its true length. Use it for slanted walls and ramps; linear dimensions only measure horizontally or vertically." },
  { "domain": "Annotation", "front": "Baseline dimensions", "back": "A set of dimensions that all measure from one shared origin (the first dimension's first extension line origin). Each reads a total distance from the same datum." },
  { "domain": "Annotation", "front": "Continue dimensions", "back": "A chain: each new dimension starts at the previous dimension's second extension line, so segments add up along a run. The opposite pattern from baseline." },
  { "domain": "Annotation", "front": "Dimension precision", "back": "A display setting in the dimension style's Primary Units: 0.00 shows two decimals, 0 shows whole units. It never changes the geometry or the true measured value." },
  { "domain": "Annotation", "front": "Overall dimension scale (DIMSCALE)", "back": "Multiplies the size of dimension features (text height, arrowheads, gaps and offsets), never the measured values. Keeps dimensions readable at the intended plot scale." },
  { "domain": "Annotation", "front": "Radius vs diameter dimension", "back": "DIMRADIUS labels an arc or circle with an R prefix and the radius. DIMDIAMETER labels the full width across a circle with the diameter symbol." },
  { "domain": "Annotation", "front": "Hatch by picking a point", "back": "AutoCAD traces the closed boundary around the point you pick. The loop must be fully closed; a gap makes the hatch fail or spill into the next area." },
  { "domain": "Annotation", "front": "Hatch pattern scale", "back": "Multiplies the spacing of the pattern. Larger scale value, lines farther apart. Smaller scale, lines closer together. Angle is a separate setting." },
  { "domain": "Annotation", "front": "Gradient fill", "back": "A smooth blend of one or two colors inside a closed boundary, used for shading. It lives in the HATCH command alongside line patterns and solid fills." },

  /* Layouts and Printing */
  { "domain": "Layouts and Printing", "front": "Model space vs layout", "back": "Model space: geometry drawn full size. Layout (paper space): the sheet itself, at real paper size, holding viewports, title block and sheet notes." },
  { "domain": "Layouts and Printing", "front": "Viewport", "back": "A live window on the layout that shows model space at its own view and scale. One sheet can hold several viewports at different scales." },
  { "domain": "Layouts and Printing", "front": "Viewport scale", "back": "Controls how large model geometry appears on the sheet. It changes the view only; model geometry stays full size in model space." },
  { "domain": "Layouts and Printing", "front": "Locking a viewport", "back": "Freezes the viewport's view and scale so a stray zoom inside it cannot change the scale. The viewport object can still be moved and resized on the sheet." },
  { "domain": "Layouts and Printing", "front": "Working through a viewport", "back": "Double-click inside a viewport to work in model space through it (border turns bold). Double-click outside it to return to paper space." },
  { "domain": "Layouts and Printing", "front": "Title block placement", "back": "In the layout, at real paper size (1:1). It belongs to the sheet, not to the model, so plot scale changes never distort it." },
  { "domain": "Layouts and Printing", "front": "Page Setup Manager", "back": "Stores named bundles of plot settings: device, paper size, plot area, plot scale and plot style table, ready to apply to any layout." },
  { "domain": "Layouts and Printing", "front": "DWG To PDF.pc3", "back": "A virtual plotter. Plotting to it writes a PDF of the sheet with your paper size and plot style applied, instead of sending output to a printer." },
  { "domain": "Layouts and Printing", "front": "Plot area: Layout", "back": "Plots everything inside the layout's paper area, exactly as composed. Pairs with a 1:1 plot scale for layouts." },
  { "domain": "Layouts and Printing", "front": "Plot scale for a layout", "back": "1:1, because the layout is already true paper size. The scaling for the drawing itself happened inside each viewport." },
  { "domain": "Layouts and Printing", "front": "CTB plot style table", "back": "Color-dependent: each drawing color maps to a plotted lineweight, color and screening. Disciplined layer colors are what make CTB plotting predictable." },
  { "domain": "Layouts and Printing", "front": "PUBLISH", "back": "Batch plotting: sends many layouts, from one or several drawings, to PDF or a plotter in a single job instead of plotting sheet by sheet." }
];
