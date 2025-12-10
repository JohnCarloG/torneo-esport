# Memory Bank: Torneo E-Sports SPA

This report details the current structure and status of the "Torneo di E-Sports a Eliminazione Diretta" project, based on the provided file system structure and the `CONSEGNA.md` document.

---

**I. Project Structure Overview:**

The project follows a typical full-stack architecture with a distinct backend and frontend.

*   **Backend (Node.js/Express)**
    *   **Main Application Files**: `backend/src/app.js`, `backend/src/server.js` - Standard entry points for a Node.js/Express application.
    *   **API Routes**: (`backend/src/api/routes/`)
        *   `authRoutes.js`: For authentication-related endpoints.
        *   `bracketRoutes.js`: For tournament bracket-related endpoints.
        *   `gameRoutes.js`: For video game management endpoints.
        *   `matchRoutes.js`: For tournament match management endpoints.
        *   `setupRoutes.js`: Potentially for initial setup or administrative configurations.
        *   `studentRoutes.js`: For student participant management endpoints.
        *   `teacherRoutes.js`: For teacher supervisor management endpoints.
        *   `teamRoutes.js`: For team management endpoints.
    *   **API Controllers**: (`backend/src/api/controllers/`)
        *   `authController.js`, `bracketController.js`, `gamesController.js`, `matchesController.js`, `setupController.js`, `studentsController.js`, `teachersController.js`, `teamsController.js` - These mirror the routes and are responsible for handling business logic and interacting with models.
    *   **API Models**: (`backend/src/api/models/`)
        *   `gameModel.js`, `matchModel.js`, `studentModel.js`, `teacherModel.js`, `teamModel.js` - Represent the data structures and likely interact with the database (MySQL as per `CONSEGNA.md`). An explicit `authModel` or `bracketModel` is not present, suggesting their logic might be integrated elsewhere or handled via existing models.
    *   **API Services**: (`backend/src/api/services/`)
        *   `db.js` - Dedicated file for database connection and potentially query utilities.
    *   **Middleware**: (`backend/src/api/middleware/`)
        *   `authMiddleware.js` - Crucial for protecting routes and handling authentication checks (e.g., JWT verification).

*   **Frontend (React)**
    *   **Main Application Files**: (`frontend/src/`)
        *   `App.js` - The root component of the React application.
        *   `index.js` - Entry point for rendering the React app.
    *   **Components**: (`frontend/src/components/`) - Modular UI elements.
        *   `auth/Login.js`: For administrator login interface.
        *   `bracket/TournamentBracket.js`: For displaying the tournament bracket.
        *   `games/GameForm.js`, `GameList.js`: For creating/editing and listing video games.
        *   `layout/Header.js`, `Navbar.js`: For consistent application layout and navigation.
        *   `matches/MatchForm.js`, `MatchList.js`: For planning/managing and listing matches.
        *   `students/StudentForm.js`, `StudentList.js`: For adding/editing and listing students.
        *   `teachers/TeacherForm.js`, `TeacherList.js`: For adding/editing and listing teachers.
        *   `teams/TeamForm.js`, `TeamList.js`: For creating/editing and listing teams.
    *   **Views (Main Pages)**: (`frontend/src/views/`)
        *   `Dashboard.js`: Likely the main overview page, possibly integrating the bracket.
        *   `Games.js`, `Matches.js`, `Students.js`, `Teachers.js`, `Teams.js`: Pages dedicated to managing each respective entity.
    *   **Services**: (`frontend/src/services/`)
        *   `api.js`: General utility for making API calls to the backend.
        *   `authService.js`: Specific service for handling authentication-related client-side logic (e.g., token storage, login/logout functions).
    *   **Styling**: (`frontend/src/`)
        *   `App.css`, `index.css` - Global or app-level styling.
        *   `components/forms.css` - Specific styling for forms.

---

**II. Alignment with `CONSEGNA.md` Functional Requirements:**

Based on the file structure, there's a strong indication that most of the core functional requirements from `CONSEGNA.md` are being addressed at a structural level.

