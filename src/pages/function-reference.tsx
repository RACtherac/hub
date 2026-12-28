import { useState, useEffect, useRef, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "../components/styles/function-reference.css";

interface FnEntry {
  name: string;
  description: string;
  detail: string;
  file: string;
  props?: string[];
  state?: string[];
}

interface TreeNode {
  name: string;
  children?: TreeNode[];
}

interface Project {
  id: string;
  label: string;
  tag: string;
  route: string;
  description: string;
  functions: FnEntry[];
  tree?: TreeNode;
  improvements: string[];
  // Passwords that unlock hidden features, shown in their own block under the improvements.
  secretCodes?: { where: string; codes: { code: string; unlocks: string }[] };
}

const PROJECTS: Project[] = [
  {
    id: "hub",
    label: "Portfolio & Hub",
    tag: "content",
    route: "/",
    description: "The site's front page: an about-me portfolio with CV download and links, a card grid that opens every project, a backup of everything the projects have saved in this browser, and this function index.",
    tree: {
      name: "Portfolio()",
      children: [
        { name: "PhotoRotator()" },
        { name: "SiteBackup()" },
      ],
    },
    improvements: [
      "Generate the project card list from one shared list (route, name, description) so App.tsx, the portfolio cards and this index can't drift apart — today each one is kept by hand.",
      "Remove the commented-out Dice Balance Tester card and the old Home.tsx / ProjectCard.tsx, which nothing renders any more.",
      "Show a preview of what a backup file contains (projects and key counts) before the import confirm, not only the project names.",
      "Pause PhotoRotator when the page is hidden or when the user prefers reduced motion.",
      "Link each function entry in this index to its file on GitHub.",
    ],
    functions: [
      {
        name: "Portfolio()",
        description: "Front page at /. About-me hero, background, skills, languages, work experience, references and a grid of project cards.",
        detail: "Mostly static content. The hero shows the name and role, PhotoRotator(), and links to GitHub, LinkedIn and a CV PDF that downloads as 'Oscar Hugosson CV.pdf'. The projects section maps a hard-coded projects array (name, description, path) to cards that navigate to their route on click, each fading in 0.07s after the previous one. SiteBackup() sits in the projects header. The Dice Balance Tester card is commented out because that tool moved into the Warhammer Toolkit.",
        file: "src/pages/portfolio.tsx",
      },
      {
        name: "PhotoRotator()",
        description: "Cross-fades between the portfolio photos every 4 seconds.",
        detail: "All images are rendered on top of each other and only the one at the current index gets the 'active' class, so the fade is done in CSS (rotator.css). A setInterval advances the index and wraps around, and is cleared on unmount.",
        file: "src/components/PhotoRotator.tsx",
        state: ["index: number"],
      },
      {
        name: "SiteBackup()",
        description: "'Export all data' and 'Import all data' buttons that back up and restore localStorage plus Paint Tracker records in IndexedDB.",
        detail: "The home page shows 'Last backup: 12 days ago' (or 'Never backed up') from backupReminder(), turning to the accent colour with the Export button highlighted after 14 days. Export builds a backup from localStorage plus Paint Tracker records in IndexedDB and downloads it as hub-backup-YYYY-MM-DD.json, or says 'Nothing saved yet' when storage is empty. Import reads the chosen file, checks it with parseBackup(), asks with window.confirm which projects will be replaced (projects not in the file are left alone), then restores localStorage keys and Paint Tracker records to IndexedDB. A successful export saves its date under hub-last-backup. The file input is reset after each pick so the same file can be chosen twice. Results and errors show in a status line.",
        file: "src/components/SiteBackup.tsx",
        state: ["message: { text: string; error?: boolean } | null", "lastBackup: string | null", "hasData: boolean"],
      },
      {
        name: "Site backup (buildBackup() / parseBackup() / restoreBackup())",
        description: "Bundles localStorage data and Paint Tracker's IndexedDB records into one versioned JSON file and restores both, tagging each key with its project.",
        detail: "PROJECT_KEYS maps each known key (army-builder-saves, army-builder-settings, army-builder-custom-images, miniature-paint-records, warhammer-game-tracker, whk-dice-tester-v1, project-tree-data, dm-screen-v1, dm-campaigns-v1, dm-worlds-v1 and so on) to a project name, PROJECT_KEY_PREFIXES maps per-save keys like each campaign's \"dm-screen-v1:<id>\" to DM Screen, and unknown keys are still exported under 'Other'. buildBackup() reads every non-empty key in sorted order and keeps the value as parsed JSON only when it writes back to exactly the same string, otherwise as text, so restoring never changes a value. summarizeBackup() counts keys per project. parseBackup() throws a readable error for invalid JSON, a file that isn't a hub backup, a newer backup version or a damaged entry. restoreBackup() writes localStorage keys and the SiteBackup component separately restores the Paint Tracker item to IndexedDB; projects not in a backup are left alone. hub-last-backup (LAST_BACKUP_KEY) is never exported or restored, so importing an old file doesn't reset the reminder. hasSavedData() says whether there's anything to back up, and backupReminder() counts calendar days since the last export (BACKUP_REMINDER_DAYS = 14). The functions take a small KeyValueStore interface instead of Storage, so siteBackup.test.ts can pass a plain object.",
        file: "src/utils/siteBackup.ts",
      },
      {
        name: "NotFound()",
        description: "404 page for any address that doesn't match a route, with a link back to the hub.",
        detail: "Rendered by the catch-all '*' route in App.tsx. Shows the path that was asked for (from useLocation()) so a typo is easy to spot. Styled in not-found.css with the shared colour variables.",
        file: "src/pages/not-found.tsx",
      },
      {
        name: "FunctionReference()",
        description: "This page: a searchable, filterable index of every project's components and functions, with component trees and improvement ideas.",
        detail: "PROJECTS is one hand-written array of Project objects, each with a route, a description, an optional component tree, improvements, optional secretCodes (shown in their own block under the improvements) and FnEntry items (name, description, detail, file, props, state). The search box matches project labels and descriptions, function names, descriptions, details and files, improvements and secret codes, and shows only the matching ones unless the project itself matches. Tag buttons filter by project tag and the list can be sorted A → Z. The left nav scrolls to a section, and a scroll listener highlights the section nearest the top. Clicking a function card expands its detail, file, props and state; only one card is open at a time. 'Open project →' navigates to the project's route; projects with an empty route (removed or hidden ones) don't show it.",
        file: "src/pages/function-reference.tsx",
        state: ["active: string", "expandedFn: string | null", "search: string", "sortBy: 'default' | 'az'", "tagFilter: string | null"],
      },
    ],
  },
  {
    id: "pokemon",
    label: "Pokemon TCG Tool",
    tag: "game",
    route: "/pokemon-tcg-tool",
    description: "Two-player Pokémon battle simulator with drag-and-drop energy, damage tracking, and bench management.",
    tree: {
      name: "PokemonTCGTool()",
      children: [
        {
          name: "PlayerBoard()",
          children: [
            { name: "PokemonSlot()" },
          ],
        },
        { name: "EnergyPool()" },
        { name: "EnergyDragPool()" },
      ],
    },
    improvements: [
      "Add a deck builder so players can search and pick their cards before the game starts instead of entering them manually.",
      "Support more card mechanics: abilities, trainer cards, special conditions (paralysis, sleep, poison).",
      "Add a turn timer so competitive play has a time limit per turn.",
      "Persist game state to localStorage so a game can be resumed after a page refresh.",
      "Mobile layout — the current board is hard to use on small screens.",
      "Add win/loss tracking across multiple games in a session.",
    ],
    functions: [
      {
        name: "PokemonTCGTool()",
        description: "Root page component. Manages global game state and transitions between setup and game.",
        detail: "Owns the top-level game state for both players — their decks, benched Pokémon, energy pools, and whose turn it is. Renders either the SetupScreen (where players pick their decks) or the live game board once both players are ready. Passes down callbacks so child components can mutate the shared state (damage, energy attachment, knockouts, turn end).",
        file: "src/pages/pokemonTCGTool.tsx",
        state: ["player1: PlayerState", "player2: PlayerState", "currentTurn: 1 | 2", "phase: 'setup' | 'game'"],
      },
      {
        name: "PlayerBoard()",
        description: "Renders one player's side of the field — active slot and up to five bench slots.",
        detail: "Receives a player's full state as props and lays out the active Pokémon slot and five bench slots in a grid. Registers dragover/drop handlers on the board so that dragged energy chips can be dropped anywhere on a player's side. Passes per-slot callbacks (onDamage, onHeal, onAttach) down to each PokemonSlot.",
        file: "src/components/Pokemon/PlayerBoard.tsx",
        props: ["player: PlayerState", "isActive: boolean", "onSlotUpdate: (slot, update) => void"],
      },
      {
        name: "PokemonSlot()",
        description: "A single Pokémon card slot with drag-drop support (desktop & touch), HP controls, and knockout detection.",
        detail: "Handles everything for one slot: renders the Pokémon's name, HP bar, and attached energy icons. Accepts dragged/touched energy chips via onDropEnergy and updates the energy count. Exposes +/− buttons for damage and healing. Detects when HP reaches 0 and triggers a knockout callback. Supports both HTML5 drag-and-drop events (desktop) and touch events (mobile) for full cross-platform drag-and-drop. Active slot has a glowing border; bench slots are dimmed when it's not the player's turn. In attack mode, slots become clickable targets.",
        file: "src/components/Pokemon/PokemonSlot.tsx",
        props: ["pokemon: Pokemon | null", "selected: boolean", "slotType: 'active' | 'bench'", "slotIndex?: number", "isAttackTarget?: boolean", "onDropEnergy: (energy: EnergyType) => void", "onPokemonDrop: (pokemon, fromType, fromIndex) => void"],
      },
      {
        name: "EnergyPool()",
        description: "Displays the available energy types for the current player as draggable chips.",
        detail: "Receives an array of EnergyType values for the current player's drawn energy. Renders each energy as a draggable chip with an icon and label. Supports both HTML5 drag-and-drop (desktop) and touch events (mobile). When dragged or touched, sets the energy data so PokemonSlot's drop handlers can attach the energy to a Pokémon. Displays a semi-transparent visual feedback when touched/dragged on mobile.",
        file: "src/components/Pokemon/EnergyPool.tsx",
        props: ["energies: EnergyType[]"],
      },
      {
        name: "EnergyDragPool()",
        description: "The draggable energy source panel that feeds energy onto Pokémon slots.",
        detail: "Renders each energy type as a draggable chip. Sets the drag data to the energy type string so PokemonSlot's drop handler knows what was dragged. Visually dims energy chips when that type runs out. Positioned as a fixed panel during gameplay so it's always reachable regardless of scroll position.",
        file: "src/components/Pokemon/EnergyDragPool.tsx",
        props: ["pool: Record<EnergyType, number>", "onDragStart: (type: string) => void"],
      },
    ],
  },
  {
    id: "warhammer",
    label: "Warhammer Army Builder",
    tag: "tool",
    route: "/warhammer-army-builder",
    description: "Army list creator for Warhammer 40K — pick a faction, build a roster, attach characters, select wargear, search units, and track points against a configurable limit. Unit and character pictures can be swapped for photos of your own painted minis from the Paint Tracker, or for uploaded pictures.",
    tree: {
      name: "ArmyBuilder()",
      children: [
        { name: "CustomImagesManager()" },
        {
          name: "UnitCard()",
          children: [
            { name: "UnitImage()" },
            { name: "WargearSelector()" },
            { name: "StatsModal()" },
            { name: "CharacterAttachment()" },
            {
              name: "CharacterCard()",
              children: [{ name: "WargearSelector()" }],
            },
            {
              name: "UnitAttachment()",
              children: [{ name: "WargearSelector()" }],
            },
          ],
        },
      ],
    },
    improvements: [
      "Add detachment support — each faction has named detachments that grant a passive rule and unlockable enhancements for characters.",
      "Export army list to PDF or a printable format for use at the table.",
      "Add a faction comparison view showing all units side-by-side across two factions.",
      "Allow sharing an army via a URL (encode the army as a query string or short ID).",
      "Add images to more units — currently many use a placeholder (players can now use their own photos instead, see CustomImagesManager()).",
      "Let a unit's own picture change with the model count, like the default art's image5 / image10 fields.",
      "Offer a crop and zoom step when uploading a picture, so the model sits nicely in the card frame.",
    ],
    functions: [
      {
        name: "ArmyBuilder()",
        description: "Main page. Orchestrates faction picker, army save manager, unit roster, and points tracking.",
        detail: "The root component for the army builder. Manages a list of ArmyUnit objects (one per unit card) in state. Handles the faction selector which filters the unit/character lists. Reads and writes armies to localStorage as JSON for save/load. Computes the running points total by summing all unit costs, wargear costs, and character costs. Provides the sidebar unit picker (filtered by faction) and the main army list area. The units and characters from useWarhammerData() are first passed through withCustomImage() when the 'Use my own images' setting is on, so every card, picker and modal shows the player's own pictures without knowing about them. Painted minis are re-read from the Paint Tracker's storage when the window regains focus or another tab changes storage. The Settings modal has a '// your images' section with the 'Use my own images' and 'Match painted minis by name' toggles and a button that opens CustomImagesManager() for the selected faction. With 'Show painting progress' on, the header shows a 'Painted x / y' model count and bar next to the points, from armyProgress() over every unit, attached character and standalone character; its tooltip lists every unit with its painted count and the mini it counts (e.g. 'Intercessor Squad: 1 / 10 (from Single man)'), from progressBreakdown(), then how many units are finished.",
        file: "src/components/Warhammer/Armybuilder/Armybuilder.tsx",
        state: ["selectedFaction: string", "armyUnits: ArmyUnit[]", "savedArmies: SavedArmy[]", "totalPoints: number", "customImages: CustomImages", "paintedMinis: PaintedMini[]", "imagesOpen: boolean"],
      },
      {
        name: "CustomImagesManager()",
        description: "Modal for choosing each unit's and character's picture: automatic, a Paint Tracker photo, an uploaded picture, or the default art.",
        detail: "Lists the selected faction's units and characters with a 64px thumbnail and a status line ('Your uploaded picture', 'Paint Tracker: name (matched by name)' or 'Default art'). A search box filters by name, and 'Only units in my army' (ticked by default when the army has units) limits the list to the current roster. Each row has a select of the painted minis that have a photo, with the name match first and marked ★ and each mini's model and painted counts, an Upload button that shrinks the file with shrinkImage() and saves it, and a Reset button that clears the choice. The header counts how many entries use the player's own picture. It warns when 'Use my own images' is off, links to the Paint Tracker when there are no minis with photos, and shows an error when the browser's storage is full (onChange returns false). A Paint Tracker status also shows the mini's model and painted counts, and when that count differs from what the entry fields in the army (characters are always one model) an amber warning from modelMismatch() says how many models count as painted.",
        file: "src/components/Warhammer/CustomImages/CustomImagesManager.tsx",
        props: ["factionLabel: string", "entries: ImageEntry[]", "armyModels: Map<string, number>", "custom: CustomImages", "onChange: (next: CustomImages) => boolean", "minis: PaintedMini[]", "autoMatch: boolean", "knownFactions: string[]", "enabled: boolean", "onClose: () => void"],
        state: ["search: string", "onlyArmy: boolean", "error: string | null", "uploadFor: string | null"],
      },
      {
        name: "Custom images (resolveImage() / findMatchingMini() / withCustomImage() / shrinkImage())",
        description: "Decides which picture a unit or character shows, and links Paint Tracker photos to units by name.",
        detail: "Choices are saved under army-builder-custom-images as { [unitId]: { source: 'paint', recordId } | { source: 'upload', image } }, and painted minis are read from miniature-paint-records (only those with a photo). resolveImage() picks an uploaded picture first, then a chosen Paint Tracker mini (if it still exists), then an automatic match, then the default art. findMatchingMini() compares names with normalizeName() (lower case, accents stripped, letters and digits only) and ignores a plural 's' and a trailing 'Squad', so 'Intercessors' matches 'Intercessor Squad'. A mini whose faction field names another army is skipped; the longest army name in the text wins, so 'Chaos Space Marines' isn't read as 'Space Marines', while a chapter name like 'Ultramarines' still matches. withCustomImage() returns a copy with the new image and customImage: true, dropping imageCredit and the per-model-count images. shrinkImage() scales an upload to at most 640px and saves it as WebP so it fits in localStorage. Tested in customImages.test.ts.",
        file: "src/utils/customImages.ts",
      },
      {
        name: "ArmyBuilderPage()",
        description: "Route component for /warhammer-army-builder. Only renders <ArmyBuilder />.",
        detail: "A five-line wrapper so App.tsx can import the army builder from src/pages like every other route. All state and behaviour live in ArmyBuilder().",
        file: "src/pages/army-builder.tsx",
      },
      {
        name: "UnitCard()",
        description: "Renders a single unit with model count selector, wargear, attached characters, and stats button.",
        detail: "The most complex component. Receives a unit definition and its current ArmyUnit state. Renders a model count dropdown that updates wargear availability. Splits wargear into main and sergeant sections and passes each to WargearSelector. Renders unit notes as checkboxes — notes can activate weapons, unlock slot-dropdowns, or enforce group limits. Calculates the unit's total points. Opens StatsModal on demand. Handles character attachment via CharacterAttachment component.",
        file: "src/components/Warhammer/Unitcard/Unitcard.tsx",
        props: ["unit: Unit", "armyUnit: ArmyUnit", "onChange: (update: Partial<ArmyUnit>) => void", "onRemove: () => void"],
      },
      {
        name: "CharacterCard()",
        description: "Renders a character attached to a unit with their own wargear selector.",
        detail: "Displays the character's name, faction, and points. Passes the character's wargear array to a WargearSelector instance, keeping character wargear state separate from the parent unit's wargear state. Includes a detach button that removes the character from the unit. If a character has wargear groups, those are forwarded to WargearSelector for exclusive selection logic.",
        file: "src/components/Warhammer/CharacterCard/CharacterCard.tsx",
        props: ["character: Character", "selectedWargear: string[]", "onChange: (wargear: string[]) => void", "onDetach: () => void"],
      },
      {
        name: "WargearSelector()",
        description: "Multi-select UI for weapons and equipment with group exclusivity and counters.",
        detail: "Renders wargear as toggle buttons or +/− counters depending on the wargear's countable flag. Enforces wargear group exclusivity — selecting one item from a group deselects all others in that group and their linkedWargear. Computes each countable item's effective max by subtracting reductions from active notes and other wargear counts. Handles linked counter pairs (swap UI). Shows an image gallery when items have images.",
        file: "src/components/Warhammer/WargearSelector/WargearSelector.tsx",
        props: ["wargear: WargearOption[]", "selected: string[]", "onChange: (ids: string[]) => void", "groups?: string[][]", "counts?: Record<string, number>", "onCountChange?: (updates: Record<string, number>) => void", "modelCount?: number"],
      },
      {
        name: "StatsModal()",
        description: "Full-screen modal showing weapon stat tables and unit abilities.",
        detail: "Assembles weapon profiles from multiple sources: the unit's defaultWargear (always equipped), selected optional wargear, note-activated weapons (from weaponId / weaponIds / slot selections), attached character weapons, and attached unit weapons. Renders each weapon as a table row with Range, Attacks, Skill, Strength, AP, Damage, and Keywords columns. Also lists unit abilities. Respects showForModelCounts and replacesDefaultWargear to hide irrelevant entries.",
        file: "src/components/Warhammer/StatsModal/StatsModal.tsx",
        props: ["unit: Unit", "armyUnit: ArmyUnit", "character?: Character", "onClose: () => void"],
      },
      {
        name: "CharacterAttachment()",
        description: "UI for picking and attaching a character to a unit.",
        detail: "Renders a dropdown of characters filtered to only those whose canAttachTo list includes the unit's ID. On selection, updates the armyUnit's attachedCharacter field and initialises characterWargear to empty. If the unit already has a character attached, shows the character's name with a detach option instead of the picker.",
        file: "src/components/Warhammer/CharacterAttachment/CharacterAttachment.tsx",
        props: ["unit: Unit", "allCharacters: Character[]", "attached?: string", "onAttach: (charId: string) => void", "onDetach: () => void"],
      },
      {
        name: "UnitAttachment()",
        description: "UI for attaching a secondary unit (e.g. a transport) to a unit.",
        detail: "Used for units that can carry or pair with another unit — for example an Invader ATV attaching to Outriders. Shows a picker filtered to the unit's attachableUnits list. Updates armyUnit.attachedUnit and initialises attachedUnitWargear. The attached unit's wargear and points are included in the parent unit's total.",
        file: "src/components/Warhammer/UnitAttachment/UnitAttachment.tsx",
        props: ["unit: Unit", "allUnits: Unit[]", "attached?: string", "onAttach: (unitId: string) => void", "onDetach: () => void"],
      },
      {
        name: "UnitImage()",
        description: "Faction-tinted unit portrait card with image or placeholder.",
        detail: "Selects the correct image field from the unit based on the current model count (image3, image5, image6, image10, image20, or image). Applies a CSS filter tinted to the faction's colour. Falls back to a styled placeholder with the unit's initials if no image is set. Used inside UnitCard as the visual thumbnail. Image box sizes: unit frame 280×260px (img 240px wide), attached character frame 200×200px (img 180px wide), standalone CharacterCard frame 280×260px (img 240px wide). Recommended image resolution: 480×480px minimum (square, PNG). A player's own picture (unit.customImage) is shown 240px tall with object-fit: contain, anchored to the bottom, so photos of any shape fit the frame.",
        file: "src/components/Warhammer/UnitImage/UnitImage.tsx",
        props: ["unit: Unit", "modelCount: number", "faction: string"],
      },
    ],
  },
  {
    id: "paint",
    label: "Mini Paint Tracker",
    tag: "tool",
    route: "/paint-tracker",
    description: "Gallery and editor for recording miniature paint recipes — colours, layers, and notes for each model. Tracks unit type and how far each model has got (built, primed, based, battle ready, finished), with alphabetical or other sorting, a progress panel, a painting goal and a weekly chart. Supports drag-and-drop between paint groups, JSON export, and PDF export.",
    tree: {
      name: "PaintTracker()",
      children: [
        { name: "Gallery view" },
        { name: "Detail view" },
        { name: "Editor view" },
      ],
    },
    improvements: [
      "Tag recipes by colour scheme, army, or difficulty so they're easier to find.",
      "Show on each mini which Army Builder units use its photo, with a link to change it.",
      "Mark a mini as painted on a chosen date, so a backlog can be added to the weekly chart.",
      "Fill in the unit type and model count from the Army Builder's unit data when the name matches a unit.",
    ],
    functions: [
      {
        name: "PaintTracker()",
        description: "Single-component page managing Gallery, Detail, and Editor views.",
        detail: "Manages three internal views in one component using a view state variable. Gallery shows a responsive grid of all saved miniatures. Clicking a miniature transitions to Detail view (read-only display of colours, layers, and notes). From Detail, clicking Edit transitions to the Editor view where the user can update or delete the miniature. Saving in the Editor writes to IndexedDB and returns to the gallery/detail view. New miniatures start from a blank template in the Editor. Records marked Recipe only can be selected in the editor to copy all their paint collections into the current recipe; copied paints are independent from the source. Recipe-only records can also be found from a virtual 'Recipe only' option in All groups even if they belong to another named group. The faction field suggests factions already used in the collection; a faction can also be omitted with the 'No faction' toggle. The group field suggests existing groups while still allowing new ones. Gallery controls filter by faction and group and sort by name A-Z, name Z-A, faction, recently added, or the percentage of models at Built, Primed, Based, Battle Ready or Finished; stage sorts put the highest percentage first, alphabetical ties follow, and pinned miniatures remain first. Clicking a stage total in the painting progress panel filters to miniatures where every model has reached that stage; click it again to clear. A hint under the Miniature Name field explains that a mini named after its unit (e.g. 'Intercessors') has its photo used in the Army Builder automatically. Each mini also has a Unit Type (including Epic Hero), Models in Unit and an independent stage editor for Built, Primed, Based, Battle Ready and Finished, each with − / + and 'all'. Model count can be replaced directly by typing. The same stage editor sits on the detail view and saves straight away. The gallery opens with a '// painting progress' panel: models Battle Ready out of the total, units finished, independent stage tracks with a legend of every stage's total, and one tile per unit type that filters the gallery when clicked. Below it, GoalPanel() shows the goal and the weekly chart. Every change to an existing mini's Battle Ready count is logged with withChange(); adding a new mini isn't, since it's often one painted long ago. Cards show 'x / y painted' (or '✓ painted') with independent stage tracks.",
        file: "src/pages/paint-tracker.tsx",
        state: ["view: 'gallery' | 'detail' | 'editor'", "records: MiniatureRecord[]", "searchQuery: string", "typeFilter: string | null", "factionFilter: string", "groupFilter: string", "sortOption: name, faction, newest or stage progress", "history: HistoryEntry[]", "goal: PaintGoal | null", "storageError: string"],
      },
      {
        name: "Painting progress (recordStages() / setStage() / collectionProgress() / armyProgress())",
        description: "Painting stages per mini, and painted-model counts across the Paint Tracker, per unit type, and for an army in the Army Builder.",
        detail: "STAGES lists Built, Primed, Based, Battle Ready and Finished in order. recordStages() reads each stage independently, clamped to the model count (missing or below one counts as one); a mini saved before stages existed counts its modelsPainted at every stage. setStage() changes only the selected stage. Each stage has a fixed visual colour: Built grey, Primed gold, Based blue, Battle Ready red-orange and Finished green. recordModels() returns the model count and Battle Ready count, which is what 'painted' means everywhere; records also keep modelsPainted equal to it for older code and backups. collectionProgress() totals models, painted models, units and finished units, overall and per unit type in UNIT_TYPES order (untyped minis under 'Other'), plus every stage's total. armyProgress() takes the army's units and characters with their model counts and links each to a Paint Tracker mini: the one picked for it under Army Builder → Your images, or else the mini named after it (findMatchingMini() from customImages.ts, photo or not). A mini counts at most as many painted models as the army fields. loadProgressRecords() asynchronously reads records from Paint Tracker's IndexedDB storage. armyProgress() also returns per-entry details (painted, models, the mini's name), which progressBreakdown() turns into one tooltip line per unit. modelMismatch() returns a warning when a mini's model count differs from the unit's, saying how many models count as painted. Tested in paintProgress.test.ts.",
        file: "src/utils/paintProgress.ts",
      },
      {
        name: "Painting history and goal (withChange() / goalProgress() / weeklyTotals())",
        description: "Logs every change to a mini's painted count, and counts it against a goal of models per week or month.",
        detail: "The log is saved under paint-tracker-history as { date, recordId, painted } entries, painted being the change (negative when a count was corrected down), and keeps the latest 5000. withChange() returns the history with a new entry, or the same array when the count didn't move. The goal is saved under paint-tracker-goal as { models, period: 'week' | 'month' }. Weeks start on Monday (startOfWeek()), in local time. goalProgress() sums the net change since the start of this week or month, never below zero, and says whether the goal is reached. weeklyTotals() returns the net models painted in each of the last 12 weeks, oldest first. Both keys are in the site backup under Mini Paint Tracker. Tested in paintHistory.test.ts.",
        file: "src/utils/paintHistory.ts",
      },
      {
        name: "StageBar() / StageEditor() / GoalPanel()",
        description: "The Paint Tracker's stage bar, stage editor, and goal panel with the weekly chart.",
        detail: "StageBar() draws an independent progress track for each stage, so a later stage can have more models than an earlier one; its title and aria-label list the counts, and legend adds each stage's total below. Built, Primed, Based, Battle Ready and Finished use distinct colours in both stage bars and stage editor labels. StageEditor() has a row per stage with − / + / all buttons and calls onChange with setStage(), changing only that stage. GoalPanel() shows 'x / y models this week/month' with a bar, a form to set, change or remove the goal, and WeeklyChart(): a 12-week bar chart of models painted (one series, so no legend) with the largest value on the axis, a tooltip on hover, a note when nothing is logged yet, and a visually hidden table of the same numbers for screen readers.",
        file: "src/components/PaintProgress/PaintProgress.tsx",
        props: ["StageBar: counts: StageCounts, models: number, legend?: boolean", "StageEditor: counts: StageCounts, models: number, onChange: (next: StageCounts) => void", "GoalPanel: history: HistoryEntry[], goal: PaintGoal | null, onGoalChange: (goal: PaintGoal | null) => void"],
      },
      {
        name: "Paint Tracker image handling (resizeImageToDataUrl() / saveRecords())",
        description: "Shrinks uploaded miniatures for storage and reports browser-storage failures.",
        detail: "resizeImageToDataUrl() rejects non-image files and files above 25 MB, decodes the image in a browser Image object, and redraws it onto a canvas capped at 800px on the longest side at 72% JPEG quality. It removes the temporary object URL in a finally block and returns a data URL for the editor preview. Paint Tracker records are stored in IndexedDB, with photos stored as Blobs; the first load migrates miniature-paint-records from localStorage. JSON exports still include images as data URLs, and quota or access errors are shown in the tracker.",
        file: "src/utils/imageResize.ts",
      },
      {
        name: "PaintInventory()",
        description: "Inventory manager for commonly used paint brands and colours.",
        detail: "Maintains a persistent list of paint entries saved to localStorage. Supports adding and removing paints, categorising (base, layer, technical, wash, contrast), searching and filtering, and JSON import/export with duplicate merging. Items provide suggestions to the Paint Tracker editor.",
        file: "src/pages/paint-inventory.tsx",
        state: ["items: InventoryEntry[]", "searchQuery: string", "filterCategory: string"],
      },
    ],
  },
  {
    id: "pixel",
    label: "Pixel Art Editor",
    tag: "creative",
    route: "/pixel-art",
    description: "Browser-based pixel canvas editor supporting multiple canvas sizes, a full tool set, and PNG export.",
    tree: { name: "PixelArt()" },
    improvements: [
      "Add animation frame support — multiple frames with a preview loop.",
      "Add layers so elements can be drawn and edited independently.",
      "Support larger canvas sizes (64×64, 128×128).",
      "Add a symmetry mode (horizontal/vertical mirror) for drawing.",
      "Save and load projects from localStorage so work isn't lost on refresh.",
      "Add a colour history row showing recently used colours.",
    ],
    functions: [
      {
        name: "PixelArt()",
        description: "Entire pixel art editor in one component — canvas, tools, palette, undo, and export.",
        detail: "Stores the canvas as a flat array of hex colour strings (one entry per pixel). Renders pixels as a CSS grid of div elements. Supports four tools: pencil (paint one pixel), eraser (set to transparent), flood fill (BFS from clicked pixel replacing colour), and eyedropper (pick a colour from the canvas). Maintains an undo stack (array of canvas snapshots) capped at 50 steps. The colour palette is user-editable. PNG export draws to an off-screen HTMLCanvasElement and triggers a download link.",
        file: "src/pages/pixel-art.tsx",
        state: ["canvas: string[]", "tool: 'pencil' | 'eraser' | 'fill' | 'eyedropper'", "colour: string", "undoStack: string[][]", "size: 8 | 16 | 32"],
      },
    ],
  },
  {
    id: "todo",
    label: "Kanban Board",
    tag: "utility",
    route: "/todo-app",
    description: "Drag-and-drop Kanban board with three columns (To Do, In Progress, Done), per-card menus for moving, setting priority, adding notes, and deadlines, plus edit-in-place and localStorage persistence.",
    tree: {
      name: "KanbanApp()",
      children: [
        { name: "DeadlineInput()" },
      ],
    },
    improvements: [
      "Support drag-to-reorder within a column, not just between columns.",
      "Let users create and rename their own columns.",
      "Add a search/filter bar to find cards by keyword, priority, or deadline.",
      "Sync to a backend so boards persist across devices.",
    ],
    functions: [
      {
        name: "KanbanApp()",
        description: "Root Kanban board — manages columns, drag-and-drop, card menus, priority, notes, deadlines, and edit-in-place.",
        detail: "Stores all cards in a single KanbanCard[] array. Each card has an id, text, column ('todo' | 'inprogress' | 'done'), createdAt, and optional fields: ISO deadline string, priority ('low' | 'medium' | 'high'), and notes string. HTML5 drag-and-drop is handled by tracking dragId and dragOverCol through the drag lifecycle — dropping calls handleDrop() which reassigns the card's column. Per-card menus are toggled via menuCardId; a fixed transparent overlay closes them on outside clicks. moveCard() updates the column and closes the menu. updatePriority() toggles priority (clicking the active level clears it). updateNotes() sanitises and persists the notes field. Double-clicking a card's text enters edit mode (editId + editText), committed on blur or Enter. All state is written to localStorage on every change via a useEffect.",
        file: "src/pages/todo-app.tsx",
        state: ["cards: KanbanCard[]", "input: string", "dragId: string | null", "dragOverCol: Column | null", "editId: string | null", "editText: string", "menuCardId: string | null"],
      },
      {
        name: "DeadlineInput()",
        description: "Text input that auto-formats to DD/MM/YYYY as the user types digits.",
        detail: "Keeps a local draft string so partial input (e.g. '12/0') is preserved mid-type. On each keystroke, non-digit characters are stripped and slashes are re-inserted automatically at positions 2 and 4. When draft reaches 10 characters, dmyToIso() converts it to YYYY-MM-DD and fires onChange if the date is valid. Clearing the field fires onChange with an empty string to remove the deadline. A useEffect syncs the draft back to the canonical ISO value whenever the parent clears the deadline externally (e.g. via the 'Clear deadline' button).",
        file: "src/pages/todo-app.tsx",
        props: ["value: string (ISO YYYY-MM-DD or empty)", "onChange: (iso: string) => void"],
      },
      {
        name: "updatePriority()",
        description: "Sets or clears a card's priority level.",
        detail: "Accepts 'low' | 'medium' | 'high' | undefined. Passing undefined removes the priority field from the card. Called from the dropdown priority buttons — clicking the currently active level passes undefined so it acts as a toggle.",
        file: "src/pages/todo-app.tsx",
      },
      {
        name: "updateNotes()",
        description: "Sanitises and persists a card's notes string.",
        detail: "Runs the input through sanitizeText() with a 1000-character cap. Stores the result as notes on the card, or removes the field entirely when the string is empty. Called on every keystroke from the notes textarea in the card dropdown.",
        file: "src/pages/todo-app.tsx",
      },
      {
        name: "formatDeadline()",
        description: "Parses an ISO date string and returns a DD/MM/YYYY label plus an overdue flag.",
        detail: "Appends T00:00:00 before parsing to avoid timezone shifts. Returns null for invalid dates so callers skip rendering the badge entirely. Otherwise returns label (DD/MM/YYYY) and overdue (true when the deadline is strictly before today at midnight).",
        file: "src/pages/todo-app.tsx",
      },
      {
        name: "dmyToIso()",
        description: "Validates a DD/MM/YYYY string and converts it to ISO YYYY-MM-DD.",
        detail: "Splits on '/', verifies each segment is the correct length (2 / 2 / 4), constructs the ISO string, then round-trips through new Date() to reject impossible dates such as 31/02/2026. Returns null on any failure so DeadlineInput only calls onChange with well-formed values.",
        file: "src/pages/todo-app.tsx",
      },
    ],
  },
  {
    id: "tactics",
    label: "Tactics Game",
    tag: "game",
    route: "/tactics-game",
    description: "Turn-based strategy on a 10×10 grid — pick your faction, deploy units, and outmanoeuvre the enemy.",
    tree: {
      name: "TacticsGame()",
      children: [
        { name: "Mode select screen" },
        { name: "Army select screen" },
        { name: "Game board (10×10 grid)" },
      ],
    },
    improvements: [
      "Improve CPU AI — currently basic, could use simple minimax or threat heuristics.",
      "Add more unit types per faction with distinct abilities.",
      "Add fog of war so players can't see the full enemy army.",
      "Show move range and attack range as highlighted tiles before acting.",
      "Add a replay system to review the finished game turn by turn.",
      "Add sound effects for movement and combat.",
    ],
    functions: [
      {
        name: "TacticsGame()",
        description: "Root game component managing mode select, army picks, and the live game loop.",
        detail: "Three-phase component: (1) Mode select — player chooses vs CPU or hotseat. (2) Army select — each side picks from available faction units with a points budget. (3) Gameplay — a 10×10 grid where players alternate moving units and resolving combat. Grid state is a 2D array of cells, each containing a unit reference or null. On each turn, clicking a unit highlights legal moves; clicking a destination moves it. Combat triggers when a unit moves into an occupied enemy cell.",
        file: "src/pages/tactics-game.tsx",
        state: ["phase: 'mode' | 'army-select' | 'game'", "grid: Cell[][]", "turn: 'p1' | 'p2'", "selectedUnit: Unit | null"],
      },
    ],
  },
  {
    id: "password",
    label: "Password Strength Checker",
    tag: "utility",
    route: "/password-strength",
    description: "Real-time entropy analysis and pattern detection to evaluate password strength.",
    tree: { name: "PasswordStrength()" },
    improvements: [
      "Add a passphrase generator as an alternative to single-word passwords.",
      "Show time-to-crack estimates for different attack scenarios (online / offline / GPU).",
      "Allow saving and comparing multiple passwords side by side.",
    ],
    functions: [
      {
        name: "PasswordStrength()",
        description: "Analyses a typed password in real time for entropy, patterns, strength, and known breaches.",
        detail: "On every keystroke, recalculates Shannon entropy (bits per character × length), runs pattern checks (dictionary substring match, keyboard walk detection, character repetition runs), and assigns a strength level (weak / fair / good / strong). Displays a segmented meter, an entropy value in bits, a checklist of criteria, and actionable suggestions. After a 600ms debounce, calls the Have I Been Pwned k-anonymity API — only the first 5 characters of the SHA-1 hash are sent, never the password itself — and shows a breach count. Password input has a show/hide toggle.",
        file: "src/pages/password-strength.tsx",
        state: ["password: string", "visible: boolean", "pwnedCount: number | null", "pwnedLoading: boolean"],
      },
    ],
  },
  {
    id: "ratelimiter",
    label: "Rate Limiter Demo",
    tag: "demo",
    route: "/rate-limiter",
    description: "Interactive visualiser for four classic API rate-limiting algorithms.",
    tree: {
      name: "RateLimiter()",
      children: [
        { name: "Fixed Window panel" },
        { name: "Sliding Window panel" },
        { name: "Token Bucket panel" },
        { name: "Leaky Bucket panel" },
      ],
    },
    improvements: [
      "Let the user configure each algorithm's parameters (window size, token refill rate, bucket capacity) via sliders.",
      "Add a burst mode button that fires many requests at once to stress-test each algorithm.",
      "Show a real-time graph of request accept/reject rate over time.",
      "Add explanatory tooltips on each algorithm explaining why a request was accepted or rejected.",
      "Support multiple simulated endpoints with independent rate limits.",
    ],
    functions: [
      {
        name: "RateLimiter()",
        description: "Demonstrates four rate-limiting algorithms with live visualisation.",
        detail: "Renders four algorithm panels side by side: Fixed Window (request count resets on a fixed interval), Sliding Window (rolling count over the last N seconds), Token Bucket (tokens refill at a rate, consumed per request), and Leaky Bucket (requests queue and drain at a fixed rate). Firing a request updates all four algorithms simultaneously. Each panel shows its internal state (token count, window fill, queue length) as an animated bar or counter, and highlights accepted vs rejected requests in a log.",
        file: "src/pages/rate-limiter.tsx",
        state: ["algorithms: AlgorithmState[]", "requestLog: RequestEntry[]", "firing: boolean"],
      },
    ],
  },
  {
    id: "blog",
    label: "The Log",
    tag: "content",
    route: "/blog",
    description: "Personal blog rendered as sealed envelopes that open to reveal posts.",
    tree: { name: "Magazine()" },
    improvements: [
      "Add Markdown rendering so posts can use headings, bold, lists, and code blocks.",
      "Add tags/categories so posts can be filtered by topic.",
      "Add a search bar to find posts by keyword.",
      "Load posts from a CMS or markdown files instead of hardcoded strings.",
      "Add an RSS feed.",
    ],
    functions: [
      {
        name: "Magazine()",
        description: "Blog reader with animated envelope open/close per post.",
        detail: "Renders each blog post as a styled envelope. Clicking an envelope triggers a CSS open animation (flap lifts, content slides up). The component tracks which envelope is open via a state map keyed by post ID so multiple envelopes can be open at once. Post content is stored inline as plain text or simple HTML. A second click re-seals the envelope with a close animation.",
        file: "src/pages/magazine.tsx",
        state: ["openPosts: Record<string, boolean>"],
      },
    ],
  },
  {
  id: "dice",
  label: "Dice Balance Tester -curently removed-",
  tag: "tool",
  route: "",

  description:
    "Statistical dice analysis tool with chi-square testing, bootstrap resampling, fairness scoring, and distribution visualisation.",

  tree: {
    name: "DiceBalanceTester()",
    children: [
      { name: "DiceInput()" },
      { name: "StatsPanel()" },
      { name: "BalanceVerdict()" },
      { name: "DistributionChart()" }
    ]
  },

  improvements: [
    "Support d4, d6, d8, d10, d12 and d20.",
    "Export results as PDF.",
    "Import roll logs from CSV.",
    "Compare multiple dice side-by-side.",
    "Show bootstrap confidence intervals for each face."
  ],

  functions: [
    {
      name: "DiceBalanceTester()",
      description:
        "Main page component managing roll counts, analysis, and visualisation.",

      detail:
        "Stores face counts in state, allows manual entry and quick-roll recording, calculates fairness metrics, and renders charts and verdicts.",

      file: "",

      state: [
        "counts: number[]",
        "selectedDie: number"
      ]
    },

    {
      name: "DiceInput()",
      description:
        "Input panel for entering roll counts manually or incrementing results.",

      detail:
        "Provides numeric inputs for each face and quick-add buttons for live recording.",

      file:
        "src/components/dice-balance/DiceInput.tsx",

      props: [
        "counts: number[]",
        "onChange: (index:number,value:number)=>void",
        "onIncrement: (face:number)=>void"
      ]
    },

    {
      name: "analyzeDice()",
      description:
        "Calculates fairness metrics from observed rolls.",

      detail:
        "Computes expected frequencies, chi-square statistic, bootstrap confidence intervals, fairness score and final rating.",

      file:
        "src/utils/diceAnalysis.ts"
    },

    {
      name: "bootstrapChiSquare()",
      description:
        "Performs bootstrap resampling of the observed data.",

      detail:
        "Expands counts into a roll history, repeatedly samples with replacement, recalculates chi-square, and produces confidence intervals.",

      file:
        "src/utils/diceAnalysis.ts"
    },

    {
      name: "DistributionChart()",
      description:
        "Visualises face frequencies as percentage bars.",

      detail:
        "Displays observed frequencies for each face and highlights deviations from expected values.",

      file:
        "src/components/dice-balance/DistributionChart.tsx",

      props: [
        "counts: number[]"
      ]
    }
  ]
},
{
  id: "familytree",
  label: "Family Tree",
  tag: "tool",
  route: "/family-tree",
  description:
    "Family tree editor: drag cards on a pannable, zoomable canvas, link relatives, group people and highlight whole families.",

  tree: {
    name: "FamilyTree()",
    children: [
      { name: "Toolbar()", children: [{ name: "Menu()" }] },
      { name: "Sidebar()", children: [{ name: "Menu()" }] },
      { name: "PersonCard()" },
      { name: "PersonEditor()", children: [{ name: "Menu()" }] },
    ],
  },

  improvements: [
    "Crop or reposition a photo after uploading it, instead of always centring it.",
    "Undo and redo for edits, moves and deletes.",
    "A printable PDF or PNG export of the current view.",
    "Import and export GEDCOM (.ged) files so trees can move to and from other genealogy apps.",
    "Ask before deleting with an in-page dialog instead of window.confirm.",
  ],

  functions: [
    {
      name: "FamilyTree()",
      description: "Page component: holds the tree, card positions, selection, search, highlighted family or group, and the pannable, zoomable canvas.",
      detail: "Loads the saved tree while creating state (the Smith sample only on a first visit, so deleting everyone doesn't bring it back) and saves it with positions on every change. The selected person is stored as an id and looked up in the tree, so the editor never shows stale data. The canvas is panned by dragging the background or with the wheel, and zoomed with Ctrl/⌘ + wheel around the cursor (a non-passive listener) or the toolbar; zoomTo() keeps a point still, fitToView() frames everyone shown, centerOn() centres one card. Cards are dragged freely with pointer events, like the DM Screen story board: the canvas captures the pointer, cards follow it live, and positions are stored in grid units that don't have to be whole numbers. While dragging, alignToNeighbours() pulls the card onto a nearby card's row or column and dashed guides show it (hold Alt to place it exactly). With View → Snap to grid on, cards jump between cells instead and nearestFreeCell() stops two sharing one. New cards also go through nearestFreeCell(): Add person puts one in the middle of the screen (viewCenterCell()), and Add relative puts it next to the selected person (parents above, children below, others beside), moving everyone down a row when a parent is added to the top row. Ctrl/Shift-click adds cards to a selection and Shift-drag on the background draws a box; grabbing any picked card moves them all, and the arrow keys nudge them (Shift for bigger steps). Dropping cards on a sidebar group (found under the pointer by its data-folder-id) adds them to it and puts the cards back. Lines are re-measured from the rendered cards in a layout effect and when a ResizeObserver sees a card change size. Picking a family or group dims everyone outside it, and any line touching them. Keyboard: F fits, C centres the selected person, + and − zoom, arrows nudge, Escape clears the selection. Import asks before replacing a non-empty tree and resets the file input so the same file can be picked again; messages show in a toast. handlePhoto() tries saving the tree with a new photo before applying it, so a full localStorage refuses that photo with a message instead of the whole tree silently not saving.",
      file: "src/pages/FamilyTree.tsx",
      state: [
        "tree: FamilyTreeData",
        "memberPositions: Record<string, GridPosition>",
        "selectedId: string | null",
        "extraIds: string[]",
        "snapToGrid: boolean",
        "search: string",
        "activeGroupId: string | null",
        "zoom: number",
        "viewOffset: { x: number; y: number }",
        "lineStyle: LineStyle",
      ],
    },
    {
      name: "Toolbar()",
      description: "Add person, the File and View dropdowns, a −/100%/+ zoom control and the people / generations count.",
      detail: "File holds Export as JSON and Import JSON…. View holds Fit everyone on screen, Center on selected (disabled with nobody selected), Actual size, the curved or classic line choice and Free placement or Snap to grid (each shown with a tick), and Auto-arrange everyone, which asks first because it moves hand-placed cards.",
      file: "src/components/FamilyTree/Toolbar.tsx",
    },
    {
      name: "Menu()",
      description: "Reusable dropdown: a button that opens a list of actions, headings and dividers.",
      detail: "Entries can have an icon, a hint, a tick (checked), be disabled or marked as dangerous. Closes when an entry is picked, on a click outside or on Escape. Used by the toolbar, the sidebar's group actions and the editor's Add relative and ⋯ menus.",
      file: "src/components/FamilyTree/Menu.tsx",
    },
    {
      name: "Sidebar()",
      description: "Search plus collapsible Families, Groups and People sections.",
      detail: "Families come from getFamilyBranches() and Groups are the saved folders; clicking either highlights its people on the tree. Each group has a ⋯ menu (Edit, Highlight, Delete with a confirm) and lights up when cards dragged from the tree are over it. The New group form needs only a name; people can be picked from a dropdown or dropped in later. The People list shows lifespans, and picking someone selects and centres them.",
      file: "src/components/FamilyTree/Sidebar.tsx",
    },
    {
      name: "PersonCard()",
      description: "One card on the tree: initials or photo, name, gender, lifespan and the pinned jobs (pinnedJobTitles()).",
      detail: "The top border is blue, pink or gold by gender, or the person's line colour. Deceased people get a † and a greyed photo; the selected card gets a gold ring and cards outside the highlighted family or group are dimmed.",
      file: "src/components/FamilyTree/PersonCard.tsx",
    },
    {
      name: "PersonEditor()",
      description: "Right-hand panel for the selected person, in collapsible sections: Details, Birth & death, Occupations, Relationships, Line from parents, Contact & notes.",
      detail: "Details starts with the photo: click the box or Upload photo, or drop an image on it, and it's shrunk by resizeImageToDataUrl() and shown on the card; Change and Remove replace or clear it. The header has an Add relative menu (a new parent, child, spouse, ex-spouse, sibling, cousin or family friend, already linked) and a ⋯ menu (Center, Close); Delete uses a two-click confirmation. When adding a second parent, spouse or child, it asks whether the related parents should be linked as spouses or whether the spouse should also be a parent. Each relationship row has the person's name (click to open them), a dropdown that changes the kind of link in place, and × to remove it; cousins worked out through parents are listed read-only. The Link row connects someone already in the tree and shows connectRelation()'s error or a confirmation. Warns when the death date is before the birth date. Birth & death holds the born and died dates, where they were born, cause of death and where they're buried. Occupations (JobList()) lists every job with a title, place and from/to years, oldest first, with how long it lasted (jobSpan(): to the end year, else to their death or this year); Pin shows a job on the card, the first job added is pinned, and removing one asks first, as do removing a link and a photo. Saves from before jobs had one occupation field, which normalizeTree() turns into a pinned job.",
      file: "src/components/FamilyTree/PersonEditor.tsx",
    },
    {
      name: "connectRelation()",
      description: "Links two people as parent, child, spouse, ex-spouse, sibling, cousin, step-relative or family friend, keeping one link per pair.",
      detail: "Clears any existing link between the two first (clearRelationsBetween()), so someone can't be a sibling and a cousin, or a parent and a spouse, at once. A parent or child link is refused with a readable error when the would-be parent is already a descendant of the child (getDescendantIds()), so nobody becomes their own ancestor. Returns { tree, error? }; on an error the tree is unchanged.",
      file: "src/utils/FamilyTreeUtils.ts",
    },
    {
      name: "addRelative()",
      description: "Creates a new person already linked to someone, for the editor's Add relative menu.",
      detail: "The new person is called 'New' with the member's last name. A new child also gets the member's only spouse as a second parent, and a new sibling gets the member's parents. The page places the card next to that person: parents above, children below, others beside (moving everyone down a row if there's no room above). Add person puts the card in the middle of the screen.",
      file: "src/utils/FamilyTreeUtils.ts",
    },
    {
      name: "getFamilyBranches()",
      description: "Lists one family per founding couple for the sidebar.",
      detail: "A founder has no parents in the tree and at least one child; their spouses without parents join them, so 'Jane & John Smith' is one entry and an in-law isn't a family of their own. Each family holds the founders, all their descendants and those descendants' spouses, plus brothers and sisters linked by hand who have no parents in the tree (and their spouses), so their sibling lines show when the family is highlighted or exported. A hand-linked sibling with parents in the tree stays in their parents' family.",
      file: "src/utils/FamilyTreeUtils.ts",
    },
    {
      name: "alignToNeighbours()",
      description: "Pulls a freely dragged card onto the row or column of the nearest card within a few pixels.",
      detail: "Compares top edges for rows and left edges for columns and picks the closest within the threshold (10 screen px, divided by the zoom). Returns the adjusted point and where the guides go. Lining cards up on exactly the same row keeps marriage lines straight, since familyTreeLines only treats cards less than 1px apart as one row.",
      file: "src/utils/FamilyTreeUtils.ts",
    },
    {
      name: "nearestFreeCell()",
      description: "The free grid cell closest to where a card was dropped.",
      detail: "Used when Snap to grid is on and for new people. Freely placed cards count as the cell they mostly cover. Ignores the moving card's own cell, keeps cells at x, y ≥ 0, and searches outward in rings, preferring the same row.",
      file: "src/utils/FamilyTreeUtils.ts",
    },
    {
      name: "searchPeople()",
      description: "Filters people by name, occupation or birth year.",
      detail: "Case-insensitive and ignores surrounding spaces; an empty search returns everyone.",
      file: "src/utils/FamilyTreeUtils.ts",
    },
    {
      name: "formatLifespan() / hasImpossibleDates()",
      description: "'1950 – 2020', 'b. 1950' or 'd. 2020' from ISO dates, and whether death comes before birth.",
      detail: "Only the year is shown on cards and in lists. ISO dates compare as strings, so hasImpossibleDates() is a plain string comparison.",
      file: "src/utils/FamilyTreeUtils.ts",
    },
    {
      name: "saveTree() / loadTree() / hasSavedTree()",
      description: "Keep the tree, groups and positions in localStorage under 'family-tree-data'.",
      detail: "loadTree() runs the saved data through normalizeTree(), the same check used for imports. hasSavedTree() tells a first visit apart from a tree that was emptied on purpose. saveTree() returns false when the browser refuses (usually because storage is full).",
      file: "src/utils/FamilyTreeUtils.ts",
    },
    {
      name: "resizeImageToDataUrl()",
      description: "Shrinks an uploaded picture to a small JPEG data URL so profile photos fit in localStorage.",
      detail: "Loads the file through an object URL, scales it so the longest side is at most 400px (never enlarging), draws it on a canvas over a dark background (JPEG has no transparency) and exports at quality 0.82, roughly 20–60 KB. Rejects non-image files and unreadable images with a readable error, and always frees the object URL.",
      file: "src/utils/imageResize.ts",
    },
    {
      name: "buildConnectionPaths()",
      description:
        "Turns the members and their card positions into SVG paths for every relationship line on the canvas.",

      detail:
        "Draws lines the way a paper family tree does. Spouses get a horizontal marriage line 40px below the top of the cards (an elbow when they sit on different rows), and ex-spouses get the same line with their own CSS class. Children with the same set of visible parents share one horizontal bus halfway between the rows, fed from the middle of the marriage line when the parents sit side by side with no card between them, or from the bottom of each parent's card otherwise. Buses between the same two rows are staggered by 8px so they don't overlap. A child with a lineColor gets its own full line in that colour on a separate lane next to the bus, and coloured lines are returned last so they are drawn on top. Siblings who don't share a visible parent, and cousins added by hand (not those already implied by linked parents, via getDerivedCousinIds()), get a bracket above their cards. With the 'curved' LineStyle, each parent-to-child link is instead an S-curve ending in an arrowhead, and brackets become arches. FamilyTree() calls it whenever the tree, positions or line style change and stores the chosen style under 'family-tree-line-style' in localStorage. Three View settings change what's drawn: sibling lines (only when parents don't connect them, or always: each group of brothers and sisters joined neighbour to neighbour), cousin lines (only hand-added ones the tree can't work out, or always: one arch per pair of cousin families, between their nearest cards, counting cousins through shared grandparents), and step-family lines (show or hide). Step lines come from getStepFamily(): a parent's spouse who isn't your parent is a step-parent (orange dashed line down to the child, crossing just below the step-parent in its own lane), and a step-parent's children who share no parent with you are step-siblings (orange arc above the sibling and cousin arcs). Step family can also be linked by hand (Step-parent, Step-child and Step-sibling in the link type list, stored two-way as stepParents / stepChildren / stepSiblings) for when it can't be worked out, e.g. when the remarriage isn't in the tree; hand-linked step-parents also count when working out step-siblings. The person panel lists hand-linked ones with a type picker, and worked-out ones as '(via marriage)'.",

      file: "src/utils/familyTreeLines.ts",
    },
  ],
},
{
  id: "projecttree",
  label: "Project Tree",
  tag: "tool",
  route: "/project-tree",
  description:
    "Hierarchical project documentation tool with draggable nodes, rich content blocks, image support, JSON import/export, and a visual knowledge tree.",

  tree: {
    name: "ProjectTree()",
    children: [
      {
        name: "TreeToolbar()",
      },
      {
        name: "Tree()",
        children: [
          {
            name: "TreeNode()",
          },
        ],
      },
      {
        name: "NodeEditor()",
      },
    ],
  },

  improvements: [
    "Support drag-and-drop reordering of content blocks within a node.",
    "Add searchable tags and categories for nodes.",
    "Allow collapsing and expanding all tree branches at once.",
    "Support Markdown formatting inside text and note blocks.",
    "Add read-only syntax highlighting to code blocks (an overlay behind the textarea), still without running anything.",
    "Add automatic backlinks between related nodes.",
    "Add version history so node edits can be restored.",
    "Export documentation as Markdown, PDF, or HTML.",
    "Support collaborative editing and cloud synchronization.",
  ],

  functions: [
    {
      name: "ProjectTree()",
      description:
        "Main page component managing the entire project tree, node editor, and application state.",

      detail:
        "Acts as the root component for the application. Stores the complete tree structure, currently selected node, drag-and-drop state, and editing actions. Handles creating, deleting, renaming, moving, importing, and exporting nodes. Passes callbacks to the Tree and NodeEditor components so they can modify the shared tree while keeping all state centralized.",

      file: "src/pages/project-tree.tsx",

      state: [
        "tree: TreeNodeData",
        "selectedNodeId: string | null",
        "imageTarget: string | null",
      ],
    },

    {
      name: "Tree()",
      description:
        "Displays the hierarchical node structure with drag-and-drop support.",

      detail:
        "Wraps the tree inside a DndContext and renders every root node recursively using TreeNode components. Handles drag events and forwards move operations to the parent component when a node is dropped.",

      file: "src/components/Tree/Tree.tsx",

      props: [
        "tree: TreeNodeData",
        "selectedId: string | null",
        "onMove()",
        "onSelect()",
      ],
    },

    {
      name: "TreeNode()",
      description:
        "Renders a single tree node with editing, deletion, child creation, and drag handles.",

      detail:
        "Represents one item inside the project tree. Supports inline renaming, expanding and collapsing children, adding child nodes, deleting nodes, and dragging to reorder the hierarchy. Recursively renders child TreeNode components to build the full tree.",

      file: "src/components/Tree/TreeNode.tsx",

      props: [
        "node: TreeNodeData",
        "selectedId: string | null",
        "onSelect()",
        "onDelete()",
        "onRename()",
        "onToggle()",
        "onAddChild()",
      ],
    },

    {
      name: "TreeToolbar()",
      description:
        "Toolbar providing project import, export, and root node creation.",

      detail:
        "Displays dropdown menus for file operations and tree management. Allows importing and exporting the project as JSON and creating new root nodes while keeping the interface minimal.",

      file: "src/components/Tree/TreeToolbar.tsx",

      props: [
        "onAddRoot()",
        "onImportJson()",
        "onExportJson()",
      ],
    },

    {
      name: "NodeEditor()",
      description:
        "Editor panel used for modifying the selected node's content blocks.",

      detail:
        "Displays the selected node's page title and all attached content blocks. Supports text, note, link, image and code blocks with individual editing controls. Allows adding new blocks, deleting blocks, reordering them, and uploading images while updating the shared tree state. Rendered inline in the page component rather than as a separate file.",

      file: "src/pages/project-tree.tsx",

      props: [
        "selectedNode: TreeNodeData",
        "onUpdateBlock()",
        "onAddBlock()",
        "onDeleteBlock()",
        "onMoveBlock()",
      ],
    },
    {
      name: "CodeBlock()",
      description:
        "A block for keeping code snippets: a monospace editor with line numbers, a language label and copy. The code is never run.",
      detail:
        "The code is only ever text in a textarea — never evaluated or inserted as HTML. Tab and Shift+Tab indent or outdent the selected lines and Enter keeps the indentation (adding one level after {, [, ( or :), using indentSelection() and newlineWithIndent() from codeEditing.ts. {, [ and ( close themselves (typeOpener(), which also wraps a selection and skips pairing right before a word), typing the closer steps over an existing one (typeCloser()), Backspace in an empty pair removes both (backspacePair()), and Enter between a pair moves the closer to its own line. AltGr, which Swedish layouts use for { and [, isn't mistaken for a Ctrl shortcut. Those edits go through document.execCommand('insertText') so Ctrl+Z still works, with a fallback that sets the value. Esc makes the next Tab move focus out of the box, so keyboard users aren't trapped. The language is stored on the block and shown in its header.",
      file: "src/components/Tree/CodeBlock.tsx",
      props: [
        "value: string",
        "language: string",
        "onChange(value)",
        "onLanguageChange(language)",
      ],
    },
    {
      name: "Tree helpers (toggleNode() / renameNode() / deleteNode() / addNode())",
      description:
        "Immutable updates to the project tree: collapse or expand, rename, delete and add a child.",

      detail:
        "Each function walks the tree recursively and returns a new tree with copies along the changed path, so React sees a new object and re-renders. toggleNode() flips the node's collapsed flag, renameNode() sets its title, addNode() appends a new node to the end of the parent's children, and deleteNode() filters the node (with its whole subtree) out of whichever children list holds it. deleteNode() only looks at children, so the root itself can't be deleted. ProjectTree() calls them inside updateTree().",

      file: "src/utils/treeUtils.ts",
    },
    {
      name: "moveTreeNode()",
      description:
        "Moves a dragged node, with its subtree, inside the node it was dropped on.",

      detail:
        "Called from Tree()'s onDragEnd with the dragged and target ids. It removes the dragged node from wherever it is, then appends it as the last child of the target and expands the target so the moved node is visible. Dropping a node on itself does nothing. There is no check that the target is outside the dragged subtree: if a node is dropped on one of its own descendants, the target is removed along with it and is not found again, so the whole branch disappears from the tree.",

      file: "src/utils/treeNotionMove.ts",
    },
    {
      name: "codeEditing.ts (code block helpers)",
      description:
        "The language list and the pure text-editing functions behind CodeBlock().",

      detail:
        "CODE_LANGUAGES lists the 17 languages a code block can be labelled with (Plain text, TypeScript, C#, SQL, Shell and so on), DEFAULT_LANGUAGE is TypeScript for new blocks, and languageLabel() falls back to 'Plain text' for unknown values. Every editing helper takes the current value and selection and returns an Edit ({ value, selectionStart, selectionEnd }), or null when it doesn't apply: indentSelection() for Tab and Shift+Tab with a two-space INDENT, newlineWithIndent() for Enter, typeOpener() / typeCloser() for bracket pairs, and backspacePair() for removing an empty pair. lineCount() feeds the line-number gutter. Keeping these free of the DOM is what lets codeEditing.test.ts cover them.",

      file: "src/utils/codeEditing.ts",
    },
  ],
},
  {
    id: "warhammertoolkit",
    label: "Warhammer Toolkit",
    tag: "tool",
    route: "/warhammer-toolkit",
    description: "Exact-odds toolkit for Warhammer 40K 10th edition — a Mathhammer calculator for one attack sequence, a Battle tab that pits two units against each other over several rounds, a Game Tracker for rounds, phases, CP and victory points, and a Dice Tester that checks whether a physical die is fair.",
    tree: {
      name: "WarhammerToolkit()",
      children: [
        {
          name: "Mathhammer()",
          children: [
            { name: "WeaponRowsEditor()" },
            { name: "SituationEditor()" },
            { name: "DefenceEditor()" },
            {
              name: "Results()",
              children: [{ name: "KillChart()" }],
            },
          ],
        },
        {
          name: "Battle()",
          children: [
            { name: "DefenceEditor()" },
            { name: "WeaponRowsEditor()" },
            { name: "SituationEditor()" },
            {
              name: "ExchangeResults()",
              children: [
                {
                  name: "Results()",
                  children: [{ name: "KillChart()" }],
                },
              ],
            },
            {
              name: "DuelResults()",
              children: [
                { name: "DuelChart()" },
                { name: "KillChart()" },
              ],
            },
          ],
        },
        {
          name: "GameTracker()",
          children: [
            { name: "GameSetup()" },
            { name: "GameHistory()" },
            { name: "TurnBar()" },
            { name: "PlayerPanel()" },
            { name: "ScoreTable()" },
            { name: "GameLog()" },
          ],
        },
        { name: "DiceTester()" },
      ],
    },
    improvements: [
      "Persist Mathhammer and Battle inputs (weapon rows, target, situation) to localStorage or the URL — today they reset to the Boltgun / Intercessors defaults whenever the tab is switched or the page reloads.",
      "Support more weapon keywords in parseKeywords() — Hazardous, Precision, Indirect Fire, Extra Attacks and damage re-rolls are currently ignored without any warning to the user.",
      "Persist the Game Tracker undo stack — undoStack lives only in component state, so a page refresh mid-game drops all undo history even though the game itself is restored from localStorage.",
      "Enforce the 10th edition CP rule that a player can gain at most 1 extra CP per battle round beyond the Command phase gain; adjustCp currently allows any number of increments.",
      "Add a detail view for past games in GameHistory showing the per-round score table and full log, which are already stored on each archived GameState.",
      "Let the Battle tab import a unit's defence stats from the army data (toughness, save, wounds) instead of only weapons — DefenceEditor only offers the hard-coded TARGET_PRESETS or manual entry.",
      "Raise or work around MAX_DUEL_STATES (models × wounds ≤ 60) so fights to the death between larger units, like 20 Ork Boyz or an Imperial Knight, can be calculated.",
    ],
    functions: [
      {
        name: "WarhammerToolkit()",
        description: "Root page. Renders the hero, the tab bar and the active tab panel (Mathhammer, Battle or Game Tracker).",
        detail: "Holds no React state of its own — the active tab is read from the ?tab= search parameter via useSearchParams so it survives reloads and can be linked to. Clicking a tab calls setSearchParams with { replace: true }, clearing the parameter for the default Mathhammer tab. The tab bar uses role=tablist / aria-selected / aria-controls. Imports warhammer-toolkit.css, which defines all the whk-* classes used across the toolkit.",
        file: "src/pages/warhammer-toolkit.tsx",
      },
      {
        name: "Mathhammer()",
        description: "Attacker vs target calculator showing expected kills, expected damage, wipe chance and a per-weapon breakdown.",
        detail: "Keeps the weapon rows, target and situation in state and runs calculate() inside a useMemo whenever any of them change. Rows are converted with rowsToProfiles(), which splits the comma-separated keyword string. A MathhammerInputError is caught and shown as a readable error message; any other error is re-thrown. Defaults to the Intercessors preset (TARGET_PRESETS[3]). Results are rendered by the exported Results() helper (three stat tiles, a KillChart, and a per-weapon table of attacks, hits, wounds, unsaved wounds and damage). Battle reuses Results().",
        file: "src/components/WarhammerToolkit/Mathhammer.tsx",
        state: ["rows: ProfileRow[]", "target: Target", "presetName: string", "situation: Situation"],
      },
      {
        name: "WeaponRowsEditor()",
        description: "Editable list of weapon profiles with a faction → unit → weapon picker fed by the army builder data.",
        detail: "Reads units and characters from useWarhammerData() and builds the cascading pickers with listFactions(), listDatasheets() and listWeapons() from armyData.ts. Choosing a weapon fills in the row's name, models, A, BS/WS, S, AP, D and keywords from the datasheet profile. Default wargear counts for every model on the sheet; optional wargear counts for one model. Every field can still be edited by hand afterwards. Rows can be added (newRow(defaultModels)) or removed, but there is always at least one. Shared by Mathhammer and Battle.",
        file: "src/components/WarhammerToolkit/ProfileEditor.tsx",
        props: ["rows: ProfileRow[]", "onChange: (rows: ProfileRow[]) => void", "defaultModels?: number"],
      },
      {
        name: "DefenceEditor()",
        description: "Defensive stat editor for a target unit: preset picker, T / Sv / Invuln / W / Models / FNP, keywords, cover and −1 Damage.",
        detail: "The preset dropdown lists TARGET_PRESETS. Picking one replaces the whole Target and reports its name back. Editing any stat by hand calls onChange with an empty presetName, so the dropdown switches to Custom. Target keywords (INFANTRY, VEHICLE, MONSTER etc. from TARGET_KEYWORDS) are toggle chips and only matter for Anti-X weapons. The checkboxes set target.cover and target.damageReduction.",
        file: "src/components/WarhammerToolkit/ProfileEditor.tsx",
        props: ["target: Target", "presetName: string", "onChange: (target: Target, presetName: string) => void"],
      },
      {
        name: "SituationEditor()",
        description: "Toggles and dropdowns for the attack situation — half range, stationary, charged, hit/wound modifiers, re-rolls and critical hit threshold.",
        detail: "Half range enables Rapid Fire and Melta, stationary enables Heavy, and charged enables Lance. Hit and wound modifiers are limited to −1/0/+1, matching the cap in rollChances(). Re-rolls can be none, 1s or fails. Critical hits can be set to 6 or 5+. Every change emits a full new Situation object.",
        file: "src/components/WarhammerToolkit/ProfileEditor.tsx",
        props: ["situation: Situation", "onChange: (situation: Situation) => void"],
      },
      {
        name: "KillChart()",
        description: "Hand-built SVG column chart of 'chance to kill at least N models', with hover tooltips and a toggleable table.",
        detail: "Draws one rounded-top column per model count (k = 1..models) on a fixed 640×240 viewBox, with gridlines at 0/50/100%. Each column has a full-height invisible hit rect that is focusable and shows a tooltip with the 'at least' and 'exactly' chances. Axis labels thin out to every 5th or 10th column for big units, and value labels only show when there are 10 or fewer columns. 'Show table' lists the exact and at-least chance for every count. The optional title, countLabel and side props let Battle reuse it for 'models left' charts coloured per side.",
        file: "src/components/WarhammerToolkit/KillChart.tsx",
        props: ["killAtLeast: number[]", "killDistribution: number[]", "title?: string", "countLabel?: string", "side?: 'a' | 'b'"],
        state: ["hovered: number | null", "showTable: boolean"],
      },
      {
        name: "Battle()",
        description: "Two-unit matchup — either one exchange at full strength or a fight to the death over up to 10 battle rounds.",
        detail: "Each side is a SideDraft (name, weapon rows, defence, preset name, situation). The defaults are Intercessors with bolt rifles and Ork Boyz with choppas. Drafts are turned into BattleSide objects with toSide(). A JSON key of all inputs drives a debounced useEffect (200 ms, but no delay on the first run) that calls singleExchange() or fightToTheDeath(). While the key differs from the last computed one, the results panel shows 'calculating…'. A MathhammerInputError (for example a unit over MAX_DUEL_STATES) is shown as text. ExchangeResults shows Results() both ways. DuelResults shows a verdict banner ('X is favoured' or 'coin flip' when the win chances are within 2%), win/ongoing tiles, a DuelChart, and two KillCharts of surviving models.",
        file: "src/components/WarhammerToolkit/Battle.tsx",
        state: ["mode: Mode", "rounds: number", "first: Fighter", "drafts: Record<Fighter, SideDraft>", "computed: { key: string; outcome: Outcome } | null"],
      },
      {
        name: "DuelChart()",
        description: "Stacked 100% bar per battle round showing the cumulative chance that A has won, the fight is ongoing, or B has won.",
        detail: "Plain HTML flex bars rather than SVG, so the bar height stays fixed at any width. Each segment's flexGrow is its probability, and segments under 0.05% are hidden. A percentage label is only shown when the segment is at least 12% wide (MIN_LABEL_SHARE). Rows are focusable and show a tooltip on hover or focus, and each has a full aria-label. Includes a legend and a 'Show table' toggle.",
        file: "src/components/WarhammerToolkit/DuelChart.tsx",
        props: ["rounds: RoundOdds[]", "nameA: string", "nameB: string"],
        state: ["hovered: number | null", "showTable: boolean"],
      },
      {
        name: "GameTracker()",
        description: "Live 40K game tracker — turn and phase bar, per-player VP / CP / painted bonus / unit casualties, score table, log, undo and past games.",
        detail: "Loads the TrackerStorage ({ current, history }) from localStorage with loadTracker() and writes it back with saveTracker() on every change. All game changes go through a local dispatch() that runs gameReducer(), ignores no-op results and pushes the previous GameState onto an in-memory undo stack (capped at UNDO_LIMIT = 100). With no current game it shows GameSetup and GameHistory. Otherwise it shows TurnBar, two PlayerPanels, ScoreTable and GameLog (the last 40 entries, newest first). A finished game can be saved to history. 'Abandon game' resets without saving. End game, abandon and delete all ask for window.confirm.",
        file: "src/components/WarhammerToolkit/GameTracker.tsx",
        state: ["storage: TrackerStorage", "undoStack: GameState[]"],
      },
      {
        name: "GameSetup()",
        description: "New-game form: player names, faction, optional saved army list from the Army Builder, mission and who goes first.",
        detail: "Pulls army lists the Army Builder saved under the 'army-builder-saves' localStorage key, using loadArmyLists() from armyData.ts. That function turns each saved army into a flat list of { name, points } entries for its units, attached characters, attached units and standalone characters. Choosing a list also sets the player's faction. On Start, each PlayerDraft becomes a NewPlayer (faction run through factionLabel()) and is passed to onStart, which calls createGame().",
        file: "src/components/WarhammerToolkit/GameTracker.tsx",
        props: ["onStart: (players: [NewPlayer, NewPlayer], firstPlayer: 0 | 1, mission: string) => void"],
        state: ["drafts: [PlayerDraft, PlayerDraft]", "firstPlayer: 0 | 1", "mission: string"],
      },
      {
        name: "DiceTester()",
        description: "Dice Tester tab: roll a real d4–d20, tap each result, and see whether the die looks fair.",
        detail: "Holds the chosen die and a separate count list per die size, so switching dice keeps each one's rolls, and saves both under 'whk-dice-tester-v1' in localStorage (a broken or blocked store just falls back to memory). Each tap adds one to a face and pushes it onto an undo history, which is not saved and is cleared when the die changes. 'Type in totals instead' shows a number input per face, and 'Reset' clears the current die. The results panel runs analyzeRolls() on every render and shows a verdict box, tiles for rolls, average (against the fair average) and chi-square, a bar per face with a marker for what a fair die would give and a ▲/▼ flag for faces rolled too often or too rarely, and a 'Rolling X or higher' table comparing this die with a fair one, in percentage points. This tab replaced the old Dice Balance Tester page: /dice-balance-tester now redirects to /warhammer-toolkit?tab=dice.",
        file: "src/components/WarhammerToolkit/DiceTester.tsx",
        state: ["stored: { die: DieSize; counts: Partial<Record<DieSize, number[]>> }", "history: number[]", "typing: boolean"],
      },
      {
        name: "calculate()",
        description: "Exact Mathhammer result for a set of attack profiles against one target — expected values per weapon, kill distribution and wipe chance.",
        detail: "Validates the target (T ≥ 1, Sv 2–7, W and models 1–100), then builds full probability distributions with no random simulation. The steps are attacks (including Blast and Rapid Fire), hit roll (Torrent, Heavy, crits, Sustained / Lethal Hits, re-rolls), wound roll (S vs T table, Lance, Anti-X, Twin-linked), save (AP, cover, invuln, Devastating Wounds), damage (Melta, −1 Damage, Feel No Pain), and finally allocation model by model, where excess damage on a model is lost. Returns a MathhammerResult with per-profile ProfileResult rows, expectedDamage, expectedKills, killDistribution, killAtLeast and wipeChance. Bad stat strings throw MathhammerInputError with a readable message.",
        file: "src/utils/mathhammer.ts",
      },
      {
        name: "resolveAttacks()",
        description: "Resolves all profiles against a target that may already be damaged and returns the distribution of damage states afterwards.",
        detail: "A damage state is models destroyed × wounds plus the damage on the model currently being hit. The index models × wounds (wipedState()) means the unit is wiped out. Starts from startState (default 0), recomputes Blast from the models still alive, and applies each profile's unsaved-wound distribution one wound at a time through applyDamage(). Stops early once the remaining probability falls below 1e-12. Used by calculate() and as the per-strike step in fightToTheDeath().",
        file: "src/utils/mathhammer.ts",
      },
      {
        name: "fightToTheDeath()",
        description: "Exact multi-round duel between two BattleSides, returning cumulative win/ongoing odds per round and surviving-model distributions.",
        detail: "Tracks a joint distribution over (state of A, state of B), so damage on a wounded model carries over between rounds. Each round both sides attack in order (options.first goes first), clamped to 1–20 rounds. A wiped unit stops attacking. Casualties shrink the attacker's weapons via scaleProfiles(), which removes models with the most common weapons first so special weapons die last. Strike results are cached by attacker, alive count and defender state. Throws MathhammerInputError when either side's models × wounds exceeds MAX_DUEL_STATES (60). singleExchange() in the same file is the simpler 'both attack once at full strength' variant.",
        file: "src/utils/battle.ts",
      },
      {
        name: "gameReducer()",
        description: "Pure reducer for the game tracker — advances phases and turns, adjusts CP, scores VP, toggles the painted bonus and unit casualties, and ends the game.",
        detail: "Handles the GameAction union: nextPhase, adjustCp, score, togglePainted, toggleUnit and endGame. nextPhase steps through PHASES (command → movement → shooting → charge → fight), hands over to the second player, then moves to the next round. Both players gain 1 CP at every Command phase, and the game ends automatically after round 5 (ROUNDS). CP and per-round scores never go below 0. getScore() caps primary at 50 and secondary at 40, and adds 10 for a painted army. Every change appends a LogEntry. Actions on a finished game, and changes that don't change anything, return the same object so the UI can skip undo entries. createGame() builds the initial GameState.",
        file: "src/utils/gameTracker.ts",
      },
      {
        name: "analyzeRolls()",
        description: "Says how far a die's face counts are from what a fair die would give: chi-square, p-value, a verdict and per-face ranges.",
        detail: "Pure function, tested in diceTest.test.ts. chiSquare() compares each count with total / sides, and chiSquarePValue() turns it into the chance that a fair die would look at least this uneven, using the regularised upper incomplete gamma function (a series or continued fraction, with a Lanczos logGamma). The verdict is 'empty' with no rolls, 'need-more' below 5 rolls per face, 'biased' when p < 0.01, 'suspicious' when p < 0.05 and 'fair' otherwise. Each face gets a 95% Wilson score interval for its true share (wilsonInterval(), which behaves well with few rolls), and is flagged high or low once there are enough rolls and 1 / sides falls outside that range. It also returns the average roll against (sides + 1) / 2 and the share of rolls at 2+, 3+ and so on up to the top face, the way Warhammer rolls are read. DIE_SIZES lists the supported dice (4, 6, 8, 10, 12, 20).",
        file: "src/utils/diceTest.ts",
      },
      {
        name: "Army data helpers (listFactions() / listDatasheets() / listWeapons() / loadArmyLists())",
        description: "Reads the Army Builder's units, characters and saved armies into the shapes the toolkit's pickers need.",
        detail: "listFactions() collects the distinct faction ids from units and characters, and factionLabel() turns 'space-marines' into 'Space Marines'. listDatasheets() gives one Datasheet per unit and character in a faction, with its first model-count option as the default model count and every wargear option marked as default or optional, dropping sheets that have no weapon profiles. listWeapons() flattens a sheet into one choice per weapon profile, labelled 'Name – profile (range)', with default wargear counting for every model and optional wargear for one. loadArmyLists() reads 'army-builder-saves' from localStorage, skips entries that don't look like a saved army, and lists each army's units (with model count and points for that count), attached characters, attached units and standalone characters as { name, points }. Used by WeaponRowsEditor() and GameSetup().",
        file: "src/components/WarhammerToolkit/armyData.ts",
      },
      {
        name: "ProfileRow / newRow() / rowsToProfiles()",
        description: "The weapon row type edited in Mathhammer and Battle, a factory for a blank row, and the conversion to AttackProfile.",
        detail: "A ProfileRow is an AttackProfile with a React key, keywords kept as one comma-separated string so they can be typed freely, and the faction, sheet and weapon picked in WeaponRowsEditor(). newRow(models = 10) returns a Boltgun row (A2, BS 3+, S4, AP0, D1) with a key from a module-level counter. rowsToProfiles() splits the keyword string on commas, trims each keyword and drops empty ones before the rows go to calculate() or the battle functions.",
        file: "src/components/WarhammerToolkit/profileRows.ts",
      },
      {
        name: "percent() / decimal()",
        description: "Number formatting shared by Mathhammer, Battle and DuelChart.",
        detail: "percent() writes a 0–1 chance as a whole percentage, with one decimal below 1% and '<0.1%' for anything smaller than that but above zero, so a tiny chance never shows as 0%. decimal() gives two decimals, or none from 100 upwards.",
        file: "src/components/WarhammerToolkit/format.ts",
      },
    ],
  },
  {
    id: "roleplaying",
    label: "Roleplaying Sheets",
    tag: "tool",
    route: "/roleplaying-sheets",
    description: "Character sheet manager for tabletop RPGs — pick from nine templates (D&D 5e, Deathwatch, Wrath & Glory, Dragonbane, Call of Cthulhu, Shoot Them and more), edit sheets with auto-calculated stats, and save to localStorage with JSON backup/import and A4 PDF export.",
    tree: {
      name: "RoleplayingSheets()",
      children: [
        { name: "Template menu (saved sheets + new character)" },
        { name: "Generic sheet (D&D 5e / Deathwatch / Cyberpunk RED / Shoot Them / Blank custom)" },
        { name: "DeathwatchRealSheet()" },
        {
          name: "WrathGlorySheet()",
          children: [
            { name: "TextField()" },
            { name: "SelectField()" },
            { name: "Counter()" },
            { name: "Derived()" },
            { name: "RowTable()" },
            { name: "TextBlock()" },
          ],
        },
        {
          name: "DragonbaneSheet()",
          children: [
            { name: "TextField()" },
            { name: "SelectField()" },
            { name: "Toggle()" },
            { name: "Counter()" },
            { name: "Derived()" },
            { name: "TickTrack()" },
            { name: "RowTable()" },
            { name: "TextBlock()" },
          ],
        },
        {
          name: "CallOfCthulhuSheet()",
          children: [
            { name: "TextField()" },
            { name: "Thresholds()" },
            { name: "Counter()" },
            { name: "Toggle()" },
            { name: "Derived()" },
            { name: "RowTable()" },
            { name: "TextBlock()" },
          ],
        },
      ],
    },
    improvements: [
      "Move the inline D&D, Deathwatch and Shoot Them editors out of roleplaying-sheets.tsx (≈950 lines) into their own sheet components, the same way Wrath & Glory, Dragonbane and Call of Cthulhu are built.",
      "Rebuild DeathwatchRealSheet on the shared RpgKit components — it still has its own textField/counter/textBlock helpers and a hand-written weapon table instead of RowTable.",
      "Ask for confirmation (or offer undo) before deleting a sheet — deleteSheet removes it right away and the localStorage write follows straight after.",
      "Export the PDF as real text instead of JPEG snapshots from html2canvas, so the PDF can be searched, text can be copied and files are smaller. Also add tests for exportSheetPdf, which has none.",
      "Add dice rolling from the sheet — click a skill to roll d20 + modifier, a Wrath & Glory dice pool, or a d100 against the Call of Cthulhu half/fifth targets.",
      "Use BACKUP_VERSION when importing (parseImport ignores it today) so future format changes can be migrated, and catch localStorage quota errors in the save effect.",
      "Normalise each Shoot Them weapon and each full-sheet weapon row field by field, not just the array, so hand-edited JSON with missing columns can't show undefined inputs.",
    ],
    functions: [
      {
        name: "RoleplayingSheets()",
        description: "Root page. Switches between the template menu and the sheet editor, and owns all sheets, saving, import and export.",
        detail: "Loads sheets with loadStoredSheets() and writes the whole array back to localStorage (STORAGE_KEY \"rpg-character-sheets\") in a useEffect on every change. With templateScreen on, it shows the saved-sheet list (Open/Delete, Export all, Import JSON) and a grid of TEMPLATE_LIBRARY cards that call createNewSheet(). In editor mode, a sidebar lists the sheets matching sheetMode (\"dnd\" or \"custom\") and the main panel shows the selected sheet. The four FULL_SHEET_TEMPLATES (deathwatch-real, wrath-glory, dragonbane, call-of-cthulhu) get their own component, fed normalised data. Their onChange also copies a summary into className/level for the sidebar. All other templates use inline editors: D&D ability scores, proficiency-dot skills and attacks; Deathwatch characteristics, skills and armour picker; the Shoot Them sheet; and the custom-field builder. Every edit goes through editSelected(). Export JSON downloads createBackup([selectedSheet]), Export all downloads every sheet as rpg-sheets-backup-<date>.json, and Import runs parseImport() + mergeImported() and shows a status message. Export PDF passes sheetPanelRef to exportSheetPdf(). beforeprint/afterprint listeners turn print mode on for the browser's own print.",
        file: "src/pages/roleplaying-sheets.tsx",
        state: ["sheets: CharacterSheet[]", "sheetMode: SheetType", "templateScreen: boolean", "selectedId: string", "importMessage: string", "exportingPdf: boolean"],
      },
      {
        name: "DeathwatchRealSheet()",
        description: "Full FFG Deathwatch Battle-Brother sheet with characteristics, unnatural multipliers, hit-location armour, skills and weapons.",
        detail: "Every edit goes through a local set(patch) that calls onChange({ ...data, ...patch }). Each characteristic shows its bonus via bonusOf() (tens digit × unnatural multiplier, chosen from a Natural / ×2 / ×3 dropdown). Movement (Half/Full/Charge/Run = AgB ×1/×2/×3/×6) and XP to spend are worked out from the data. Armour has a points box for each LOCATIONS hit location, with the total including the Toughness bonus. Clicking a skill dot cycles untrained → trained → +10 → +20, and skillTarget() shows \"—\" for untrained advanced skills. Also has a free-form weapon table and textareas for talents, traits, chapter/speciality abilities, solo/squad modes, psychic powers and gear. Uses its own small helpers instead of RpgKit.",
        file: "src/components/DeathwatchReal/DeathwatchRealSheet.tsx",
        props: ["name: string", "data: DwRealData", "onNameChange: (name: string) => void", "onChange: (data: DwRealData) => void"],
      },
      {
        name: "WrathGlorySheet()",
        description: "Wrath & Glory (Revised) sheet with dice-pool skills and auto-derived traits.",
        detail: "Seven attributes (max ATTRIBUTE_MAX 12) and skill ratings 0–SKILL_MAX (8). Next to each skill, skillPool() shows the dice pool (attribute + rating). derivedTraits() works out Defence, Resilience (Toughness + 1 + armour rating), Resolve, Conviction, Determination, Passive Awareness, Influence and Wealth, plus max Wounds (Tier × 2 + Toughness) and max Shock (Willpower + Tier), which appear as the \"of N\" on the Counters. Tracks Wrath, Glory, Faith, Corruption and XP, and uses RowTable for weapons (Dmg/ED/AP/Range/Salvo/Traits).",
        file: "src/components/WrathGlory/WrathGlorySheet.tsx",
        props: ["name: string", "data: WgData", "onNameChange: (name: string) => void", "onChange: (data: WgData) => void"],
      },
      {
        name: "DragonbaneSheet()",
        description: "Drakar och Demoner / Dragonbane sheet with attribute conditions, trained skills, death rolls and a carry limit.",
        detail: "Each of the six attributes shows its baseChance() and has a condition Toggle next to it. Skills are grouped by SKILL_GROUPS (general / weapon / secondary). The trained dot doubles the base chance, a typed level overrides it, and a checkbox holds the advancement mark. Untrained secondary skills show 0 (skillLevel()). derivedStats() supplies max HP/WP, movement (kin base adjusted by AGL), STR/AGL damage bonus and carry limit, and the carry limit is shown in the inventory heading. Death rolls use two 3-box TickTracks. Also has armour/helmet, money and a weapons & shields RowTable.",
        file: "src/components/Dragonbane/DragonbaneSheet.tsx",
        props: ["name: string", "data: DbData", "onNameChange: (name: string) => void", "onChange: (data: DbData) => void"],
      },
      {
        name: "CallOfCthulhuSheet()",
        description: "Call of Cthulhu 7th edition investigator sheet with half/fifth targets, sanity and a full skill list.",
        detail: "Characteristics and Luck each show their hard (½) and extreme (⅕) values through the local Thresholds() helper. Skills show their base chance (fixed, DEX/2 or EDU). setSkill() deletes the override when the value is cleared or set back to the base, so only changed skills are saved. Each skill has an improvement-check box. derivedStats() works out max HP, MP and sanity (99 − Cthulhu Mythos), Move (with the age penalty) and damage bonus/Build. Status toggles cover temporary/indefinite insanity, major wound, unconscious and dying. RowTables hold custom skills and weapons, and a run of TextBlocks covers the backstory sections.",
        file: "src/components/CallOfCthulhu/CallOfCthulhuSheet.tsx",
        props: ["name: string", "data: CocData", "onNameChange: (name: string) => void", "onChange: (data: CocData) => void"],
      },
      {
        name: "RowTable()",
        description: "Generic editable table for weapons or any other list of id'd string rows.",
        detail: "Builds a CSS grid from the column widths (plus an auto column for the Remove button). Renders a header row and one input per column per row. Editing a cell, adding (with blankRow()) or removing a row all call onChange with a new array. Wrath & Glory, Dragonbane and Call of Cthulhu use it for weapons and custom skills. The same RpgKit file also exports TextField, SelectField (keeps an unknown current value as an option), Counter (number box with \"of max\"), Derived (read-only value with a formula tooltip), TextBlock, Toggle and TickTrack.",
        file: "src/components/RpgKit/RpgKit.tsx",
        props: ["label: string", "columns: { key: Exclude<keyof T, \"id\"> & string; label: string; width: string }[]", "rows: T[]", "onChange: (rows: T[]) => void", "blankRow: () => T"],
      },
      {
        name: "TickTrack()",
        description: "A row of tick boxes where value is how many are ticked (used for Dragonbane death rolls).",
        detail: "Renders count toggle buttons. Clicking a ticked box un-ticks it and everything after it; clicking an empty box ticks it and everything before it. Uses aria-pressed for accessibility.",
        file: "src/components/RpgKit/RpgKit.tsx",
        props: ["label: string", "count: number", "value: number", "onChange: (value: number) => void"],
      },
      {
        name: "createBlankSheet()",
        description: "Builds a new CharacterSheet from a template's defaults.",
        detail: "Looks up TEMPLATE_DEFAULTS[templateId] (defaults to \"dnd-5e\"). Copies the traits/inventory arrays so sheets never share them, calls the attacks() and customFields() factories for fresh ids, and sets sheetType from TEMPLATE_LIBRARY. It then applies the template's extras(): createDefaultDwReal / WrathGlory / Dragonbane / Coc for the full sheets (also setting className/level), createDefaultShootThem() for Shoot Them, and characteristics, armour and health for Deathwatch.",
        file: "src/utils/rpgSheets.ts",
      },
      {
        name: "normalizeSheet()",
        description: "Fills in anything missing from a stored or imported sheet, so old saves and hand-edited JSON still render.",
        detail: "Picks the templateId, falling back to \"dnd-5e\" or \"custom\" from sheetType for sheets saved before templates existed. Merges over createBlankSheet(templateId), keeping the id. Checks stats, skills, traits, inventory, attacks and customFields (unknown field types become \"text\"). Then rebuilds the system data: Deathwatch characteristics, Shoot Them nested records, and normalizeDwReal / normalizeWrathGlory / normalizeDragonbane / normalizeCoc. Used by loadStoredSheets(), which falls back to one blank D&D sheet if storage is empty or broken, and by parseImport().",
        file: "src/utils/rpgSheets.ts",
      },
      {
        name: "parseImport()",
        description: "Reads any JSON the page has ever exported and returns normalised sheets.",
        detail: "Accepts a full backup ({ format: \"oh-hub/rpg-sheets\", version, exportedAt, sheets }, as made by createBackup()), a bare array of sheets, or a single legacy sheet. Keeps only objects that have a templateId or sheetType, runs normalizeSheet() on them, and throws if none are left. mergeImported() then replaces saved sheets that have the same id and puts new ones first.",
        file: "src/utils/rpgSheets.ts",
      },
      {
        name: "exportSheetPdf()",
        description: "Renders the sheet panel with paper styling and downloads it as a paginated A4 PDF.",
        detail: "Lazy-loads html2canvas-pro and jsPDF, then calls enterPrintMode(). That adds the rpg-print-mode class and grows textareas to fit their text, and it returns a function that undoes both. Before capture, it gathers page-break points from the edges of boxes like .rpg-core-box, .rpg-skill-row and .rpg-row-table. It captures at 2× scale, and in the cloned page it swaps score-box inputs and selects for plain text so values stay centred. The canvas is cut into A4 pages (10 mm margins), each cut made at the last break point between 30% and 100% of the page height, and every page is added as a JPEG.",
        file: "src/utils/exportSheetPdf.ts",
      },
      {
        name: "derivedStats() / derivedTraits()",
        description: "Per-system rules maths behind the read-only values on the full sheets.",
        detail: "wrathGloryData.derivedTraits() and skillPool(); dragonbaneData.derivedStats(), baseChance(), skillLevel(), damageBonus() and movement(); cocData.derivedStats(), thresholds(), damageBonusAndBuild(), moveRate() and skillValue(); dwRealData.bonusOf() and skillTarget(). Each data file also exports createDefault*() and normalize*() for its system. Covered by src/utils/rpgSystems.test.ts, which checks the rules tables and a JSON round trip for the new templates.",
        file: "src/components/WrathGlory/wrathGloryData.ts, src/components/Dragonbane/dragonbaneData.ts, src/components/CallOfCthulhu/cocData.ts, src/components/DeathwatchReal/dwRealData.ts",
      },
      {
        name: "makeId() / toInt()",
        description: "Small shared helpers: a short unique id for new list items, and a forgiving whole-number parser for sheet inputs.",
        detail: "makeId() joins Date.now() with six random hex characters, which is unique enough for rows created in one browser and short enough to read in saved JSON. toInt() parses a typed value into a whole number, returning the fallback (0 unless given) for blanks and junk, and truncating decimals. Used by the character sheets, rpgSheets.ts, the DM Screen and the Warhammer Toolkit's DiceTester().",
        file: "src/utils/makeId.ts",
      },
    ],
  },
  {
    id: "dmscreen",
    label: "DM Screen",
    tag: "tool",
    route: "/campaigns",
    description: "A game master's screen for any tabletop system, one per campaign — an initiative and HP tracker, sheets for the party, NPCs, monsters, locations, items and quests, notes and session recaps, a campaign wiki that links them all, an in-game calendar with weather and time skips, story boards of connected cards, and a map maker with fog of war and a live players' window.",
    tree: {
      name: "DmScreenPage()",
      children: [
        {
          name: "DmScreen()",
          children: [
            {
              name: "EncounterTracker()",
              children: [
                {
                  name: "CombatantRow()",
                  children: [
                    { name: "AttackList()" },
                    { name: "TrackerList()" },
                    { name: "DeathSaveTracker()" },
                    { name: "ConfirmButton()" },
                  ],
                },
              ],
            },
            {
              name: "PlayerManager()",
              children: [
                {
                  name: "PlayerSheet()",
                  children: [
                    { name: "TrackerList()" },
                    { name: "DeathSaveTracker()" },
                    { name: "ImageField()" },
                    { name: "RecordDialog()" },
                  ],
                },
              ],
            },
            {
              name: "NpcManager()",
              children: [
                {
                  name: "NpcSheet()",
                  children: [{ name: "AttackList()" }, { name: "ImageField()" }],
                },
              ],
            },
            {
              name: "QuestManager()",
              children: [{ name: "QuestSheet()" }],
            },
            {
              name: "MonsterManager()",
              children: [
                {
                  name: "MonsterSheet()",
                  children: [{ name: "AttackList()" }, { name: "ImageField()" }],
                },
              ],
            },
            {
              name: "LocationManager()",
              children: [{ name: "LocationSheet()", children: [{ name: "TravelPanel()" }] }],
            },
            {
              name: "ItemManager()",
              children: [
                {
                  name: "ItemSheet()",
                  children: [{ name: "HolderField()" }, { name: "ImageField()" }],
                },
              ],
            },
            {
              name: "NoteManager()",
              children: [{ name: "NoteSheet()" }],
            },
            {
              name: "RecapManager()",
              children: [
                {
                  name: "RecapSheet()",
                  children: [{ name: "RecapReader()" }, { name: "RecapDialog()" }],
                },
              ],
            },
            {
              name: "LoreWiki()",
              children: [
                { name: "LoreHelp()" },
                { name: "PageListItem()" },
                {
                  name: "LorePageView()",
                  children: [{ name: "LinkedText()" }, { name: "LinkList()" }, { name: "CreatePrompt()" }],
                },
                { name: "LoreHome()", children: [{ name: "CreatePrompt()" }] },
              ],
            },
            {
              name: "CalendarView()",
              children: [{ name: "CalendarSettings()" }, { name: "TravelPanel()" }],
            },
            {
              name: "StoryBoard()",
              children: [
                { name: "NodeCard()", children: [{ name: "CardTag()" }, { name: "CardButton()" }] },
                {
                  name: "NodeInspector()",
                  children: [
                    { name: "HolderField()" },
                    { name: "ImageField()" },
                    { name: "TravelField()" },
                    { name: "TimeSkipField()" },
                  ],
                },
                { name: "LinkInspector()" },
                { name: "RecapDialog()" },
              ],
            },
            {
              name: "MapMaker()",
              children: [
                { name: "MapContent()", children: [{ name: "ItemShape()", children: [{ name: "AssetArt()" }] }, { name: "StrokeShape()" }] },
                { name: "FogLayer()" },
                { name: "AssetIcon()" },
                { name: "ItemInspector()" },
                { name: "StrokeInspector()" },
                { name: "RoomInspector()" },
              ],
            },
            { name: "SettingsView()" },
          ],
        },
        {
          name: "PlayerMapView()",
          children: [{ name: "MapContent()" }, { name: "FogLayer()" }],
        },
      ],
    },
    improvements: [
      "Warn when localStorage is full — saving still fails silently (the page keeps working in memory), and imported images (even downscaled) can fill the ~5 MB quota.",
      "Add dice rolling to attacks in the tracker: click an attack to roll its to-hit and damage, and apply the damage to the target.",
      "Let a player sheet in the Players tab link to a character in Roleplaying Sheets so HP, AC and trackers stay in sync between the two pages.",
      "Add undo to the story board and tracker (the map maker already has a 100-step history).",
      "Search everything from one box — the Lore search already covers every sheet, note and recap, but not encounters or story board cards.",
      "Let several DMs share a campaign by syncing the data to a backend instead of only localStorage and JSON export.",
      "Show the campaign's world (from the World Builder) in the Lore tab, so world pages and campaign pages link to each other.",
      "Suggest [[links]] while typing in a text field, from the names in buildLoreIndex(), instead of having to spell the page name exactly.",
      "Export or print a session recap as a players' handout, with [[links]] turned into plain names.",
    ],
    functions: [
      {
        name: "DmScreen()",
        description: "Root page for one campaign. Owns that campaign's DM screen data, saves it to localStorage, and switches between the Encounter Tracker, Players, NPCs, Quests, Monsters, Locations, Items, Notes, Session Recaps, Lore, Calendar, Story Board, Map and Settings tabs.",
        detail: "Loads a DmScreenData object with parseData() (falling back to createDefaultData()) and writes it back to localStorage under the campaign's own key (campaignDataKey(), \"dm-screen-v1:<id>\") in a useEffect on every change, and bumps the campaign's updatedAt so the Campaigns page lists it first; a full or blocked storage is caught and the page keeps working in memory. DmScreenPage() reads the campaign from ?campaign= and sends an unknown or missing one to /campaigns. The top bar goes back to Campaigns and opens the campaign's world in the World Builder. The active tab is in the ?tab= search parameter (next to ?campaign=), and the Lore tab also keeps the open page in ?page= so Back walks through followed links. Export/Import JSON back up everything in one file. Jump helpers connect the tabs: runEncounter() opens an encounter in the tracker, openNpc() / openPlayer() / openItem() / openNote() / openQuest() / openMonster() / openLocation() / openRecap() open a sheet, openCalendar() shows a day, openForEditing() maps a Lore page kind to its own tab, openLore() opens a Lore page, and showCard() switches the story board to a board and sets focusNodeId so that card is selected and centred. When the calendar moves onto or past an event, a 'Time passed' banner lists them (passedEvents()) until dismissed. DmScreenPage() renders PlayerMapView instead when the URL has ?view=player, and MapMaker gets that campaign's player view URL. The campaign's world is loaded with readWorld() (and re-read on focus or a storage event); when calendar.daysPassed changes, by any means of moving time, worldAfterDays() moves its timed faction clocks and a 'The world moved on' banner lists clocks that moved and holidays passed. CalendarView gets the world to show its holidays and clock dates.",
        file: "src/pages/dm-screen.tsx",
        props: ["campaign: Campaign", "storageKey: string"],
        state: ["data: DmScreenData", "importError: string", "focusNodeId: string | null", "focusDate: CalendarDate | null"],
      },
      {
        name: "CampaignsPage()",
        description: "The way into the DM screen: lists every campaign, most recently played first, and creates, renames, imports and deletes them.",
        detail: "Every change goes through changeCampaigns(), which reads the saved list before changing it, so a DM screen open in another tab never has its changes overwritten; the page also re-reads on the 'storage' and 'focus' events. 'Import campaign from JSON' turns a DM Screen export into a new campaign named after the file. Delete (a ConfirmButton) runs deleteCampaign(), which also removes the campaign's DM screen data. Each card shows the campaign's world from the World Builder and links to it.",
        file: "src/pages/campaigns.tsx",
        state: ["list: CampaignList", "worlds: WorldList", "name: string", "description: string", "error: string"],
      },
      {
        name: "dmCampaigns.ts",
        description: "Pure helpers for the campaign list: create, load, save, update, delete, sort and link to worlds.",
        detail: "The list lives under CAMPAIGNS_KEY \"dm-campaigns-v1\"; each campaign's DmScreenData under campaignDataKey(id). loadCampaigns() migrates a DM screen saved before campaigns existed (\"dm-screen-v1\") into a campaign called 'My campaign', copying it before removing the old key. normalizeCampaigns() drops junk and duplicate ids. setCampaignWorld(), unlinkWorld() and campaignsInWorld() handle Campaign.worldId. Takes a small CampaignStore interface instead of Storage so dmCampaigns.test.ts can pass a plain object.",
        file: "src/utils/dmCampaigns.ts",
      },
      {
        name: "EncounterTracker()",
        description: "Initiative tracker: a list of encounters, the turn and round bar, initiative rolls, add-the-party buttons, an add-combatants form, the monster library and one row per combatant.",
        detail: "Combatants are sorted with sortCombatants() (initiative, then modifier, then name). nextTurn() and previousTurn() move the turn and roll over into new rounds. 'Roll initiative' rolls d20 + modifier for everyone or only non-PCs. '+ Add party' adds every player not yet in the fight (addPartyToEncounter()) and '+ Player…' adds one. The add form can add up to 20 copies at once, numbering duplicate names with duplicateName(), and 'From the monster library' adds copies of a saved monster with combatantsFromMonster(). Once every PC or every monster is at 0 HP, encounterOutcome() shows a 'Combat over' banner with 'Record the win / loss & remove the party', which runs recordResult(): the win or loss goes on each player's sheet, the players leave the encounter and the encounter remembers the result until 'Reopen encounter'. Deleting an encounter unlinks it from cards on every board.",
        file: "src/components/DmScreen/EncounterTracker.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "onOpenNpc: (npcId: string) => void", "onOpenPlayer: (playerId: string) => void", "onOpenMonster: (monsterId: string) => void"],
        state: ["form: typeof EMPTY_FORM"],
      },
      {
        name: "CombatantRow()",
        description: "One combatant: initiative, name, type, AC, size/type and alignment, HP with damage/heal, death saves, conditions, trackers, attacks, loot and notes.",
        detail: "Damage eats temporary HP first (applyDamage()) and healing stops at max HP (applyHeal()); healing back above 0 clears death saves (clearDeathSavesIfUp()). A combatant at 0 HP is marked Down, and a PC at 0 HP shows a DeathSaveTracker. Conditions come from STANDARD_CONDITIONS or a custom text box. Trackers, attacks, loot and notes stay hidden behind '+ Trackers', '+ Attacks', '+ Loot' and '+ Notes' links until they have content, so rows stay compact. A combatant added from an NPC sends attack and loot edits through onShare (shareWithNpc()) and lists the items that NPC carries; one added from a player shares HP, AC, trackers and death saves with the player sheet through shareWithPlayer(). 'Save to library' turns a typed-in combatant into a library monster (monsterFromCombatant()) and then shows '✓ In library →'.",
        file: "src/components/DmScreen/EncounterTracker.tsx",
        props: ["combatant: Combatant", "isTurn: boolean", "update: (change: (current: Combatant) => Combatant) => void", "onDuplicate: () => void", "onRemove: () => void", "npc?: Npc", "carrying: Item[]", "onShare: (fields: SharedNpcFields) => void", "onOpenNpc: (npcId: string) => void", "player?: Player", "onOpenPlayer: (playerId: string) => void", "onSaveToLibrary: () => string", "onOpenMonster: (monsterId: string) => void"],
        state: ["amount: string", "custom: string", "notesOpen: boolean", "attacksOpen: boolean", "lootOpen: boolean"],
      },
      {
        name: "AttackList()",
        description: "Editable weapon and spell list with a Weapon / Magic toggle per row, shared by NPC sheets, monster sheets and combatants.",
        detail: "Each Attack has a kind, name, to hit (or DC), damage and range, all free text so it works for any system. Switching to Magic relabels the fields (Spell, Attack / DC, Damage / effect) and changes the placeholders. '+ Weapon' and '+ Magic' add rows with createAttack(), and × removes one.",
        file: "src/components/DmScreen/AttackList.tsx",
        props: ["attacks: Attack[]", "onChange: (attacks: Attack[]) => void"],
      },
      {
        name: "TrackerList()",
        description: "Named counters with − and +, an optional max, what rest refills them and a short note — spell slots, inspiration, hit dice, ammo.",
        detail: "Each Tracker is changed through stepTracker(), which keeps the value between 0 and its max (no max means it only stops at 0). 'Refills on' (TRACKER_RESETS: never, short rest, long rest) is only enabled once the tracker has a max, and restParty() uses it. Quick-pick buttons add Inspiration, Spell slots, Hit dice and Ammo with sensible maxes, and hide once the list already has one of that name. Used on player sheets and on combatant rows.",
        file: "src/components/DmScreen/TrackerList.tsx",
        props: ["trackers: Tracker[]", "onChange: (trackers: Tracker[]) => void"],
      },
      {
        name: "DeathSaveTracker()",
        description: "Three success and three failure boxes for someone at 0 HP, with a 'Roll d20' button and a Dying / Stable / Dead label.",
        detail: "Clicking a box sets the count to that box, and clicking the last filled box empties it so a misclick is easy to undo. 'Roll d20' uses rollD20() and rollDeathSave(): 10 or more is a success, a 1 counts as two failures, and a 20 brings them back with 1 HP. deathSaveState() decides the label; once stable or dead the roll button becomes 'Clear'. The last roll is shown with what it meant.",
        file: "src/components/DmScreen/DeathSaveTracker.tsx",
        props: ["target: { hp: number; deathSaves: DeathSaves }", "onChange: (fields: { hp: number; deathSaves: DeathSaves }) => void"],
        state: ["lastRoll: number | null"],
      },
      {
        name: "ConfirmButton()",
        description: "A delete button that needs a second click instead of a browser confirm().",
        detail: "The first click arms it and swaps the label to confirmLabel (\"Click again to delete\" by default); a second click runs onConfirm. It disarms itself after 3 seconds or when it loses focus. Used for every delete in the DM screen, the party rest buttons and removing calendar events and win/loss results.",
        file: "src/components/DmScreen/ConfirmButton.tsx",
        props: ["label: string", "confirmLabel?: string", "className?: string", "onConfirm: () => void"],
        state: ["armed: boolean"],
      },
      {
        name: "PlayerManager()",
        description: "The Players tab: a searchable list of the party, party short and long rests, and the selected player's sheet.",
        detail: "playerMatches() filters the list, which shows class, player name, HP and the win–loss record. The party rest buttons run restParty(): every player and every combatant linked to one gets what the rest gives back (restFields()) and the calendar moves on by the rest length from Settings. PlayerSheet() edits player name, ancestry and class, level, AC, HP, max and temp HP, initiative modifier, passive perception, speed, trackers, notes and an image. HP, AC, trackers and death saves go through shareWithPlayer() so they also change on the player in every encounter, and a 'shared with … in Ambush, Finale' line says where. A DeathSaveTracker shows at 0 HP. '+ Add to encounter' adds them with combatantFromPlayer(), and the 'W/L 3–1' button opens RecordDialog() with wins, losses, win rate and average rounds from playerRecord(), and a list of fights that link back to the encounter.",
        file: "src/components/DmScreen/PlayerManager.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "onOpenEncounter: (encounterId: string) => void"],
        state: ["query: string", "rested: string"],
      },
      {
        name: "NpcManager()",
        description: "The NPCs tab: a searchable list of named NPCs and the selected NPC's sheet.",
        detail: "npcMatches() filters the list so every typed word has to appear somewhere on the sheet. NpcSheet() edits race, alignment, AC, HP, attacks, loot, location (suggesting Location card titles from locationNames()), notes and an image. Its side column lists the story board cards linked to the NPC (npcCards()), the quests they take part in and in which stages (npcQuests()), the items they carry (itemsHeldBy(), with '→ Party' and 'Give an item…'), and buttons that put the NPC on the current board or add them to the active encounter through combatantFromNpc(). With a world, a Roll button next to the name makes one from the naming rules of the peoples where the NPC can be found (regionOfPlace() matches their location to a Location's region, namingCultures() falls back to every people in the world), and the side column lists factions in the world this NPC leads (Faction.leaderCampaignId / leaderNpcId). ?npc= in the URL opens that NPC, which is how a faction leader links here.",
        file: "src/components/DmScreen/NpcManager.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "onShowCard: (boardId: string, nodeId: string) => void", "onOpenItem: (itemId: string) => void", "onOpenQuest: (questId: string) => void", "world?: World", "campaignId?: string", "onOpenWorld?: (link) => void"],
        state: ["query: string"],
      },
      {
        name: "QuestManager()",
        description: "The Quests tab: quests with four fixed stages (beginning, midway, end, reward), the NPCs in each stage and lines of dialogue that come up once something has happened.",
        detail: "The list shows each quest's current stage from currentQuestStage() (the first stage not yet done, or '✓ Finished') and is searched with questMatches(). QuestSheet() opens on the stage the party is on and edits the title, summary and, per stage, what happens, a done tick, the NPCs involved and dialogue lines with a 'When…' trigger, a speaker (stage NPCs first) and a 'Said it' tick. The Reward stage also has free-text rewards and reward items from the Items tab. Changes go through updateQuest() and updateQuestStage(). '+ Put on story board' runs putQuestOnBoard(), which adds four connected Quest cards, one per stage, that show what is written here.",
        file: "src/components/DmScreen/QuestManager.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "onShowCard: (boardId: string, nodeId: string) => void", "onOpenNpc: (npcId: string) => void", "onOpenItem: (itemId: string) => void"],
        state: ["query: string", "stageId: QuestStageId (QuestSheet)"],
      },
      {
        name: "MonsterManager()",
        description: "The Monsters tab: a library of reusable stat blocks that can be added to any encounter as many times as needed.",
        detail: "monsterMatches() searches name, type, challenge and traits. An empty library offers '+ Add starter monsters' (starterMonsters()). MonsterSheet() edits creature type, alignment, challenge, AC, average HP, hit dice, initiative modifier, speed, attacks, traits, loot and an image; hit dice that rollFormula() can't read show a warning and copies fall back to the average. 'Add to an encounter' picks an encounter and a count (up to 20) and runs combatantsFromMonster(), which names copies so they don't clash ('Goblin', 'Goblin 2') and can roll each copy's HP. Each copy is its own combatant, so editing the library later doesn't change fights already set up.",
        file: "src/components/DmScreen/MonsterManager.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "onRunEncounter: (encounterId: string) => void"],
        state: ["query: string", "encounterId: string", "count: string", "rollHp: boolean", "added: string"],
      },
      {
        name: "LocationManager()",
        description: "The Locations tab: towns, taverns and dungeons with a description, notable feature, who's there, a rumour and a danger, each typed or generated.",
        detail: "locationMatches() searches the list. '+ Blank location' or 'Generate one' (generateLocation()) adds a location. LocationSheet() has a Roll button next to every field that rerolls only that field for the location's type (generateField()), and 'Generate all' refills every generated field while keeping the notes. The type field suggests LOCATION_KINDS. The side column lists NPCs whose location matches the name, the location's story board cards (locationCards()) and '+ Put on story board', which adds a linked Location card. With a world, a 'World region' select puts the location in one of its regions (Location.regionId). Then the side column links to the region and shows TravelPanel() for going there; the name's Roll button for a village, town, city or keep uses a place name from the region's peoples (culturePlaceName()); and a World button next to the rumour picks a rumour heard there with pickRumours().",
        file: "src/components/DmScreen/LocationManager.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "onShowCard: (boardId: string, nodeId: string) => void", "world?: World", "onOpenWorld?: (link) => void"],
        state: ["query: string"],
      },
      {
        name: "ItemManager()",
        description: "The Items tab: loot with type-specific stats, rarity, value and who has it, filterable by holder and searchable.",
        detail: "The list can be filtered by holder (not found, NPCs, locations, the party) with chips and searched with itemMatches(), which also searches the stats for the item's type. ItemSheet() shows the fields from ITEM_STAT_FIELDS for the item's type (weapon damage and range, armour type and AC, potion effect and so on), a HolderField, a description and an image, plus the item's story board cards and '+ Put on story board'.",
        file: "src/components/DmScreen/ItemManager.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "onShowCard: (boardId: string, nodeId: string) => void"],
        state: ["filter: Filter", "query: string"],
      },
      {
        name: "HolderField()",
        description: "'Who has it' control for an item: not found yet, an NPC, a location or the party.",
        detail: "Changing the holder kind goes through holderOfKind() so nothing from the old holder is kept. An NPC holder picks from the NPCs tab (the option is disabled when there are none), a location holder suggests Location card titles, and a party holder has an optional 'Carried by' name. Used on item sheets and in the story board side panel for linked item cards.",
        file: "src/components/DmScreen/HolderField.tsx",
        props: ["id: string", "holder: ItemHolder", "data: DmScreenData", "onChange: (holder: ItemHolder) => void"],
      },
      {
        name: "ImageField()",
        description: "Import, replace or remove an image on a sheet or card; image files can also be dropped on it.",
        detail: "Reads the file with readImageFile() from imageFile.ts and shows its error message if the browser can't read it. Dropped files go through imageFileIn(), which picks the first image from the drop. Used on NPC, player, monster and item sheets and in the story board side panel.",
        file: "src/components/DmScreen/ImageField.tsx",
        props: ["image?: string", "alt: string", "onChange: (image: string | undefined) => void"],
        state: ["error: string"],
      },
      {
        name: "readImageFile()",
        description: "Scales an imported image down to at most 800 px on its longest side and re-encodes it as WebP, so the DM screen still fits in localStorage.",
        detail: "Loads the file through an object URL into an Image, draws it onto a canvas at the reduced size and returns canvas.toDataURL(\"image/webp\", 0.85), which keeps transparency and stays small. Rejects with \"That file isn't an image the browser can read.\" when it fails to load. imageFileIn() finds the first image file in a DataTransfer, for drops on ImageField and on the story board.",
        file: "src/components/DmScreen/imageFile.ts",
      },
      {
        name: "NoteManager()",
        description: "The Notes tab: free-form notes for lore, rumours and secrets, searchable and pinnable, which Note cards on the story board link to.",
        detail: "Lists notes with sortedNotes() (pinned first, then most recently edited) filtered by noteMatches(). NoteSheet() edits the title and a large text box through updateNote(), which stamps updatedAt for the 'Edited 2 days ago' line, and has a pin toggle, the note's story board cards (noteCards()) and '+ Put on story board'. 'Make session recap' moves a note written as a session write-up into the Session Recaps tab with noteToRecap() and opens it there. Unlike NPC and item cards, a linked Note card edits the note itself from the story board's side panel. removeNote() leaves its cards on the board with the note's title and text copied back onto them.",
        file: "src/components/DmScreen/NoteManager.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "onShowCard: (boardId: string, nodeId: string) => void", "onOpenRecap: (recapId: string) => void"],
        state: ["query: string"],
      },
      {
        name: "RecapManager()",
        description: "The Session Recaps tab: a numbered write-up of each session, with the real-world day it was played, the in-game date and what happened.",
        detail: "Sessions are listed newest first with sortedRecaps() and searched with recapMatches(). '+ New session recap' numbers it with nextSessionNumber(), dates it today with todayIso() and fills the in-game date from the calendar. RecapSheet() edits the number, title, dates ('Today in game' copies the calendar's date) and the text, and switches between Write and Read; RecapReader() shows the text with [[Name]] links that open the page in the Lore tab, and names with no page in red. A recap can be linked to an ended End story card (endedCards(), each card only once): then 'What happened on the board' opens RecapDialog, '+ Add board summary to the text' appends recapDraft() and 'Show card →' jumps to the card. ← and → move to the older and newer session.",
        file: "src/components/DmScreen/RecapManager.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "onShowCard: (boardId: string, nodeId: string) => void", "onOpenLore: (ref: LoreRef) => void"],
        state: ["query: string", "mode: 'write' | 'read' (RecapSheet)", "boardRecapShown: boolean (RecapSheet)"],
      },
      {
        name: "RecapDialog()",
        description: "'Previously on…': what happened on a story board as a modal, one step per card in story order.",
        detail: "Opens a <dialog> with showModal() on mount and closes on ×, Escape or a click on the backdrop. Each step shows how the story got there, the card kind, its title, '✓ chosen' for a ticked branch, 'Instead of: …' for the branches passed over, details such as a fight's outcome, and the card's text. When the board was never ended it says this is the story so far. Used by the story board's Show / Preview recap and by linked session recaps.",
        file: "src/components/DmScreen/RecapDialog.tsx",
        props: ["recap: StoryRecap", "ended: boolean", "onClose: () => void"],
      },
      {
        name: "LoreWiki()",
        description: "The Lore tab: a campaign wiki where every NPC, player, monster, location, item, quest, note and session recap is a page, linked to the others.",
        detail: "Builds the whole wiki with buildLoreIndex(data) in a useMemo; nothing is stored separately. The open page is in ?page=npc:id so the browser's Back button walks back through followed links. The side list groups pages by kind (or shows searchLore() results). LorePageView() shows the page's text sections through LinkedText(), an info box with the image and facts, 'Links to' and 'Mentioned in' grouped by reason through LinkList() ('carries', 'is found at', 'involves', 'mentions'…), its story board cards (loreCards()), the story recaps that mention it (loreSessions()) and '✎ Edit in …', which opens the page's own tab. A red [[link]] to a name with no page opens CreatePrompt(), which creates it as a note, NPC, location or item. LoreHome() shows counts per kind, the most linked pages and 'Wanted pages'. A 'ⓘ How it works' button in the panel header opens LoreHelp(), a dialog explaining pages, the automatic links from the data, [[Name]] and [[Name|text]] links, red wanted links that can be created, Mentioned in / Links to, the story board and recap sections, and that everything is worked out from DmScreenData by buildLoreIndex().",
        file: "src/components/DmScreen/LoreWiki.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "onEdit: (kind: LoreKind, id: string) => void", "onShowCard: (boardId: string, nodeId: string) => void"],
        state: ["query: string", "creating: string | null (LorePageView, LoreHome)"],
      },
      {
        name: "CalendarView()",
        description: "The Calendar tab: today's in-game date and time, weather and moon, buttons to move time, a month grid with events and a list of what's coming up.",
        detail: "Time moves with −1 h, +10 min, +1 h, +8 h, +1 day and +1 week through advanceTime(), and the hour and minute can be typed. 'Make … today' jumps to the picked day with goToDate(). Each day can show its weather (weatherOn(), with Reroll to roll that day again) and a dot for events. The picked day lists its events with notes, '+ Story board' to add a linked Time card, and links to cards already on a board (eventCards()); removeEvent() leaves those cards unlinked. 'Coming up' lists upcomingEvents(). CalendarSettings() edits the year, era, moon cycle, whether weather is generated, the weekdays and the months with their lengths (setMonths() keeps today and every event on a valid day). focusDate opens on a day, e.g. from a Time card. With a world, TravelPanel() at the bottom of the side column sets where the party is and travels to another region.",
        file: "src/components/DmScreen/CalendarView.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "focusDate: CalendarDate | null", "onFocused: () => void", "onShowCard: (boardId: string, nodeId: string) => void", "world?: World", "onOpenWorld?: (link) => void"],
        state: ["view: { year: number; month: number }", "selected: CalendarDate", "eventTitle: string", "settingsOpen: boolean"],
      },
      {
        name: "TravelPanel()",
        description: "Where the party is in the world, and a Travel button that takes the quickest route and moves the calendar on by the trip's days.",
        detail: "Without destinationId (Calendar tab) it has a 'Party is in' select, which moves the party without time passing (placeParty()), and a 'Travel to' select. With destinationId (a location's region) it only offers going there, or 'The party starts here' when the party isn't anywhere yet. The plan lists each leg with its route kind, days and note. Travelling uses travelParty() (dmTravel.ts): DmScreenData.partyRegionId changes and advanceTime() moves the calendar, so the DM screen's usual 'world moved on' step fills timed faction clocks and reports holidays passed.",
        file: "src/components/DmScreen/TravelPanel.tsx",
        props: ["data: DmScreenData", "setData", "world: World", "destinationId?: string", "onOpenRegion: (id) => void"],
        state: ["picked: string"],
      },
      {
        name: "dmTravel.ts",
        description: "Travel between world regions on the DM screen, and names and places from the world's peoples.",
        detail: "partyTravelPlan() gives the quickest route (quickestRoute()) from DmScreenData.partyRegionId, or arriving at once when the party isn't anywhere. travelParty() moves the party and the calendar; with no way between the two it changes nothing. namingCultures() gives a region's peoples (culturesOfRegion()) or every people in the world when it has none; cultureNpcName() and culturePlaceName() pick one of those that has the right naming rules. regionOfPlace() finds the region of the location an NPC's free-text location names.",
        file: "src/utils/dmTravel.ts",
      },
      {
        name: "StoryBoard()",
        description: "Pan-and-zoom board of story cards joined by labelled arrows, with several named boards, branch choices, time and travel cards, ending and resuming stories, and a side panel for editing.",
        detail: "Works on activeBoard(data) and writes changes back with updateActiveBoard(). The board captures the pointer for panning, dragging cards by their header and dragging the ● handle onto another card to connect them. Shift/Ctrl-click or Shift-drag a box (nodesInRect()) selects several cards, which move and delete together (moveNodes(), removeNodes()); arrow keys nudge them. Wheel zoom uses a non-passive listener and zoomAt(). Links are drawn curved, straight or with right angles from the Settings tab. Ticking the branch the players took runs branchState(), which greys out the other branches. Cards can link to an encounter, NPC, item, note, quest stage, location or calendar event; Time and Travel cards skip the calendar on with timeSkip() (travel length from travelMinutes()). An End story card saves what happened with endStory() / storyRecap(), shows it in RecapDialog, can start a new board that resumes it, and 'Write recap' / 'Session recap' runs recapFromEndCard() and opens the write-up in the Session Recaps tab. Dropping an image file makes an image card. The side panel can be hidden and the board height dragged, both remembered per browser.",
        file: "src/components/DmScreen/StoryBoard.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>", "onRunEncounter: (encounterId: string) => void", "onOpenNpc: (npcId: string) => void", "onOpenItem: (itemId: string) => void", "onOpenNote: (noteId: string) => void", "onOpenQuest: (questId: string) => void", "onOpenLocation: (locationId: string) => void", "onOpenCalendar: (date: CalendarDate) => void", "onOpenRecap: (recapId: string) => void", "focusNodeId: string | null", "onFocused: () => void"],
        state: ["connect: { from: string; point: Point } | null", "selection: Selection", "group: string[]", "marquee: { a: Point; b: Point } | null", "sizes: Record<string, Size>", "newKind: NodeKind", "layout: BoardLayout", "recapShown: { recap: StoryRecap; ended: boolean } | null"],
      },
      {
        name: "MapMaker()",
        description: "Battle map editor with several maps, premade pieces, freehand brushes, rooms, fog of war, PNG export and a players' window.",
        detail: "Tools are select, erase, room, fog reveal/hide and the brushes. Pieces from the asset palette snap to the GRID (40 px) when snapping is on (snapItem()) and can be rotated, duplicated and restacked. Rooms are drawn by dragging corners (roomFromCorners()), fog is painted with a brush or box (fogBox()) or revealed per room (revealRoom()). Changes are checkpointed into an undo/redo history of up to 100 steps, with Ctrl+Z / Ctrl+Y, Ctrl+D, Delete, R to rotate and V / E for tools. Export draws the map layers into a canvas and downloads a PNG. 'Open player view' opens /dm-screen?view=player in a popup, and another button moves the players' view to show what the DM is looking at.",
        file: "src/components/DmScreen/MapMaker.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>"],
        state: ["tool: Tool", "selection: Selection", "draft: Draft | null", "category: AssetCategory", "snap: boolean", "historySize: { past: number; future: number }", "exporting: boolean", "fogShape: 'brush' | 'box'"],
      },
      {
        name: "MapContent()",
        description: "Draws one map as SVG — ground, rooms, pieces and strokes in stacking order — for both the DM's map maker and the players' window.",
        detail: "MapPatterns() defines ground and floor patterns in world units so they line up with the grid. RoomLayer() draws all walls first and then all floors, so touching rooms open into each other. Road tiles and drawn roads are drawn in two passes (all edges, then all fills) so they merge without seams, and so do rivers and walls. With audience \"dm\" pieces marked hidden are faded; with \"player\" they aren't drawn. FogLayer() draws fog as an SVG mask that starts all fogged or all clear and applies each fog op in order: see-through for the DM, solid for the players.",
        file: "src/components/DmScreen/MapLayers.tsx",
        props: ["map: BattleMap", "audience: Audience"],
      },
      {
        name: "AssetArt()",
        description: "The top-down drawing for one map piece — houses, roofs, road tiles, trees, props and dungeon pieces — centred on 0,0.",
        detail: "ART maps each asset key to an SVG drawing built from small helpers like GableRoof(), HipRoof(), Chimney() and Tree(). Colours are inline so an exported PNG looks the same as the screen. Road pieces take a RoadPart (\"edge\" or \"fill\") for the two-pass drawing. AssetIcon() draws a small preview of a piece for the palette. Sizes and names live in ASSETS in dmMap.ts.",
        file: "src/components/DmScreen/mapAssets.tsx",
        props: ["asset: string", "label?: string", "part?: RoadPart"],
      },
      {
        name: "PlayerMapView()",
        description: "The players' window: the DM's current map without hidden pieces and with solid fog, updating live.",
        detail: "Reads the campaign's localStorage data (storageKey) and listens for the 'storage' event, which other windows receive whenever the DM screen saves, so it follows the DM's changes without a server. Has its own pan and zoom.",
        file: "src/components/DmScreen/PlayerMapView.tsx",
        props: ["storageKey: string"],
        state: ["data: DmScreenData | null", "view: MapView"],
      },
      {
        name: "SettingsView()",
        description: "The Settings tab: how long a short and a long rest take at your table, and how story board links are drawn.",
        detail: "Rest lengths are edited as hours and minutes and stored as minutes in DmSettings (capped at a week), with a 'Reset to …' link when they differ from DEFAULT_SETTINGS (1 h and 8 h). The party rest buttons in the Players tab move the calendar on by this much. Link style chips switch the story board between curved, straight and right-angle links.",
        file: "src/components/DmScreen/SettingsView.tsx",
        props: ["data: DmScreenData", "setData: Dispatch<SetStateAction<DmScreenData>>"],
      },
      {
        name: "normalizeData()",
        description: "Turns any parsed JSON (old saves, imports, hand-edited files) into valid DmScreenData, or null if it isn't a DM screen.",
        detail: "Validates every encounter, combatant, attack, board, card, link, NPC, player, monster, location, item, note, session recap, quest, map, the calendar (normalizeCalendar()) and settings, filling in defaults for anything missing. Saves from before a tab existed simply get an empty list for it, and a single old board becomes the first of the list. Links to encounters, NPCs or items that no longer exist are dropped, links are re-added through addLink() so duplicate and dangling arrows disappear, and a session recap linked to an End story card that no longer exists keeps its text but loses the link. parseData() wraps it with JSON.parse.",
        file: "src/utils/dmScreen.ts",
      },
      {
        name: "branchState()",
        description: "Works out which story cards are choices and which cards and arrows are no longer reachable once branches are ticked.",
        detail: "A card with several outgoing arrows is a choice point. When one of its branches is ticked as taken, the others are ruled out, and so is everything that can only be reached through them. Handles cycles without looping forever, and a card reachable through a taken branch stays live even if a ruled-out branch also leads to it.",
        file: "src/utils/dmScreen.ts",
      },
      {
        name: "storyRecap()",
        description: "What happened on a board up to an End story card: every card leading to it that isn't greyed out, in story order.",
        detail: "Walks the arrows backwards from the end card (or takes the whole board if the end card isn't connected yet), drops cards ruled out by branchState(), and records each step's kind, title, text, the branch taken and the ones passed over, and details like a fight's outcome. endStory() saves it on the card, latestRecap() finds the newest one for a Resume story card, and recapDraft() turns it into one '- Title: text (details)' line per card for a session write-up.",
        file: "src/utils/dmScreen.ts",
      },
      {
        name: "recapFromEndCard()",
        description: "Opens the session recap for an End story card, writing a first draft (and ending the story) if there isn't one yet.",
        detail: "If recapForCard() already finds a recap for the card it just makes it the active one. Otherwise it ends the story if needed, then creates a SessionRecap titled after the board, numbered with nextSessionNumber(), played on todayIso(), dated in game from the recap's end date, with recapDraft() as the body and linked to the card. Returns the new data and the recap id. Related helpers: createSessionRecap(), recapLabel() ('Session 3: The Old Mill'), sortedRecaps(), updateSessionRecap(), removeSessionRecap(), endedCards() and noteToRecap(). Covered by src/utils/dmRecaps.test.ts.",
        file: "src/utils/dmScreen.ts",
      },
      {
        name: "combatantFromNpc()",
        description: "Builds a tracker combatant from an NPC sheet, linked back to it by npcId.",
        detail: "Copies name, AC, HP, race (as size/type), alignment and notes once, so HP can drop mid-fight without touching the sheet. Attacks and loot are copied too, but stay shared with the sheet from then on through shareWithNpc().",
        file: "src/utils/dmScreen.ts",
      },
      {
        name: "shareWithNpc() / shareWithPlayer()",
        description: "Change shared fields on a sheet and on every combatant added from it, in any encounter.",
        detail: "shareWithNpc() shares attacks and loot; shareWithPlayer() shares HP, max and temp HP, AC, trackers and death saves, so a hit in one fight is still there in the next. Both the sheet and the tracker's combatant row call them, so a change on either side shows on both. Every combatant also keeps its own copy, so removeNpc() and removePlayer() can unlink them without losing anything. npcCombatants() lists the linked combatants for the sheet's 'shared with … in Ambush, Finale' line.",
        file: "src/utils/dmScreen.ts",
      },
      {
        name: "restParty()",
        description: "The whole party rests at once, on their sheets and in every encounter, and the calendar moves on by the rest's length.",
        detail: "restFields() decides what a rest gives back: trackers that refill on it go to their max, and a long rest also restores HP, drops temp HP and clears death saves. Each player's fields go through shareWithPlayer(), and advanceTime() moves the calendar by restMinutes() from the Settings tab.",
        file: "src/utils/dmScreen.ts",
      },
      {
        name: "recordResult()",
        description: "Ends a fight: the win or loss goes on every linked player's sheet and the players leave the encounter.",
        detail: "Adds an EncounterResult (encounter, name, outcome, round, time) to each player in the fight, removes their combatants and stores the result on the encounter, so it still shows 'Won in round 4 by Mira, Tor' with the players gone. playerRecord() adds up wins, losses, win rate and average rounds for the RecordDialog.",
        file: "src/utils/dmScreen.ts",
      },
      {
        name: "combatantsFromMonster()",
        description: "Copies of a library monster for an encounter, named so they don't clash and optionally with rolled HP.",
        detail: "Numbers copies after the names already in the encounter ('Goblin', 'Goblin 2'…). With rollHp and hit dice rollFormula() can read ('2d6 + 2', '3d8-1', 'd20'), each copy rolls its own HP; otherwise they use the average. Traits go into each copy's notes. monsterFromCombatant() goes the other way for 'Save to library', and starterMonsters() in dmMonsters.ts gives a fresh Goblin, Orc, Skeleton, Zombie, Wolf and Bandit with D&D 5e SRD stats.",
        file: "src/utils/dmScreen.ts, src/utils/dmMonsters.ts",
      },
      {
        name: "putQuestOnBoard()",
        description: "Adds four connected Quest cards to the open board, one per stage, and returns the first.",
        detail: "Each card is linked to the quest and a stage, so it shows that stage's text and done tick. currentQuestStage() gives the first stage not yet done, npcQuests() lists the quests and stages an NPC appears in, and removeQuest() leaves its cards on the board, unlinked, with their titles.",
        file: "src/utils/dmScreen.ts",
      },
      {
        name: "advanceTime()",
        description: "Moves the in-game clock by any number of minutes, forwards or back, rolling over days, months and years.",
        detail: "Dates are turned into a day count from year 0 (dayNumber() / dateFromDayNumber()) so any calendar the DM names works. Events on the days moved onto are added to calendar.passed for the 'Time passed' banner, and moving back drops ones that are in the future again. Also in dmCalendar.ts: weekday(), moonPhase() (eight phases over moonCycle days), weatherOn() (a seasonal weather table picked by a hash of the day, the same every time until rerollWeather()), travelMinutes() (full travel days count as 24 hours, using TRAVEL_MODES), formatDate(), formatDuration(), upcomingEvents() and setMonths(). Covered by src/utils/dmCalendar.test.ts.",
        file: "src/utils/dmCalendar.ts",
      },
      {
        name: "generateLocation()",
        description: "A whole random location — name, kind, description, feature, who's there, rumour and danger — fantasy but system-neutral.",
        detail: "Keeps the given kind or picks one of LOCATION_KINDS. generateName() picks a name pattern by kind group (taverns get 'The Gilded Stag'-style names, temples 'Shrine of …', keeps '…Keep', ruins and wilds their own), and generateField() rerolls one field from that group's tables. Every function takes a random function so tests can pin the result.",
        file: "src/utils/dmGenerators.ts",
      },
      {
        name: "buildLoreIndex()",
        description: "Builds the Lore tab's wiki from DmScreenData: every page, every link between them and every [[Name]] that has no page.",
        detail: "buildPages() turns each NPC, player, location, quest, item, monster, note and session recap into a LorePage with facts and text sections. Links come from what the data already holds (an item's holder 'carries' / 'holds', an NPC's location 'is found at', a location's 'Who's there' 'is home to', a quest's stage NPCs 'involves' and reward items 'rewards') and from [[Name]] or [[Name|text]] written in any text (splitLinks(), linkNames()), matched case-insensitively by nameKey(). A mention adds nothing when two pages are already linked some other way. Unmatched names become the 'missing' list for wanted pages. Also exports loreCards(), loreSessions(), searchLore() and parseLoreRef(). Covered by src/utils/dmLore.test.ts.",
        file: "src/utils/dmLore.ts",
      },
      {
        name: "normalizeMap()",
        description: "Validates a saved battle map: pieces, strokes, rooms, fog and view, dropping anything unknown.",
        detail: "dmMap.ts holds the Map tab's pure helpers so they can be tested without React: ASSETS and ASSET_CATEGORIES (names and sizes of every piece), BRUSHES, GROUNDS and ROOM_FLOORS, createMap(), snapItem(), roomFromCorners(), fogBox(), revealRoom(), duplicateItem(), restackItem(), simplifyPoints() (Ramer-Douglas-Peucker, so freehand strokes stay small in storage), strokePath(), mapBounds() for fit and export, and zoomMapAt(). Covered by src/utils/dmMap.test.ts.",
        file: "src/utils/dmMap.ts",
      },
    ],
  },
  {
    id: "worldbuilder",
    label: "World Builder",
    tag: "tool",
    route: "/world-builder",
    description: "Build worlds on their own or for a campaign, and connect campaigns to them any time (several can share one): write its pitch, tone and themes, map its regions with routes and travel times, run its factions with goals, secrets, one-way relations, progress clocks and a relationship web, add religions and holidays, a history timeline of eras and events, peoples with naming rules, noble houses with family trees, and an economy of coins, trade goods and trade runs, and roll rumours from all of it. Holidays and timed clocks show on the DM screen calendar, and clocks fill as in-game days pass there.",
    tree: {
      name: "WorldBuilderPage()",
      children: [
        { name: "WorldsHome()", children: [{ name: "NewWorldForm()" }] },
        { name: "CampaignWithoutWorld()" },
        {
          name: "WorldSheet()",
          children: [
            { name: "WorldOverview()", children: [{ name: "WorldMapDialog()" }] },
            { name: "FactionsView()", children: [{ name: "FactionSheet()", children: [{ name: "SymbolPicker()" }, { name: "CrestMaker()", children: [{ name: "CrestSvg()" }] }, { name: "ClockRow()", children: [{ name: "ClockFace()" }] }] }, { name: "RelationWeb()" }] },
            { name: "RegionsView()", children: [{ name: "RegionSheet()" }] },
            { name: "ReligionsView()", children: [{ name: "ReligionSheet()", children: [{ name: "SymbolPicker()" }, { name: "HolidayRow()" }] }] },
            { name: "HolidaysView()", children: [{ name: "HolidayRow()" }] },
            { name: "HistoryView()", children: [{ name: "EventSheet()" }, { name: "EraSheet()" }] },
            { name: "CulturesView()", children: [{ name: "CultureSheet()" }] },
            { name: "DynastiesView()", children: [{ name: "DynastySheet()", children: [{ name: "MemberEditor()" }] }] },
            { name: "EconomyView()" },
            { name: "RumoursView()" },
          ],
        },
      ],
    },
    improvements: [
      "A map view of regions: upload a world map, pin regions on it and draw routes between the pins.",
      "Mark each fact as DM only, known to players or rumour, and make a player handbook page of what the party has found out.",
      "Search everything in a world.",
      "Let trade prices drift over time, so a faction clock or a holiday can change what goods cost.",
    ],
    functions: [
      {
        name: "WorldBuilderPage()",
        description: "Root page. With no world picked it shows every world and a New world form; otherwise the open world with its sections.",
        detail: "?world= opens a world. ?campaign= opens that campaign's world, or CampaignWithoutWorld() when it has none, which is how the Campaigns page and DM screen link here. A World select at the top switches worlds or goes back to All worlds. ?section= picks Overview, Factions, Religions or Holidays, and ?faction= / ?religion= the open one, changed with setParams() so the rest stay. Dates use calendarCampaign: the ?campaign= campaign if it is in this world, else the first campaign in it, read with readCalendar() (re-read on focus, so time moved in the DM screen shows); with no campaign connected it is the default calendar. create() makes a world, connects it to a campaign if one was picked, and opens it. Deleting a world unlinks its campaigns and returns to All worlds.",
        file: "src/pages/world-builder.tsx",
        state: ["campaigns: CampaignList", "worlds: WorldList", "error: string", "calendarStamp: number"],
      },
      {
        name: "WorldsHome() / NewWorldForm()",
        description: "All worlds as cards (pitch, connected campaigns, how many factions, religions and holidays), a form to make a new one, and an Import a world panel.",
        detail: "The form's campaign picker defaults to 'No campaign, connect one later', so a world can be made on its own. Picking a campaign that is already in another world says so, and moves it. 'Import world from JSON' opens a hidden file input and hands the file to onImport; the page reads it with parseWorldExport(), adds it as a new world with no campaign and opens it, or shows \"That file isn't a world export.\"",
        file: "src/pages/world-builder.tsx",
        props: ["worlds: World[]", "campaigns: Campaign[]", "campaignsIn: (worldId) => Campaign[]", "campaignLabel", "onOpen", "onCreate: (fields, campaignId) => void", "onImport: (file) => void"],
        state: ["name: string", "pitch: string", "campaignId: string"],
      },
      {
        name: "CampaignWithoutWorld()",
        description: "Shown for ?campaign= when that campaign has no world: create one for it, or set it in an existing world.",
        detail: "Creating calls onCreate with the name (\"New world\" when blank) and pitch, connected to this campaign. The existing-world picker only shows when there are worlds. 'See all worlds' goes back to the list.",
        file: "src/pages/world-builder.tsx",
        props: ["campaign: Campaign", "worlds: World[]", "onCreate", "onUse: (worldId) => void", "onShowAll"],
        state: ["name: string", "pitch: string", "existing: string"],
      },
      {
        name: "WorldSheet() / WorldOverview()",
        description: "The open world: its name, Export world, Delete world, and the section chips (Overview, Factions, Regions, Religions, Holidays, History, Peoples, Houses, Economy, Rumours); the Overview edits the pitch, tone, themes, summary and notes.",
        detail: "When two or more campaigns are in the world, a 'Dates from' select picks whose calendar the dates use. WorldOverview() lists the campaigns in the world, each with a link to its DM screen and an Unlink ConfirmButton, and '+ Connect' adds any other campaign (one in another world moves here). A world with no campaign works on its own. 'Delete world' warns when several campaigns use it.",
        file: "src/pages/world-builder.tsx",
        props: ["world: World", "usedBy: Campaign[]", "otherCampaigns: Campaign[]", "campaignLabel", "calendarCampaignId", "onPickCalendar", "onChange", "onChangeWorld", "section", "onSection", "calendar", "calendarName", "activeFactionId", "onOpenFaction", "activeReligionId", "onOpenReligion", "onConnect", "onUnlink", "onDelete", "onExport", "onOpenCampaign"],
        state: ["picked: string (WorldOverview)"],
      },
      {
        name: "FactionsView()",
        description: "The Factions section: a list of factions (strongest first), a sheet for the open one, and a Sheets / Web toggle.",
        detail: "Every change goes through onChangeWorld, so it is saved with changeWorld() on the latest stored worlds. Plan names and each relation's \"why\" use AutoTextarea (WorldBuilder/AutoTextarea.tsx), which wraps long text and grows taller instead of cutting it off. New factions get a colour no other faction uses yet. A banner lists clocks that are full (finishedClocks()), with links to their factions. FactionSheet() edits kind (with suggestions from FACTION_KINDS), power 1-5, motto, goal, methods, leader, base, resources, a DM-only secret and notes. Its side column has the clocks ('Add clock' names the first one after the goal; a clock fills by hand or on its own every N days, showing the date it fills on the campaign's calendar), how this faction sees others (stance and a why, added from unrelatedFactions()), and how others see it (relationsTowards()). ClockFace() draws the clock as a pie: clicking a segment fills it up to there, or empties the last one.",
        file: "src/components/WorldBuilder/FactionsView.tsx",
        props: ["world: World", "calendar: Calendar", "calendarName: string", "onChangeWorld: (change) => void", "activeFactionId: string | null", "onOpenFaction: (id) => void", "onOpenReligion: (id) => void"],
        state: ["view: 'sheets' | 'web'"],
      },
      {
        name: "ReligionsView()",
        description: "The Religions section: a list of religions and a sheet for the open one, with its gods, tenets, clergy, followers, holy sites, secret, the faction that speaks for it, and its holy days.",
        detail: "Holy days are holidays with this religionId, edited with HolidayRow(). Deleting a religion keeps its holy days as civic holidays (removeReligion()). Several factions can follow one religion (factionIds, picked as chips under 'Factions that follow it'); each shows it under 'Follows' on its own sheet (religionsOfFaction()), and the religion lists them under 'Followed by'. Saves from before this held one factionId and load as a list of one. The symbol is either typed text or an uploaded picture (SymbolPicker() in SymbolPicker.tsx, shrunk to 160px PNG with resizeImageToDataUrl(..., keepTransparency) and saved as symbolImage); ReligionSymbol() shows it in lists and on faction sheets.",
        file: "src/components/WorldBuilder/ReligionsView.tsx",
        props: ["world: World", "calendar: Calendar", "onChangeWorld", "activeReligionId: string | null", "onOpenReligion", "onOpenFaction"],
      },
      {
        name: "RegionsView() / RegionSheet()",
        description: "The Regions section: every place in the world as a foldable tree (continent, kingdom, city…), and a sheet for the open one with its kind, where it lies, who holds it, its faiths, routes and a travel planner.",
        detail: "?region= keeps the open region. \"Lies in\" offers every region except this one and what is inside it, so a region can't end up inside itself. \"+ Add a place inside\" makes a child. Routes join two regions both ways with days (quarter days, up to 365), a kind (road, trail, river, sea, magic) and a note. \"Travel from here\" shows the quickest way to another region with quickestRoute(). Factions list the regions they hold, religions where they are worshipped.",
        file: "src/components/WorldBuilder/RegionsView.tsx",
        props: ["world: World", "onChangeWorld", "activeRegionId: string | null", "onOpenRegion", "onOpenFaction", "onOpenReligion"],
        state: ["closed: Set<string> (folded regions)", "routeTo / travelTo: string"],
      },
      {
        name: "dmRegions.ts",
        description: "Regions nested in each other and the routes between them.",
        detail: "Region { name, kind, parentId, factionId, religionIds, climate, population, description, secret, notes } and Route { from, to, days, kind, note } live on World.regions / World.routes. regionTree() lists them parents first, A–Z; regionPath() gives what a region lies in. updateRegion() ignores a move into its own part; removeRegion() moves what was inside up a level and drops its routes. quickestRoute() is Dijkstra over the routes by days. normalizeRegions() drops missing parents, loops and unknown faction/religion ids; deleting a faction or religion clears it from regions.",
        file: "src/utils/dmRegions.ts",
      },
      {
        name: "HolidaysView() / HolidayRow()",
        description: "Every holiday in the world in calendar order, civic or holy day, with its day, month, religion and how it is kept.",
        detail: "Months come from the picked campaign's calendar (readCalendar() in world-builder.tsx); a month that calendar doesn't have is kept and marked. Each row shows this year's date with holidayDate(). New holidays start on the campaign's today.",
        file: "src/components/WorldBuilder/HolidaysView.tsx",
        props: ["world: World", "calendar: Calendar", "calendarName: string", "onChangeWorld", "onOpenReligion"],
      },
      {
        name: "dmReligions.ts / dmWorldCalendar.ts",
        description: "Religions, deities and holidays, and how the world shows on a campaign's calendar.",
        detail: "holidaysOn() and holidaysBetween() place holidays on a calendar every year (a day past the end of a short month moves to its last day). worldEntriesOn() and upcomingWorldEntries() give the calendar its holidays and the days timed clocks fill (clockDueDates()). worldAfterDays() moves the world by the days a campaign's calendar moved and returns WorldNews (clocks that moved, holidays passed); mergeNews() adds to a banner still showing. Tested in dmWorldCalendar.test.ts.",
        file: "src/utils/dmWorldCalendar.ts",
      },
      {
        name: "SymbolPicker() / InlineSymbol()",
        description: "The symbol box used for religions' holy symbols and factions' crests: upload a picture or type a symbol.",
        detail: "With allowText={false} (faction crests) there is no text box: an empty dashed 'Add image' button, then a preview of the picture once added; children add more buttons next to Change / Remove (the faction sheet adds 'Crest maker'). Uploading or removing a faction's picture clears its crest maker settings. Pictures are shrunk to 160px PNG with resizeImageToDataUrl(..., keepTransparency) and saved as symbolImage; Remove brings the text box back. InlineSymbol() shows the picture, else the typed symbol, in a line of text (ReligionSymbol() uses it).",
        file: "src/components/WorldBuilder/SymbolPicker.tsx",
        props: ["label", "symbol", "image", "placeholder", "alt", "onChange: ({ symbol?, symbolImage? }) => void", "allowText?: boolean", "children?: ReactNode"],
        state: ["error: string"],
      },
      {
        name: "CrestMaker() / CrestSvg()",
        description: "Build a coat of arms layer by layer on a faction's sheet: shield shape, field (with a division and second colour), ordinary, charges (1 to 3) and a motto, or roll one.",
        detail: "The seven heraldic tinctures are swatches; a warning shows when the rule of tincture is broken (tinctureClashes()), but it's allowed. 'Roll a crest' uses rollCrest(), which keeps to the rule. 'Use this crest' draws the SVG onto a canvas (crestToPng(), 160px wide) and saves it as the faction's symbolImage, with the settings as Faction.crest so 'Edit crest' reopens them. CrestSvg() draws 200 × 240 (plus a ribbon for a motto), with everything clipped to the shield outline (a useId() clip id) and charges drawn in a 100 × 100 box placed by PLACES.",
        file: "src/components/WorldBuilder/CrestMaker.tsx, src/components/WorldBuilder/CrestSvg.tsx",
        props: ["initial: Crest | null", "name: string", "onSave: (crest, image) => void", "onCancel"],
        state: ["crest: Crest", "error: string", "saving: boolean"],
      },
      {
        name: "dmCrest.ts",
        description: "The crest maker's model: tinctures, shield shapes, divisions, ordinaries and charges, plus createCrest(), rollCrest(), tinctureClashes() and normalizeCrest().",
        detail: "Unknown parts fall back to defaults on load, and a motto is cut to 40 characters. Tested in dmCrest.test.ts.",
        file: "src/utils/dmCrest.ts",
      },
      {
        name: "RelationWeb()",
        description: "Every faction on a circle, sized by power, with a coloured arrow for each one-way relation.",
        detail: "Arrows run from the faction that feels it to the one it is about, bending to one side so A→B and B→A both show; war and alliance are thicker, neutral is dashed. Names sit on the outside of the circle, wrapped by wrapName() (dmFactions.ts) to lines of 18 characters, at most 3, with 150px of room each side. Clicking a line (or Enter on it) shows a box with its stance and why, and the other side's view when there is one. Hovering or focusing a faction fades everything not connected to it; clicking or Enter opens its sheet. A faction's crest picture sits inside its circle, with its power moved to a small badge. Factions can be dragged with the mouse or a finger (pointer capture; a press counts as a drag after 4px, and the click that ends a drag doesn't open the sheet), or moved with the arrow keys when focused (Shift for bigger steps). The spot is only saved when let go, as Faction.webPos, kept inside the drawing by keepInside(); factions with no webPos sit on the circle. Names face away from the middle wherever the faction is. '↺ Reset layout' clears every webPos.",
        file: "src/components/WorldBuilder/RelationWeb.tsx",
        props: ["factions: Faction[]", "onOpenFaction: (id) => void", "onMoveFaction: (id, {x, y}) => void", "onResetLayout: () => void"],
        state: ["hover: string | null", "picked: string | null", "dragging: { id, at } | null", "press (ref)", "justDragged (ref)"],
      },
      {
        name: "dmFactions.ts",
        description: "Pure helpers for factions: create, normalize, relations, clocks and sorting.",
        detail: "Relations are one-way (Faction.relations) with a Stance from STANCES (allies, friendly, neutral, rivals, at war). normalizeFactions() drops duplicate ids and relations to itself or to missing factions; removeFaction() also removes everyone's feelings about it. Clocks have 2-12 segments and updateClock() / tickClock() keep filled within them. A clock with everyDays fills on its own: passClockDays() / passDays() move clocks by in-game days (back too), and a full clock keeps counting days since it filled so stepping back doesn't empty it; daysUntilFull() says when it will fill. A faction's crest is a picture, symbolImage (a data URL, uploaded or made in the crest maker; anything else is dropped on load), plus crest, the crest maker's settings when it was made there (normalizeCrest()), and webPos is where it was dragged to on the web, or null. Tested in dmFactions.test.ts and dmWorldCalendar.test.ts.",
        file: "src/utils/dmFactions.ts",
      },
      {
        name: "HistoryView() / EventSheet() / EraSheet()",
        description: "The History section: a timeline of eras and events, oldest first, and a sheet for the open event or era.",
        detail: "?event= keeps the open event or era (their ids never clash). Years are on the campaigns' year count, so every event shows how long ago it was from the picked campaign's today (yearsAgo()). An era runs from its start year until the next era starts (eraOf(), historyByEra()); events before the first era sit at the top. An event links to the factions, regions and religions involved with ToggleChips(), and those sheets list it under 'In history' (HistorySection() in WorldLinks.tsx). Deleting an era keeps its events.",
        file: "src/components/WorldBuilder/HistoryView.tsx",
        props: ["world: World", "onChangeWorld", "activeId: string | null"],
      },
      {
        name: "CulturesView() / CultureSheet()",
        description: "The Peoples section: cultures with their language, look, customs and values, naming rules, sample names and the regions they live in.",
        detail: "Naming rules are lists separated by commas or new lines: given names, family names, and place name starts and ends that are joined (Frost + heim). 'Start from' fills them from NAME_PRESETS (Northern, Desert, Elvish). 'Try the names' shows six people and four places, rolled again when the rules change or on More names. 'Lives in' sets Region.cultureIds; places inside a region share its peoples unless they have their own (culturesOfRegion()). The DM screen uses them to name NPCs and locations.",
        file: "src/components/WorldBuilder/CulturesView.tsx",
        props: ["world: World", "onChangeWorld", "activeCultureId: string | null"],
        state: ["samples: { people: string[]; places: string[] }"],
      },
      {
        name: "DynastiesView() / DynastySheet() / MemberEditor()",
        description: "The Houses section: royal and noble houses with a crest, their seat, faction, motto and a family tree you build from the founder down.",
        detail: "A new house starts with a founder. Click a member in the tree to edit them; '+ Child of …' adds the next generation and '+ Founder' another root. Each member has one parent in the house (their line), plus a spouse, born and died written as text. 'Child of' can't pick the member or their descendants (memberAndDescendants()). Removing a member moves their children up to the removed member's parent. The seat's region and the faction list the house on their sheets, with its crest. The crest works like a faction's: a picture-only SymbolPicker (upload, change, remove) plus 'Crest maker' / 'Edit crest', which opens CrestMaker(); a new crest starts with the house's motto on its ribbon. Saving stores the PNG in symbolImage and the settings in crest; uploading or removing a picture clears crest. The house list shows the crest in place of the colour dot.",
        file: "src/components/WorldBuilder/DynastiesView.tsx",
        props: ["world: World", "onChangeWorld", "activeDynastyId: string | null"],
        state: ["memberId: string", "makingCrest: boolean"],
      },
      {
        name: "EconomyView()",
        description: "The Economy section: coins (with a picture, and the regions and factions that use them), trade goods, a grid of which regions make and want each good, and the best trade runs.",
        detail: "Each coin is a CoinCard(): a picture-only SymbolPicker for a picture of it (for worlds that pay in shells, beads or bars), its name, symbol and worth counted in the smallest coin, and a 'Used in' fold with chips for regions and factions. A coin tied to neither is used everywhere. A region's sheet lists 'Coins used here' (currenciesIn(): tied to it or a region it lies in, to the faction holding it or a region it lies in, or used everywhere), shown once any coin is tied somewhere; a faction's sheet lists its coins (currenciesOfFaction()). 'Use copper, silver, gold' adds 1 / 10 / 100. Goods have a usual price; where a good is made it costs 60% (PRODUCED_FACTOR) and where it is wanted 160% (NEEDED_FACTOR). A region with no say follows the region it lies in, shown dashed (marketOf()). Prices show in the biggest coin that makes at least one (formatPrice()). Trade runs pair each maker with each buyer joined by routes, best profit per day first (tradeRuns()). Regions list what they make and want under 'Trade'.",
        file: "src/components/WorldBuilder/EconomyView.tsx",
        props: ["world: World", "onChangeWorld"],
      },
      {
        name: "RumoursView()",
        description: "The Rumours section: tavern talk rolled from what is going on in the world, each linked to where it came from.",
        detail: "pickRumours() (dmRumours.ts) shuffles rumourSeeds(): faction clocks at least half full or done, feuds and alliances, who holds which region, notes on routes, religions, holidays in the next 30 days, recent history and the best trade runs. 'Heard in' puts rumours about that region, what it lies in and what's inside it first. Rumours built on a DM-only secret only show with 'Let secrets slip', marked as secret. They are not saved: roll again after the world changes. On the DM screen a location's World button uses the same rumours.",
        file: "src/components/WorldBuilder/RumoursView.tsx",
        props: ["world: World"],
        state: ["regionId: string", "secrets: boolean", "rumours: Rumour[]"],
      },
      {
        name: "worldNav.ts / WorldLinks.tsx",
        description: "Links between World Builder sections, and small shared pieces.",
        detail: "WorldNavContext gives every section the calendar, openFaction() / openRegion() / openReligion() / openEvent() / openCulture() / openDynasty(), and the NPCs of the connected campaigns (read from their saves) with openNpc(), which opens the DM screen at ?tab=npcs&npc=. ToggleChips() switches ids on and off as chips; HistorySection() lists the events a faction, region or religion took part in. A faction's Leader can be linked to one of those NPCs; the faction sheet then links to the NPC, and the NPC's sheet on the DM screen says who they lead.",
        file: "src/components/WorldBuilder/worldNav.ts",
      },
      {
        name: "dmHistory.ts / dmCultures.ts / dmDynasties.ts / dmEconomy.ts / dmRumours.ts",
        description: "Pure helpers for the history timeline, peoples and names, houses and family trees, the economy, and rumours.",
        detail: "Each has create, normalize, add, update and remove helpers working on a World. normalizeWorlds() drops links to things that no longer exist (an event's factions, a region's peoples or goods, a house's seat, a coin's regions and factions) and breaks parent loops in family trees. removeCulture() and removeGood() also take them off the regions; removeRegion() and removeFaction() untie coins from them. A house's symbolImage and a coin's image must be data:image/ URLs. They are covered by dmWorldExtras.test.ts.",
        file: "src/utils/dmHistory.ts",
      },
      {
        name: "WorldMapDialog()",
        description: "The world map window, opened from the Overview's Map card: import a picture of the world, draw region borders freehand and adjust their corner dots; factions show on the regions they hold, and landless factions get a marker.",
        detail: "Import shrinks the picture to at most 1600 px on its long side (MAP_MAX_SIDE) and saves it as a JPEG data URL on world.map, so it travels with world exports. An SVG layer over the picture uses the picture's own pixel size, so markers and names scale with it. Borders tab: pick a region and press-drag to draw its outline; on release simplifyStroke() turns it into corner dots (drag one to move it, double-click to remove it); a short click adds one corner at the end, and drawing again replaces the outline. The stroke is collected in a ref so fast pointer events don't drop points. Undo last corner and Clear border fix mistakes. Factions tab: a faction that holds a region has no marker of its own (any old one is hidden) and is listed as 'On <regions>'; a faction with no land is placed with Place and dragged. Settings tab (map.style): held regions show the holder's colour, crest (its picture, or a dot in its colour) or both, and region names can be hidden. Replace image keeps borders and markers; Remove map deletes it. Save errors show inside the window. The Overview shows a thumbnail and how many factions are on the map and regions drawn.",
        file: "src/components/WorldBuilder/WorldMapDialog.tsx",
        props: ["world: World", "onChangeWorld", "saveError: string", "onClose"],
        state: ["mode: 'regions' | 'factions' | 'settings'", "placing: string | null", "regionId: string", "importError: string", "drag", "stroke (and strokeRef)"],
      },
      {
        name: "dmWorldMap.ts",
        description: "Pure helpers for the world map: normalizeWorldMap(), setMapImage(), placeFaction() / removeFaction(), addRegionPoint() / moveRegionPoint() / removeRegionPoint() / undoRegionPoint() / setRegionBorder() / clearRegion(), simplifyStroke(), borderCentre() and fitMapSize().",
        detail: "Positions are fractions (0 to 1) of the picture's width and height, so they don't move when the picture is shown bigger or smaller, or replaced. normalizeWorldMap() keeps only data:image pictures and drops markers and borders for factions and regions that no longer exist. Worlds saved before maps load with map: null. Tested in dmWorldMap.test.ts.",
        file: "src/utils/dmWorldMap.ts",
      },
      {
        name: "dmWorld.ts",
        description: "Pure helpers for worlds: create, normalize, load, save, change, update, remove, sort, export and import.",
        detail: "All worlds live under WORLDS_KEY \"dm-worlds-v1\". Campaigns point at a world with Campaign.worldId, so one world can be shared. changeWorld() applies a change to one world (like adding a faction) and bumps its updatedAt; worlds saved before factions existed load with none. Worlds also hold eras, history, cultures, dynasties, currencies and goods; regions hold cultureIds, produces and needs; factions hold leaderCampaignId and leaderNpcId. Worlds saved before these start empty. exportWorld() writes one world as JSON marked kind \"hub-world\" (WORLD_EXPORT_KIND), named by worldFileName() like world-the-shattered-coast-2026-12-18.json; campaign links aren't in it, since campaigns point at worlds. parseWorldExport() reads one back through normalizeWorlds() with a new id and fresh dates, adds \"(imported)\" (then \"(imported 2)\" and so on) when a world has that name, and returns null for anything that isn't a world export.",
        file: "src/utils/dmWorld.ts",
      },
    ],
  },
  {
    id: "mekfarmers",
    label: "Mekfarmers",
    tag: "game",
    route: "/mekfarmers",
    description: "A homebrew D&D system: every pilot builds a mek from parts (legs, cockpit, power core, two arm weapons and a specialty) and upgrades a farm whose harvests pay for them, with a stats board for farm earnings and mek strength.",
    tree: {
      name: "Mekfarmers()",
      children: [
        { name: "NewPilotForm()" },
        { name: "MekBuilder()", children: [{ name: "MekSprite()" }, { name: "StatBlock()" }, { name: "Cost()" }] },
        { name: "ClassUpgrades()", children: [{ name: "Cost()" }] },
        { name: "FarmView()", children: [{ name: "Cost()" }] },
        { name: "StatsBoard()", children: [{ name: "MekSprite()" }, { name: "StatBlock()" }, { name: "Cost()" }, { name: "SecretCodes()" }] },
      ],
    },
    improvements: [
      "Let the DM add and edit parts and buildings in the page, instead of in the PARTS and BUILDINGS lists in mekfarmers.ts.",
      "A shared party farm, or trading resources between pilots.",
      "Mek damage and repairs between fights, costing scrap.",
      "Export a mek as a printable stat card.",
      "Link pilots to Roleplaying Sheets characters or a DM screen campaign.",
      "Real syncing between computers, so a backpack on another computer could be read directly instead of handed over by hand.",
    ],
    secretCodes: {
      where:
        "Type them in the Stats board's Secret codes box (any case, spaces ignored); each unlock has a Remove button, and a higher level replaces a lower one. The PACKMULE codes give a backpack on another computer: it fills the mek for free like your own backpack (Refuel, Rearm and Fill all from it, in the Farm tab's Fill up the mek card). Separate computers don't share saves, so its owner ticks off what was taken with Give from your backpack, and the other side adjusts its bars with − 1 / + 1. Codes live in SECRET_CODES in mekfarmers.ts and are also listed in the README.",
      codes: [
        { code: "PACKMULELV1", unlocks: "Backpack on another computer, level 1: 4 energy, 6 ammo (a plain supply backpack)." },
        { code: "PACKMULELV2", unlocks: "Backpack on another computer, level 2: 6 energy, 8 ammo (upgraded once)." },
        { code: "PACKMULELV3", unlocks: "Backpack on another computer, level 3: 8 energy, 10 ammo (upgraded twice)." },
        { code: "PACKMULELV4", unlocks: "Backpack on another computer, level 4: 10 energy, 14 ammo (fully upgraded)." },
      ],
    },
    functions: [
      {
        name: "Mekfarmers()",
        description: "The page: pilots (add, pick, rename, mek name, paint colour, delete), the open pilot's stockpile, and the three tabs.",
        detail: "Saved to localStorage under mekfarmers-v1 on every change (update()). The stockpile numbers can be edited by hand for DM rewards or fixes. Changes that can fail (building a part, upgrading) return a Result; apply() shows the error in a toast that fades after 4 seconds. ?tab= keeps the open tab (mek, farm or stats).",
        file: "src/pages/mekfarmers.tsx",
        state: ["data: MekfarmersData", "message: string", "creating: boolean"],
      },
      {
        name: "MekBuilder()",
        description: "The Mek builder tab: the mek's picture and stat block beside the six slots, and every part for the picked slot.",
        detail: "Each part card shows its stats, damage and range, ability, and how much it changes the power rating. Owned parts say 'In the barn' and fit for free; others show their price after the Workshop discount (short resources underlined in red) and 'Build and fit' is disabled until you can afford it.",
        file: "src/components/Mekfarmers/MekBuilder.tsx",
        props: ["pilot: Pilot", "onApply: (change: (pilot) => Result) => void"],
        state: ["slot: SlotId"],
      },
      {
        name: "MekSprite()",
        description: "The mek on an 80s sci-fi vector display: a green 3D wireframe built from its parts, slowly turning above a grid floor, with glow, scanlines and HUD text.",
        detail: "buildMekModel() (mekModel.ts) makes the 3D line segments once per loadout; every 40 ms the angle moves (a full turn every 24 seconds) and projectSegments() redraws four paths: floor, faint (shield bubble), main lines and bright bits (core, lenses, flames). An SVG blur filter gives the glow; .mek-screen::after draws the scanlines. With prefers-reduced-motion it stands still. The pilot's paint colour shows as the HUD's square.",
        file: "src/components/Mekfarmers/MekSprite.tsx",
        props: ["loadout: Loadout", "color: string", "title: string"],
      },
      {
        name: "mekModel.ts",
        description: "The mek as 3D line segments: a small Pen that lofts cross-sections into bevelled armour (stack(), segment(), limb() tapering joint to joint), plus joints, tubes, pistons, springs, spheres and domes, and a parts-to-model builder.",
        detail: "The body is a chamfered chest that widens and leans forward, a waist and pelvis, hip joints, curved shoulder plates, upper arms, elbows and forearms that hold the weapon. Legs are jointed: humanoid stompers with knee guards and pistons, reverse-jointed striders, grasshopper hoppers with a coil spring, spider legs, or a bevelled track unit; walkers get three-toed feet. y is up, the floor is y = 0 and the mek faces +z. Legs and weapons are built for the right side and mirrored (Pen with side −1). projectPoint() turns the model around y, tips it 0.34 rad towards the viewer and applies perspective into a 200 × 200 box. No hidden lines are removed, on purpose. Tested in mekModel.test.ts (every part changes the model; everything stays on screen at every angle).",
        file: "src/components/Mekfarmers/mekModel.ts",
      },
      {
        name: "StatBlock() / Cost()",
        description: "StatBlock() shows HP, AC, speed, to hit, power rating, an energy bar (warns when overloaded), and the weapons. Cost() lists resources, marking ones you're short of.",
        detail: "The energy bar turns red when the parts draw more than the core gives; the rules for that are up to the DM. Cost() shows 'Free' for an empty price, and each short resource's title says how much you have.",
        file: "src/components/Mekfarmers/bits.tsx",
        props: ["stats: MekStats (StatBlock)", "cost, stock?, prefix? (Cost)"],
      },
      {
        name: "FarmView()",
        description: "The Farm tab: Harvest (with what it makes, the last harvests and Undo), and a card per building with its level, yield, and Build / Upgrade cost.",
        detail: "Harvest adds harvestYield() to the stockpile and logs it (the last 50 are kept, 6 shown). Undo takes the latest one back. Each card shows what the building makes now and at the next level; the Workshop shows its discount instead.",
        file: "src/components/Mekfarmers/FarmView.tsx",
        props: ["pilot: Pilot", "onApply"],
      },
      {
        name: "SecretCodes()",
        description: "The Stats board's Secret codes card: an 'Enter a secret code' button that opens a code box, and the list of features already unlocked.",
        detail: "Submitting calls onRedeem(code), which runs redeemCode() and returns the problem to show ('That code does nothing.', or already unlocked) or null when it worked; the page then saves data.unlocked and shows a toast. Unlocks are saved with the rest of Mekfarmers, so they stay on in that browser.",
        file: "src/components/Mekfarmers/SecretCodes.tsx",
        props: ["unlocked: SecretFeature[]", "onRedeem: (code) => string | null"],
        state: ["open: boolean", "code: string", "error: string"],
      },
      {
        name: "StatsBoard()",
        description: "The Stats board tab: farm earnings per resource (per harvest, in store, harvested in all, by building), the mek's strength, and with two or more pilots a table of every pilot by power rating.",
        detail: "The resource bars are scaled to the most any pilot makes of one resource, and the rating bars to the strongest mek, so pilots compare at a glance. Clicking a pilot in the table opens them.",
        file: "src/components/Mekfarmers/StatsBoard.tsx",
        props: ["pilot: Pilot", "pilots: Pilot[]", "onOpenPilot: (id) => void"],
      },
      {
        name: "mekfarmers.ts",
        description: "The rules as data and pure functions: RESOURCES, BUILDINGS, PARTS and SLOTS; harvestYield(), upgradeCost(), upgradeBuilding(), harvest() / undoHarvest(), partCost(), installPart(), mekStats(), and loading and saving.",
        detail: "Balance lives in the lists at the top: change a part's stats or cost there. A bare frame is 20 HP, AC 12, +3 to hit; parts add to it. Building costs go up with each level (baseCost × next level, up to level 5), and each Workshop level takes 10% off parts (rounded up). Starter parts are free and always owned; bought parts stay owned when swapped out. mekStats() sums the parts, energy supply vs draw, and a power rating (HP/2 + 3 per AC over 10 + speed/5 + 3 per to hit + 2 × weapons' average damage + 3 per ability). normalizeData() drops unknown parts and clamps levels and stock. Tested in mekfarmers.test.ts.",
        file: "src/utils/mekfarmers.ts",
      },
    ],
  },
  {
    id: "townbuilder",
    label: "Town Builder -currently hidden-",
    tag: "game",
    route: "",
    description: "Hidden for now: its home page card is removed and its route is commented out in App.tsx (uncomment the lazy import and the /town-builder route to bring it back); the code, tests and any saved town are kept. An early 3D town builder: lay roads, homes, shops, parks and water on a grid, turn the camera around the town, and save, export or take a picture of it.",
    tree: {
      name: "TownBuilder()",
      children: [
        {
          name: "TownScene()",
          children: [
            {
              name: "Piece()",
              children: [
                { name: "Road()" },
                { name: "House() / Cottage() / Apartment()" },
                { name: "Shop() / Tower() / TownHall()" },
                { name: "TreeShape() / Park() / Fountain() / Water()" },
              ],
            },
            { name: "OrbitControls" },
          ],
        },
      ],
    },
    improvements: [
      "Draw repeated pieces with instancing (one draw call per piece type) so towns of thousands of buildings stay smooth.",
      "Swap the simple-shape buildings for a free CC0 model pack, such as Kenney's City Kit, behind the same Piece() interface.",
      "Add buildings bigger than one tile, like a 2×2 stadium or a station.",
      "Terrain with hills, and water that connects into rivers and lakes with shores.",
      "A day/night cycle with lit windows and street lights.",
      "Cars and people moving along the roads.",
      "Town needs: happiness from parks near homes, and jobs vs residents shown as a balance.",
    ],
    functions: [
      {
        name: "TownBuilder()",
        description: "Root page: palette, tools, stats and settings beside the 3D view, with undo/redo, saving, import/export and a picture download.",
        detail: "Keeps the town and its undo history in one state object ({ past, present, future, strokeBase }) so every change is one pure update. A whole click-or-drag is one undo step: onStrokeStart remembers the town, onStrokeTile changes it per tile, and onStrokeEnd records it. New buildings face a road beside them (facingRoad()), otherwise the chosen direction. Keyboard: 1–9 pick pieces, R rotates the hovered piece or the placing direction, E toggles erase, G the grid, Delete removes, Ctrl+Z / Ctrl+Y undo and redo. The town is saved to localStorage under 'town-builder-v1'; a first visit gets createStarterTown(). Like every page but the home page, it is lazy-loaded in App.tsx, so three.js only downloads when it's opened.",
        file: "src/pages/town-builder.tsx",
        state: ["history: History", "tool: Tool", "piece: PieceType", "placeRotation: Rotation", "hovered: [number, number] | null", "showGrid: boolean", "message: string"],
      },
      {
        name: "TownScene()",
        description: "The React Three Fiber canvas: lights and shadows, the grass and grid, every piece, the hover highlight and the camera.",
        detail: "Tile (x, z) is centred at world (x − size/2 + 0.5, 0, z − size/2 + 0.5). Pointer events on the town group find the tile from the first hit: a piece's userData.tile, or the ground point. Left mouse builds (drags fill the tiles in between with tilesBetween(), so fast drags leave no gaps), right-drag turns the camera, middle-drag pans and the wheel zooms (drei's OrbitControls); on touch, a tap builds and one finger turns the camera. preserveDrawingBuffer keeps the last frame for 'Save picture'.",
        file: "src/components/TownBuilder/TownScene.tsx",
        props: ["town: Town", "tool: Tool", "hovered: [number, number] | null", "showGrid: boolean", "onHover()", "onStrokeStart()", "onStrokeTile(x, z)", "onStrokeEnd()", "onCanvas(canvas)"],
      },
      {
        name: "Piece()",
        description: "Draws one piece from simple shapes, rotated in quarter turns; memoised so only changed tiles redraw.",
        detail: "Houses, cottages, apartments (4–7 floors of windows), shops with awnings, glass office towers, the domed town hall, trees, parks, fountains and water, all inside one 1×1 tile. tileNoise() gives each tile stable variation in colour, height and tree shape. Roads draw dashed centre lines towards neighbouring roads (roadLinks() / roadShape()), zebra crossings at junctions and kerbs on sides that don't continue; they redraw when a neighbour changes. Roads and water ignore rotation, since their look comes from their neighbours.",
        file: "src/components/TownBuilder/pieces.tsx",
        props: ["town: Town", "type: PieceType", "rotation: Rotation", "x: number", "z: number"],
      },
      {
        name: "townBuilder.ts",
        description: "The town's data: pieces, placing/removing/rotating, road shapes, stats, drag lines and saving.",
        detail: "placePiece() returns the same town when nothing changes, so drags over the same tile add no history. roadLinks() and roadShape() say which way a road continues (single, end, straight, corner, tee, cross); facingRoad() finds a road beside a tile. townStats() adds up residents and jobs from PIECES and the share of buildings next to a road. tilesBetween() is a Bresenham line that only steps sideways, never diagonally, so dragged roads always connect. normalizeTown() / parseTown() repair or reject saves and imports.",
        file: "src/utils/townBuilder.ts",
      },
    ],
  },
  {
    id: "tools",
    label: "Dev Tools",
    tag: "utility",
    route: "/tools",
    description: "A page of small browser-only developer tools: a JSON converter, Base64 / URL / HTML encoding, a JWT decoder, a regex tester, a timestamp converter, a colour converter with WCAG contrast, text case and line tools, and UUID and hash generators.",
    tree: {
      name: "Tools()",
      children: [
        { name: "JsonConverter()" },
        { name: "EncodeDecode()", children: [{ name: "CopyButton()" }] },
        { name: "JwtDecoder()", children: [{ name: "ClaimTime()" }, { name: "CopyButton()" }] },
        { name: "RegexTester()", children: [{ name: "CopyButton()" }] },
        { name: "TimestampConverter()", children: [{ name: "Readout()" }] },
        { name: "ColorConverter()", children: [{ name: "Contrast()" }, { name: "CopyButton()" }] },
        { name: "TextTools()", children: [{ name: "CopyButton()" }] },
        {
          name: "Generators()",
          children: [{ name: "UuidGenerator()" }, { name: "HashGenerator()" }],
        },
      ],
    },
    improvements: [
      "Add YAML and XML as input formats to the JSON converter, and JSON → CSV for the other direction.",
      "Run the regex tester in a Web Worker with a time limit, so a pattern with catastrophic backtracking can't freeze the page.",
      "Verify JWT signatures when the user pastes an HS256 secret or an RS256 public key (Web Crypto can do both).",
      "Add a text diff tool that shows added and removed lines between two texts.",
      "Remember each tool's last input (like the JSON converter's draft) so switching tabs doesn't lose it.",
      "Add a tree view of JSON output that can be collapsed, with a copyable path for each value.",
    ],
    functions: [
      {
        name: "Tools()",
        description: "Root page with one tab per tool.",
        detail: "Same shell as the other hub tool pages: top bar, hero and a tab bar whose active tab lives in the ?tab= search parameter. TABS holds each tool's id, label and component, so adding a tool is one line there.",
        file: "src/pages/tools.tsx",
      },
      {
        name: "JsonConverter()",
        description: "Two-pane converter: input with format, CSV and typing options on the left, formatted JSON with copy and download on the right.",
        detail: "Converts on every change with convert() inside a useMemo, so the output follows the typing. Text can be typed, pasted, opened from a file or dropped on the box, and the draft is kept in localStorage. The status line says which format was used and what came out (e.g. '3 rows, 4 columns'), or shows the error with its line and column, an excerpt with a caret, and a 'Show me' button that puts the cursor there. Output can be indented with 2 or 4 spaces or tabs, minified and key-sorted, copied, or downloaded under a cleaned-up file name.",
        file: "src/components/Tools/JsonConverter.tsx",
        state: ["input: string", "options: ConvertOptions", "indent: Indent", "sortKeys: boolean", "fileName: string", "copied: boolean"],
      },
      {
        name: "convert()",
        description: "Turns text in one of four formats into a JSON value, detecting the format when asked to.",
        detail: "detectFormat() looks for a leading { or [ (strict JSON if it parses, otherwise a JS object), a 'const x =' or 'export default' prefix, mostly key = value lines, or else CSV. Errors are ConvertError objects with a line and column. Returns the value, the format used and a short summary for the status line.",
        file: "src/utils/jsonConverter.ts",
      },
      {
        name: "Parser (parseJson() / parseJsObject())",
        description: "A small recursive-descent parser for strict JSON and relaxed JS object literals.",
        detail: "Strict mode accepts exactly JSON, with friendlier messages than JSON.parse (for example 'Expected \",\" or \"}\" in the object' at the exact line and column, or a hint to try the JS object format for comments, unquoted keys and trailing commas). Relaxed mode also allows // and /* */ comments, unquoted and numeric keys, single-quoted strings, trailing commas, hex numbers, a leading + and undefined (as null).",
        file: "src/utils/jsonConverter.ts",
      },
      {
        name: "parseCsv()",
        description: "CSV/TSV to an array of objects (or of arrays without a header row).",
        detail: "parseCsvRows() follows RFC 4180 quoting, so quoted cells can hold the delimiter, line breaks and \"\" quotes. detectDelimiter() picks comma, semicolon, tab or pipe from the first line. Blank and repeated header names get unique names so no column is lost, and ragged rows are padded. typedValue() turns 42, true and null into real values but keeps numbers with leading zeros, like zip codes, as text.",
        file: "src/utils/jsonConverter.ts",
      },
      {
        name: "parseKeyValue()",
        description: ".env, .ini and .properties files to a nested object.",
        detail: "Reads 'key = value' and 'key: value' lines, skipping comments and blank lines. [section] headers and dotted keys like db.host become nested objects, quoted values keep their text, and an 'export ' prefix (from shell .env files) is ignored. A key that is used both as a value and as a parent of nested keys is reported with its line.",
        file: "src/utils/jsonConverter.ts",
      },
      {
        name: "EncodeDecode()",
        description: "Encode or decode text as Base64, URL-safe Base64, URL encoding or HTML entities, with a swap button.",
        detail: "Runs encode() or decode() from devTools.ts on every change. Base64 goes through the text's UTF-8 bytes so accents and emoji round-trip, accepts input with or without padding and line breaks, and says when the bytes are binary rather than text. URL decoding treats + as a space. HTML unescaping knows the common named entities and every numeric one. '⇄ Swap' turns the result into the input and flips the direction.",
        file: "src/components/Tools/EncodeDecode.tsx",
        state: ["codec: Codec", "direction: 'encode' | 'decode'", "input: string"],
      },
      {
        name: "JwtDecoder()",
        description: "Decodes a JWT's header and payload and shows when it was issued and when it expires.",
        detail: "decodeJwt() splits the token (a leading 'Bearer ' is fine), Base64-decodes and JSON-parses the header and payload, and turns the iat / nbf / exp claims into dates. jwtStatus() gives a badge: not expired, expired, not valid yet or never expires. Errors name the broken part. The page says plainly that it only decodes: the signature can't be verified without the key.",
        file: "src/components/Tools/JwtDecoder.tsx",
        state: ["token: string", "now: Date"],
      },
      {
        name: "RegexTester()",
        description: "Live regex tester with flag toggles, highlighted matches, a capture group table and a replace preview.",
        detail: "runRegex() always searches globally to find every match (then keeps only the first when the g flag is off, like String.match), steps past empty matches so patterns like x* can't loop forever, and stops at MAX_MATCHES (1000). highlightSegments() splits the text into plain and matched pieces, shown as alternating <mark>s. The group table names named groups. With Replace on, regexReplace() shows the result, with $1, $<name> and $& working. Invalid patterns show the browser's message without the 'Invalid regular expression' prefix.",
        file: "src/components/Tools/RegexTester.tsx",
        state: ["pattern: string", "flags: string", "text: string", "replacement: string", "showReplace: boolean"],
      },
      {
        name: "TimestampConverter()",
        description: "Unix seconds or milliseconds, ISO 8601 or a written date in; every common format and 'how long ago' out.",
        detail: "parseTimestamp() treats numbers below 1e11 as seconds and larger ones as milliseconds, and anything else goes to Date.parse. The results (Unix s and ms, ISO, local time with the time zone name, UTC and relative) each have a copy link. relativeTime() uses Intl.RelativeTimeFormat with the biggest unit that fits ('yesterday', 'in 2 hours'). A one-second interval keeps 'now' and the relative time current.",
        file: "src/components/Tools/TimestampConverter.tsx",
        state: ["input: string", "now: Date"],
      },
      {
        name: "ColorConverter()",
        description: "HEX, RGB, HSL and colour names in any form, converted to each other, with a picker and WCAG contrast against white and black.",
        detail: "parseColor() reads #rgb / #rgba / #rrggbb / #rrggbbaa, rgb() and hsl() with commas or spaces and an optional alpha, and common names. toHex(), toRgbString() and toHslString() write it back out. Contrast() shows sample text on white and black with contrastRatio() (WCAG relative luminance) and the wcagLevel() for normal text. A checkerboard behind the swatch shows transparency.",
        file: "src/components/Tools/ColorConverter.tsx",
        state: ["input: string"],
      },
      {
        name: "TextTools()",
        description: "Case conversion, character / word / line / byte counts and line operations, with one step of undo.",
        detail: "convertCase() splits each line into words with splitWords(), which understands camelCase, snake_case, kebab-case and acronyms like XMLHttpRequest, then joins them in the chosen case. textStats() counts emoji as one character and gives the UTF-8 size. applyLineOperation() sorts naturally (item 2 before item 10) with Intl.Collator, removes duplicates or empty lines, trims, reverses or shuffles with Fisher–Yates.",
        file: "src/components/Tools/TextTools.tsx",
        state: ["text: string", "previous: string | null"],
      },
      {
        name: "Generators()",
        description: "UUID v4 generator with formats, and SHA-1 / SHA-256 / SHA-384 / SHA-512 hashes of any text.",
        detail: "UuidGenerator() makes up to 100 UUIDs with randomUuid(), which uses crypto.randomUUID and falls back to uuidFromBytes() over crypto.getRandomValues on pages where randomUUID isn't available, setting the version and variant bits by hand. They can be shown lower case, upper case, without dashes or in braces. HashGenerator() hashes the text's UTF-8 bytes with Web Crypto's crypto.subtle.digest, ignoring results from older text if typing is faster than hashing.",
        file: "src/components/Tools/Generators.tsx",
      },
      {
        name: "CopyButton()",
        description: "Copy-to-clipboard button used by most of the tools, which shows 'Copied ✓' for 1.5 seconds.",
        detail: "Writes text with navigator.clipboard.writeText and switches its label to 'Copied ✓', with a timeout that is cleared if the button unmounts. It is disabled when there is nothing to copy. If the clipboard is blocked (for example on a page that isn't https), the error is swallowed and the text can still be selected by hand. Defaults to the ghost button style, and the label and class can be overridden.",
        file: "src/components/Tools/CopyButton.tsx",
        props: ["text: string", "label?: string", "className?: string"],
        state: ["copied: boolean"],
      },
      {
        name: "devTools.ts (shared tool logic)",
        description: "The pure functions behind every tool except the JSON converter, grouped by tool.",
        detail: "One file with sections for encode/decode (encode(), decode(), base64Encode() over UTF-8 bytes, htmlUnescape()), the JWT decoder (decodeJwt(), jwtStatus()), the regex tester (buildRegex(), runRegex(), highlightSegments(), regexReplace(), MAX_MATCHES), timestamps (parseTimestamp(), relativeTime()), colours (parseColor(), toHex(), contrastRatio(), wcagLevel()), text (splitWords(), convertCase(), textStats(), applyLineOperation()) and generators (hashText(), randomUuid(), uuidFromBytes(), formatUuid()). Nothing here touches React or the DOM, so all of it is covered by devTools.test.ts. Problems are thrown as ToolError with a message written for the page. relativeTime() is also used by the DM Screen for 'Edited 3 days ago' labels.",
        file: "src/utils/devTools.ts",
      },
    ],
  },
];