*   **2.1 Autenticazione Amministratori**: Covered by `authRoutes`, `authController`, `authMiddleware` (backend) and `Login.js`, `authService.js` (frontend).
*   **2.2 Gestione Videogiochi**: Covered by `gameRoutes`, `gamesController`, `gameModel` (backend) and `GameForm.js`, `GameList.js`, `Games.js` (frontend).
*   **2.3 Gestione Studenti Partecipanti**: Covered by `studentRoutes`, `studentsController`, `studentModel` (backend) and `StudentForm.js`, `StudentList.js`, `Students.js` (frontend).
*   **2.4 Gestione Squadre**: Covered by `teamRoutes`, `teamsController`, `teamModel` (backend) and `TeamForm.js`, `TeamList.js`, `Teams.js` (frontend).
*   **2.5 Gestione Docenti Supervisori**: Covered by `teacherRoutes`, `teachersController`, `teacherModel` (backend) and `TeacherForm.js`, `TeacherList.js`, `Teachers.js` (frontend).
*   **2.6 Gestione Partite del Torneo**:
    *   **Pianificazione**: `matchRoutes`, `matchesController`, `matchModel` (backend) and `MatchForm.js`, `MatchList.js`, `Matches.js` (frontend) are in place. The complexity of round/game/team selection and supervisor assignment would be handled within these.
    *   **Gestione dei Risultati**: Falls under `matchesController` and `MatchForm.js`/`MatchList.js`.
    *   **Visualizzazione Tabellone**: `bracketRoutes`, `bracketController` (backend) and `TournamentBracket.js`, `Dashboard.js` (frontend) directly support this.
*   **2.7 Collegamenti Tra Partite**: This logic would primarily reside within `matchController` and `bracketController` on the backend, affecting `matchModel` and potentially `bracketModel` logic. On the frontend, `TournamentBracket.js` would need to display this navigation, and `MatchForm.js` might allow specifying source matches. The presence of these files suggests the foundation is there.

---

**III. API Endpoint Mapping (Based on `CONSEGNA.md` and existing route files):**

The following API endpoints are expected based on the `CONSEGNA.md` and the presence of corresponding route files in `backend/src/api/routes/`. The exact implementation and functionality of these endpoints need to be verified by inspecting the respective controller and route files.

*   **Videogiochi (Games)** -> Mapped to `gameRoutes.js`
    *   `GET /games`
    *   `POST /games`
    *   `GET /games/{id}`
    *   `PUT /games/{id}`
    *   `DELETE /games/{id}`

*   **Studenti (Students)** -> Mapped to `studentRoutes.js`
    *   `GET /students`
    *   `POST /students`
    *   `PUT /students/{cf}`
    *   `DELETE /students/{cf}`

*   **Squadre (Teams)** -> Mapped to `teamRoutes.js`
    *   `GET /teams`
    *   `POST /teams`
    *   `GET /teams/{id}`
    *   `PUT /teams/{id}`
    *   `DELETE /teams/{id}`

*   **Docenti (Teachers)** -> Mapped to `teacherRoutes.js`
    *   `GET /teachers`
    *   `POST /teachers`
    *   `PUT /teachers/{id}`
    *   `DELETE /teachers/{id}`

*   **Partite (Matches)** -> Mapped to `matchRoutes.js`
    *   `GET /matches`
    *   `POST /matches`
    *   `GET /matches/{id}`
    *   `PUT /matches/{id}`
    *   `DELETE /matches/{id}`

*   **Tabellone (Bracket)** -> Mapped to `bracketRoutes.js`
    *   `GET /bracket/{game_id}`

*   **Autenticazione (Authentication)** -> Mapped to `authRoutes.js`
    *   `POST /auth/login`
    *   `POST /auth/logout`

*   **Additional Route File**:
    *   `setupRoutes.js`: This route file is present but not explicitly detailed in the `CONSEGNA.md`'s API section. It suggests additional administrative or setup endpoints.

---

**IV. Technical & Usability Requirements Assessment:**

*   **Technical Stack**:
    *   `CONSEGNA.md` specifies **Frontend choice (React is used)** and **Backend Flask**.
    *   **Actual**: Frontend is React (confirmed by `package.json` in `frontend` and `.js` extensions of components/views). Backend is **Node.js with Express.js** (confirmed by `package.json` in `backend` and overall file structure, e.g., `app.js`, `server.js`). This is a **deviation** from the `CONSEGNA.md` which specified Flask for the backend.
*   **Security**: The presence of `authMiddleware.js` on the backend and `authService.js` on the frontend, along with specific routes for login/logout, indicates that token-based authentication and route protection are likely implemented or planned.
*   **Usability**:
    *   **Menu Navigazione Chiaro**: `layout/Navbar.js` and `layout/Header.js` are in place, supporting clear navigation. The `views` structure (e.g., `Games.js`, `Students.js`) aligns with the requested menu items.
    *   **Tabelle filtrabili e ordinabili**: `GameList.js`, `StudentList.js`, etc., will likely implement this.
    *   **Moduli con messaggi di validazione immediati**: `GameForm.js`, `StudentForm.js`, etc., are the places where client-side validation and feedback would be implemented. The `forms.css` suggests dedicated styling.
    *   **Componenti di selezione**: These would be part of the `*Form.js` components.
    *   **Visualizzazioni grafiche intuitive per tabellone e round**: `TournamentBracket.js` is specifically for this.

---

**V. Identified Gaps and Deviations from `CONSEGNA.md` (Remaining Implementation / Verification Tasks):**