const TAG_COLORS: Record<string, string> = {
  game:     "#e8c547",
  tool:     "#6eb5ff",
  creative: "#b06ef3",
  utility:  "#5dd6a8",
  demo:     "#f0855a",
  content:  "#e87070",
};

function TreeView({ node, depth = 0 }: { node: TreeNode; depth?: number }) {
  const isRoot = depth === 0;
  return (
    <div className="fr-tree-node" style={{ "--depth": depth } as React.CSSProperties}>
      <span className={`fr-tree-name ${isRoot ? "fr-tree-name--root" : ""}`}>
        {node.name}
      </span>
      {node.children && node.children.length > 0 && (
        <div className="fr-tree-children">
          {node.children.map((child, i) => (
            <TreeView key={i} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

function matches(query: string, ...fields: (string | undefined)[]): boolean {
  const q = query.toLowerCase();
  return fields.some(f => f?.toLowerCase().includes(q));
}

const ALL_TAGS = [...new Set(PROJECTS.map(p => p.tag))];

export default function FunctionReference() {
  const navigate = useNavigate();
  const [active, setActive] = useState<string>("pokemon");
  const [expandedFn, setExpandedFn] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState<"default" | "az">("default");
  const [tagFilter, setTagFilter] = useState<string | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const scrollRef = useRef<HTMLDivElement>(null);

  const filtered = useMemo(() => {
    const q = search.trim();

    let result = PROJECTS.flatMap(project => {
      if (tagFilter && project.tag !== tagFilter) return [];
      if (!q) return [project];
      const projectMatches = matches(q, project.label, project.description);
      const matchingFns = project.functions.filter(fn =>
        matches(q, fn.name, fn.description, fn.detail, fn.file)
      );
      const matchingImprovements = project.improvements.filter(imp =>
        matches(q, imp)
      );
      const matchingCodes = project.secretCodes?.codes.filter(c => matches(q, c.code, c.unlocks)) ?? [];
      if (!projectMatches && matchingFns.length === 0 && matchingImprovements.length === 0 && matchingCodes.length === 0) return [];
      return [{
        ...project,
        functions: projectMatches ? project.functions : matchingFns,
        improvements: projectMatches ? project.improvements : matchingImprovements,
        secretCodes: project.secretCodes && (projectMatches ? project.secretCodes : { ...project.secretCodes, codes: matchingCodes }),
      }];
    });

    if (sortBy === "az") {
      result = [...result].sort((a, b) => a.label.localeCompare(b.label));
    }

    return result;
  }, [search, sortBy, tagFilter]);

  function scrollTo(id: string) {
    setActive(id);
    sectionRefs.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function toggleFn(key: string) {
    setExpandedFn(prev => prev === key ? null : key);
  }

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    function onScroll() {
      const viewportMid = el!.scrollTop + 120;
      let found = PROJECTS[0].id;
      for (const p of PROJECTS) {
        const ref = sectionRefs.current[p.id];
        if (ref && ref.offsetTop <= viewportMid) found = p.id;
      }
      setActive(found);
    }
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div className="fr-root">
      <header className="fr-topbar">
        <button className="fr-back" onClick={() => navigate("/")}>
          ← OH<span>/</span>Hub
        </button>
        <div className="fr-topbar-center">
          <span className="fr-topbar-eyebrow">// reference</span>
          <span className="fr-topbar-title">Function Index</span>
        </div>
        <span className="fr-topbar-count">{PROJECTS.length} projects</span>
      </header>

      <div className="fr-layout">
        <nav className="fr-nav">
          <div className="fr-search-wrap">
            <input
              className="fr-search"
              type="text"
              placeholder="Search…"
              value={search}
              onChange={e => setSearch(e.target.value)}
            />
            {search && (
              <button className="fr-search-clear" onClick={() => setSearch("")}>×</button>
            )}
          </div>

          <div className="fr-filter-row">
            <button
              className={`fr-sort-btn ${sortBy === "default" ? "fr-sort-btn--active" : ""}`}
              onClick={() => setSortBy("default")}
            >
              Default
            </button>
            <button
              className={`fr-sort-btn ${sortBy === "az" ? "fr-sort-btn--active" : ""}`}
              onClick={() => setSortBy("az")}
            >
              A → Z
            </button>
          </div>

          <div className="fr-tag-filter">
            <button
              className={`fr-tag-btn ${tagFilter === null ? "fr-tag-btn--active" : ""}`}
              onClick={() => setTagFilter(null)}
            >
              All
            </button>
            {ALL_TAGS.map(tag => (
              <button
                key={tag}
                className={`fr-tag-btn ${tagFilter === tag ? "fr-tag-btn--active" : ""}`}
                style={{ "--tag-color": TAG_COLORS[tag] } as React.CSSProperties}
                onClick={() => setTagFilter(tagFilter === tag ? null : tag)}
              >
                {tag}
              </button>
            ))}
          </div>

          <p className="fr-nav-label">
            {search || tagFilter ? `${filtered.length} result${filtered.length !== 1 ? "s" : ""}` : "Projects"}
          </p>
          {filtered.map((p) => (
            <button
              key={p.id}
              className={`fr-nav-item ${active === p.id ? "fr-nav-item--active" : ""}`}
              onClick={() => scrollTo(p.id)}
              style={{ "--tag-color": TAG_COLORS[p.tag] } as React.CSSProperties}
            >
              <span className="fr-nav-dot" />
              <span className="fr-nav-text">{p.label}</span>
              <span className="fr-nav-tag">{p.tag}</span>
            </button>
          ))}
        </nav>

        <main className="fr-content" ref={scrollRef}>
          {filtered.length === 0 ? (
            <div className="fr-empty">No results for "<strong>{search}</strong>"</div>
          ) : (
            filtered.map((project) => (
              <section
                key={project.id}
                className="fr-section"
                ref={(el) => { sectionRefs.current[project.id] = el; }}
              >
                <div className="fr-section-header">
                  <div className="fr-section-title-row">
                    <h2 className="fr-section-title">{project.label}</h2>
                    <span
                      className="fr-section-tag"
                      style={{ "--tag-color": TAG_COLORS[project.tag] } as React.CSSProperties}
                    >
                      {project.tag}
                    </span>
                    {project.route && (
                      <button
                        className="fr-open-btn"
                        onClick={() => navigate(project.route)}
                      >
                        Open project →
                      </button>
                    )}
                  </div>
                  <p className="fr-section-desc">{project.description}</p>
                </div>

                {project.tree && (
                  <div className="fr-tree-wrap">
                    <p className="fr-tree-label">// component tree</p>
                    <TreeView node={project.tree} />
                  </div>
                )}

                <div className="fr-fn-list">
                  {project.functions.map((fn) => {
                    const key = `${project.id}__${fn.name}`;
                    const isOpen = expandedFn === key;
                    return (
                      <div
                        key={fn.name}
                        className={`fr-fn-card ${isOpen ? "fr-fn-card--open" : ""}`}
                        onClick={() => toggleFn(key)}
                      >
                        <div className="fr-fn-summary">
                          <div className="fr-fn-name">{fn.name}</div>
                          <p className="fr-fn-desc">{fn.description}</p>
                          <span className="fr-fn-chevron">{isOpen ? "▲" : "▼"}</span>
                        </div>

                        {isOpen && (
                          <div className="fr-fn-detail">
                            <p className="fr-fn-detail-text">{fn.detail}</p>
                            <div className="fr-fn-meta">
                              <div className="fr-fn-meta-row">
                                <span className="fr-fn-meta-label">file</span>
                                <span className="fr-fn-meta-value">{fn.file}</span>
                              </div>
                              {fn.props && fn.props.length > 0 && (
                                <div className="fr-fn-meta-row fr-fn-meta-row--list">
                                  <span className="fr-fn-meta-label">props</span>
                                  <ul className="fr-fn-meta-list">
                                    {fn.props.map(p => <li key={p}>{p}</li>)}
                                  </ul>
                                </div>
                              )}
                              {fn.state && fn.state.length > 0 && (
                                <div className="fr-fn-meta-row fr-fn-meta-row--list">
                                  <span className="fr-fn-meta-label">state</span>
                                  <ul className="fr-fn-meta-list">
                                    {fn.state.map(s => <li key={s}>{s}</li>)}
                                  </ul>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {project.improvements.length > 0 && (
                  <div className="fr-improvements">
                    <p className="fr-improvements-label">// things to improve</p>
                    <ul className="fr-improvements-list">
                      {project.improvements.map((imp, i) => (
                        <li key={i} className="fr-improvements-item">
                          <span className="fr-improvements-bullet">→</span>
                          {imp}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {project.secretCodes && project.secretCodes.codes.length > 0 && (
                  <div className="fr-improvements fr-secret-codes">
                    <p className="fr-improvements-label">// secret codes</p>
                    <p className="fr-secret-where">{project.secretCodes.where}</p>
                    <ul className="fr-improvements-list">
                      {project.secretCodes.codes.map((c) => (
                        <li key={c.code} className="fr-improvements-item">
                          <code className="fr-secret-code">{c.code}</code>
                          <span>{c.unlocks}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </section>
            ))
          )}

          <div className="fr-footer">
            <span>// end of index</span>
          </div>
        </main>
      </div>
    </div>
  );
}