This section outlines what is still missing or needs further implementation/verification compared to the `CONSEGNA.md` requirements.

1.  **Backend Technology Alignment (Deviation)**:
    *   **Context**: `CONSEGNA.md` explicitly states "Flask per quanto riguarda il backend", but the current project uses Node.js/Express.
    *   **Action Required**: If Flask is a strict requirement, the backend needs re-implementation. If Node.js/Express is an acceptable alternative, this point remains a documented deviation.

2.  **Detailed Implementation and Verification of Complex Functional Logic**:
    *   **Team Creation Constraints**:
        *   **Status**: Backend implementation for unique team name per game, one student per team per game, and number of players matching game requirements has been added to `teamsController.js` (`createTeam` and `updateTeam` functions) and `teamModel.js` (new helper methods). The `gameModel.js` has also been updated to include `NumGiocatoriPerSquadra`. Frontend `TeamForm.js` has been updated to include game selection, captain selection, multi-select for student members, and client-side validation for player count and captain validity.
        *   **Action (Frontend)**: Done (Backend remains authoritative for final check on uniqueness constraints).
        *   **Action (Database Schema - CRITICAL)**: **The following database schema changes are REQUIRED for the implemented backend logic to function correctly:**
            *   **Add `NumGiocatoriPerSquadra` to `GIOCO` table:**
                ```sql
                ALTER TABLE GIOCO
                ADD COLUMN NumGiocatoriPerSquadra INT NOT NULL DEFAULT 1; -- Or appropriate default
                ```
            *   **Create `PARTECIPAZIONE_SQUADRA` table (for team-student many-to-many relationship):**
                ```sql
                CREATE TABLE PARTECIPAZIONE_SQUADRA (
                    ID_SQUADRA INT NOT NULL,
                    ID_STUDENTE INT NOT NULL,
                    PRIMARY KEY (ID_SQUADRA, ID_STUDENTE),
                    FOREIGN KEY (ID_SQUADRA) REFERENCES SQUADRA(ID) ON DELETE CASCADE,
                    FOREIGN KEY (ID_STUDENTE) REFERENCES STUDENTE(ID) ON DELETE CASCADE
                );
                ```
    *   **Match Result Management & Bracket Consistency**:
        *   **Status**: Backend implementation for determining winner based on scores, validating scores, preventing incoherent winners, updating match data (including new `IDVINCITORE`, `Round`, `IDPARTITAPRECEDENTE1`, `IDPARTITAPRECEDENTE2` fields), and propagating winners to successor matches in the bracket has been added to `matchesController.js` (`updateMatch` function) and `matchModel.js` (updated `create`, `update`, `getAll`, `findById`, and new `findSuccessorMatch`, `updateSuccessorMatchParticipant` functions).
        *   **Action (Frontend)**: Implement UI in `MatchForm.js` for inputting scores and selecting round/previous matches. (This was done under Match Linking and Bracket Navigation -> MatchForm.js)
        *   **Action (Bracket Consistency Logic)**: None (Backend propagation is implemented).
        *   **Action (Database Schema - CRITICAL)**: **The following database schema changes are REQUIRED for the implemented backend logic to function correctly:**
            *   **Add fields to `PARTITA` table:**
                ```sql
                ALTER TABLE PARTITA
                ADD COLUMN IDVINCITORE INT NULL,
                ADD COLUMN Round VARCHAR(50) NULL,
                ADD COLUMN IDPARTITAPRECEDENTE1 INT NULL,
                ADD COLUMN IDPARTITAPRECEDENTE2 INT NULL;
                ```
            *   **Add Foreign Key for `IDVINCITORE`:**
                ```sql
                ALTER TABLE PARTITA
                ADD CONSTRAINT fk_vincitore
                FOREIGN KEY (IDVINCITORE) REFERENCES SQUADRA(ID) ON DELETE SET NULL;
                ```
            *   **(Optional) Add Foreign Keys for `IDPARTITAPRECEDENTE1` and `IDPARTITAPRECEDENTE2` (if `PARTITA.ID` is the target):**
                ```sql
                -- ALTER TABLE PARTITA
                -- ADD CONSTRAINT fk_precedente1
                -- FOREIGN KEY (IDPARTITAPRECEDENTE1) REFERENCES PARTITA(ID) ON DELETE SET NULL;

                -- ALTER TABLE PARTITA
                -- ADD CONSTRAINT fk_precedente2
                -- FOREIGN KEY (IDPARTITAPRECEDENTE2) REFERENCES PARTITA(ID) ON DELETE SET NULL;
                ```
    *   **Deletion Constraints**:
        *   **Status**:
            *   Backend implementation for "Delete game only if no connected teams" added to `gamesController.js` (using `teamModel.findTeamsByGameId`).
            *   Backend implementation for "Delete student only if not participating as player or commentator" added to `studentsController.js` (using `studentModel.isParticipatingInTeams` and `studentModel.isCommentatorInMatches`).
            *   Backend implementation for "Delete team only if not yet inserted in matches" added to `teamsController.js` (using `matchModel.hasMatches`).
            *   Backend implementation for "Delete teacher only if not assigned to recorded matches" added to `teachersController.js` (using `matchModel.hasMatchesAsTeacher`).
        *   **Action (Remaining)**: None for backend. Frontend implications may exist.
    *   **Student Commentator Assignment**:
        *   **Status**: Backend functionality for assigning an optional student commentator is implemented in `matchesController.js` and `matchModel.js` (using `IDSTUDENTECOMMENTATORE`). Frontend functionality is implemented in `MatchForm.js` (fetching students, adding a select input, and including it in the payload).
        *   **Action (Remaining)**: None.
    *   **Match Linking and Bracket Navigation**:
        *   **Status**:
            *   Frontend `api.js` updated to fetch matches with optional `gameId` and `round` filters, and includes `getBracketByGameId`.
            *   Backend `matchesController.js` `getAllMatches` updated to accept and pass `gameId` and `round` query parameters.
            *   Backend `matchModel.js` `getAll` updated to filter matches by `gameId` and `round`.
            *   Frontend `MatchForm.js` updated to include UI for `Round`, `IDPARTITAPRECEDENTE1`, `IDPARTITAPRECEDENTE2`, dynamically fetching previous matches based on selected game and round, and submitting these values.
            *   Backend `bracketController.js` `getBracketByGameId` implemented to fetch and organize matches by round for a given game ID.
            *   Frontend `TournamentBracket.js` implemented to fetch and display the bracket data with game selection and match details.
            *   `TournamentBracket.css` created for styling.
        *   **Action (Remaining)**: None for core bracket display and linking. Further navigation (e.g., "Navigating forwards and backward through a team's path") might require additional dedicated UI/logic, but the foundational display is there.

3.  **Authentication/Authorization Completeness (Verification Needed)**:
    *   **Status**:
        *   `authMiddleware.js` implemented (JWT token validation).
        *   `backend/.env` created for `JWT_SECRET`.
        *   `authController.js` updated to use `bcrypt.compare` for password validation and to correctly sign JWTs.
        *   `authMiddleware` applied to `bracketRoutes.js`, `gameRoutes.js`, `matchRoutes.js`, `setupRoutes.js`, `studentRoutes.js`, `teacherRoutes.js`, `teamRoutes.js`.
        *   `frontend/src/services/authService.js` implemented (login, logout, getCurrentUser, getAuthToken).
        *   `frontend/src/components/auth/Login.js` implemented for user login and redirection.
        *   `frontend/src/App.js` modified for authentication state management and basic frontend route protection via `ProtectedRoute`.
        *   `frontend/src/components/layout/Navbar.js` updated for conditional Login/Logout display and logout functionality.
    *   **Action (Remaining)**:
        *   Verify functional completeness and robustness of security mechanisms (e.g., role-based authorization if required, token expiration/refresh beyond basic check).
        *   Ensure error handling for authentication failures is user-friendly. (Partially addressed by global API error handling in `api.js`).
        *   Ensure `jwt-decode` is installed in the frontend project (`npm install jwt-decode`).

4.  **Frontend Usability Features (Verification Needed)**:
    *   **Status**: Client-side form validation for "Team Creation Constraints" implemented in `TeamForm.js` (including required fields, player count, captain validity). Filterable and sortable tables partially implemented for `Games.js`. Server error handling via API interceptor implemented.
    *   **Action**: Verify the implementation of:
        *   Filterable and sortable tables (`*List.js` components). (Further implementation/verification needed across other lists).
        *   Clear, immediate validation messages on *all* forms (`*Form.js` components).
        *   Effective selection components (dropdowns, searchboxes) for long lists.
        *   Responsive interface (general frontend implementation).
        *   Server error handling with clear messages displayed on the client. (Further refinement needed for specific error messages).

5.  **Documentation & Delivery Requirements**:
    *   **Status**: SQL script for test data (`test_data.sql`) has been generated and placed in the project root.
    *   **Action**: Prepare the required documentation (architecture, API list, auth flow, screenshots), as specified in point 7 of `CONSEGNA.md`.

6.  **Missing Explicit Models (Structural Observation)**:
    *   **Context**: No explicit `authModel.js` or `bracketModel.js` files are present.
    *   **Note**: While not necessarily a "missing" feature if their logic is handled effectively within controllers or derived from existing models, this is a structural observation. The `CONSEGNA.md` mentions that user tables and auth logic are external to the student-designed model, implying an `authModel` might not be expected within the student's project scope.