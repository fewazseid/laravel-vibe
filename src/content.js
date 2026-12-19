export const milestones = [
  { id: "http", stage: "Foundations", label: "I can explain a request, a response, and common status codes." },
  { id: "php", stage: "Foundations", label: "I write typed PHP and can follow a Composer stack trace." },
  { id: "sql", stage: "Foundations", label: "I can SELECT, INSERT, and JOIN without an ORM." },
  { id: "git", stage: "Foundations", label: "I branch, commit, and read a diff before I accept it." },
  { id: "crud", stage: "Junior", label: "I shipped a Laravel CRUD with migrations, models, and Blade or a starter UI." },
  { id: "relations", stage: "Junior", label: "I can model one-to-many and many-to-many and migrate them." },
  { id: "auth", stage: "Junior", label: "A starter kit logs users in and protects a private area." },
  { id: "validation", stage: "Junior", label: "Form requests validate input and the UI shows errors." },
  { id: "policy", stage: "Junior", label: "A policy stops one user from editing another user's record." },
  { id: "test", stage: "Junior", label: "A Pest feature test covers guest vs owner." },
  { id: "queue", stage: "Independent", label: "A queued job runs locally and I have seen a failure land in failed_jobs." },
  { id: "mail", stage: "Independent", label: "A real flow sends mail or a notification." },
  { id: "stack", stage: "Independent", label: "I shipped a non-trivial Livewire or Inertia screen, not only a tutorial clone." },
  { id: "nplus1", stage: "Independent", label: "I can spot an N+1 and fix it with eager loading." },
  { id: "staging", stage: "Independent", label: "The app is on a staging host with HTTPS, not only my laptop." },
  { id: "ci", stage: "Mid", label: "CI runs Pint and Pest on every push." },
  { id: "redis", stage: "Mid", label: "Staging uses Redis for cache or queues." },
  { id: "schedule", stage: "Mid", label: "The scheduler runs a command on the server." },
  { id: "api", stage: "Mid", label: "I can defend Sanctum SPA auth vs token auth for my app." },
  { id: "logs", stage: "Mid", label: "I have diagnosed a real bug from logs, Telescope, or Pail." },
  { id: "deploy", stage: "Senior stretch", label: "Deploys restart workers and do not use migrate:fresh." },
  { id: "expand", stage: "Senior stretch", label: "I plan risky migrations as expand, then migrate, then contract." },
  { id: "observe", stage: "Senior stretch", label: "Errors and slow queries have a place I actually check." },
  { id: "review", stage: "Senior stretch", label: "I review AI or teammate diffs for auth, data loss, and queries." },
  { id: "adr", stage: "Senior stretch", label: "A short decision note explains a stack or architecture choice." },
];

export const quiz = [
  {
    q: "How comfortable is plain PHP and SQL without Laravel?",
    options: [
      { label: "I am still learning variables, arrays, and SELECT.", score: 0 },
      { label: "I can write functions, classes, and simple JOINs.", score: 1 },
      { label: "I am fluent and use the ORM by choice, not necessity.", score: 2 },
      { label: "I design schemas, indexes, and transactions on purpose.", score: 3 },
    ],
  },
  {
    q: "What have you shipped in Laravel?",
    options: [
      { label: "Nothing yet, or only the welcome page.", score: 0 },
      { label: "A CRUD with validation.", score: 1 },
      { label: "Auth, policies, and at least one background job.", score: 2 },
      { label: "A production app I operate: deploys, queues, incidents.", score: 3 },
    ],
  },
  {
    q: "How do you treat tests?",
    options: [
      { label: "I have not written any.", score: 0 },
      { label: "I copied a few feature tests.", score: 1 },
      { label: "New behavior usually gets a Pest test.", score: 2 },
      { label: "I use tests to design features and gate deploys.", score: 3 },
    ],
  },
  {
    q: "Livewire or Inertia?",
    options: [
      { label: "I have not chosen or built either.", score: 0 },
      { label: "I followed a starter kit and tweaked a page.", score: 1 },
      { label: "I can build forms, auth-aware screens, and loading states.", score: 2 },
      { label: "I know the failure modes and when the other stack is better.", score: 3 },
    ],
  },
  {
    q: "What happens after you merge?",
    options: [
      { label: "I only run php artisan serve.", score: 0 },
      { label: "I deployed once and hoped.", score: 1 },
      { label: "Staging has HTTPS, workers, and a scheduler.", score: 2 },
      { label: "I can roll forward safely and explain a rollback.", score: 3 },
    ],
  },
  {
    q: "How do you use AI while coding?",
    options: [
      { label: "I paste a huge prompt and accept the result.", score: 0 },
      { label: "I ask for features, then skim the diff.", score: 1 },
      { label: "I spec a slice, require tests, and review auth and queries.", score: 2 },
      { label: "I set project rules, review like a lead, and keep the architecture boring.", score: 3 },
    ],
  },
];

export function bandFor(score) {
  if (score <= 4) {
    return {
      title: "Start at Foundations",
      text: "Stay on PHP, HTTP, SQL, and Git until a small Laravel CRUD feels unsurprising. Use the first-weekend plan, then the junior phase.",
      href: "#foundations",
    };
  }
  if (score <= 9) {
    return {
      title: "Junior path",
      text: "You can build screens. The gap is authorization, tests, and one real deploy. Finish the junior exit criteria before adding packages.",
      href: "#roadmap",
    };
  }
  if (score <= 14) {
    return {
      title: "Independent → mid",
      text: "Pick Livewire or Inertia and go deep. Add queues, CI, and a staging box. Breadth of package names matters less than operating one app.",
      href: "#livewire",
    };
  }
  return {
    title: "Senior stretch",
    text: "Spend your time on data safety, performance evidence, operability, and review. Teach the path you already walked.",
    href: "#senior",
  };
}

export const sections = [
  {
    id: "start",
    group: "Learn",
    title: "Start here",
    tags: ["path"],
    html: `
      <div class="hero">
        <div>
          <p class="kicker">Field guide</p>
          <h1>Laravel, from zero to the person who ships it.</h1>
          <p class="lede">Vibe coding means you build with an AI pair, fast. It does not mean you skip the map. This site is the map: foundations, a junior-to-senior path, Livewire and Inertia, and how to put the app on a server without gambling.</p>
        </div>
        <div class="hero-card">
          <strong>Use it this way</strong>
          <ol>
            <li>Take the 2-minute placement check at the bottom.</li>
            <li>Tick milestones. They stay in this browser.</li>
            <li>Build the project ladder. Read docs when a page sends you there.</li>
            <li>Treat every AI diff as a junior pull request.</li>
          </ol>
        </div>
      </div>
      <div class="panel">
        <h3>What “done” means for a feature</h3>
        <ul>
          <li>The actor is authenticated and authorized. Guests and other users get the right refusal.</li>
          <li>Input is validated. The UI shows field errors.</li>
          <li>A feature test locks the behavior.</li>
          <li>Lists do not hide an N+1 query.</li>
          <li>Empty, loading, and failure states exist.</li>
          <li>Pint has formatted the PHP you touched.</li>
          <li>Secrets stayed out of git.</li>
        </ul>
        <div class="callout"><strong>Version target.</strong> Learn current Laravel (12, and 13 if that is what <code>php artisan --version</code> prints). Prefer PHP 8.3 or newer. Command names move. When a flag fails, trust the official docs and <code>php artisan list</code> over a blog from 2022.</div>
      </div>
    `,
  },
  {
    id: "vibe",
    group: "Learn",
    title: "Vibe coding",
    tags: ["path", "playbook"],
    html: `
      <p class="kicker">Mindset</p>
      <h2>AI writes drafts. You own production.</h2>
      <p class="lede">A vibe coder stays in flow: short specs, small slices, tools that run the checks. The craft is knowing what to ask for and what to reject.</p>
      <div class="grid-2">
        <article class="card">
          <h3>Do this</h3>
          <ul>
            <li>Describe users, routes, tables, and out-of-scope in half a page.</li>
            <li>Ask for the test list before the implementation.</li>
            <li>Generate one vertical slice: migration, model, request, policy, UI, test.</li>
            <li>Run the app and the tests yourself.</li>
            <li>Commit when the slice is green.</li>
          </ul>
        </article>
        <article class="card">
          <h3>Stop when you see this</h3>
          <ul>
            <li>A new architecture folder for a todo app.</li>
            <li><code>env()</code> called outside config files.</li>
            <li>A controller with no <code>authorize</code> and <code>$request->all()</code>.</li>
            <li>Queries inside Blade loops.</li>
            <li>Commented-out tests, or tests that do not hit the route.</li>
            <li><code>migrate:fresh</code> suggested for a shared database.</li>
          </ul>
        </article>
      </div>
      <div class="callout warn"><strong>Speed without a map is rework.</strong> If you cannot explain the request lifecycle, Livewire actions and Inertia props will feel like magic that breaks on Tuesdays. Learn the lifecycle once. Then go fast.</div>
    `,
  },
  {
    id: "foundations",
    group: "Learn",
    title: "Foundations",
    tags: ["path"],
    html: `
      <p class="kicker">Phase 0 · about 30–50 hours</p>
      <h2>PHP, the web, SQL, and a machine that runs Laravel.</h2>
      <p>You can start Laravel in week one, but do not outsource these. When an exception hits, this layer is what you read.</p>
      <h3>PHP you actually need</h3>
      <ul>
        <li>Types, return types, <code>nullable</code>, enums, <code>match</code>, arrow functions.</li>
        <li>Classes, constructors, visibility, interfaces. Namespaces match folders.</li>
        <li>Composer: <code>require</code>, autoload, reading <code>vendor/</code> only to understand a stack trace.</li>
        <li>Errors vs exceptions. Read the frame at the top of <em>your</em> code, not only the framework frame.</li>
      </ul>
      <h3>HTTP</h3>
      <p>A browser sends a verb and a path. Laravel picks a route. Middleware runs. A controller or Livewire component builds a response. Status codes you should feel in your bones: 200, 201, 204, 301/302, 401, 403, 404, 419, 422, 429, 500.</p>
      <p><strong>419</strong> on Laravel almost always means the session or CSRF token is wrong. <strong>422</strong> means validation failed. <strong>403</strong> means the policy said no. <strong>401</strong> means nobody is logged in.</p>
      <h3>SQL before Eloquent</h3>
      <ul>
        <li>Tables, primary keys, foreign keys, unique indexes, null vs empty string.</li>
        <li><code>SELECT</code>, <code>WHERE</code>, <code>JOIN</code>, <code>GROUP BY</code>, <code>ORDER BY</code>, <code>LIMIT</code>.</li>
        <li>Transactions: several writes that must all succeed or all vanish.</li>
        <li>An index is how a big table stays fast. A foreign key is how the database protects you from orphan rows.</li>
      </ul>
      <h3>Windows setup that stays out of the way</h3>
      <div class="grid-2">
        <article class="card">
          <h3>Laravel Herd</h3>
          <p>Best default on your machine. Herd gives you PHP, Nginx, a site per folder, and pretty local domains. Install Node separately for Vite. Add Composer if Herd did not put it on your PATH, then confirm <code>php -v</code>, <code>composer -V</code>, and <code>node -v</code>.</p>
        </article>
        <article class="card">
          <h3>Laravel Sail</h3>
          <p>Use Docker when you want the same services as a team: MySQL or Postgres, Redis, Mailpit. Sail is slower to start and clearer to share. Do not run Herd and Sail against the same project ports without knowing which one answered.</p>
        </article>
      </div>
      <p>Also install Git, Cursor, and a database app (TablePlus, HeidiSQL, or Adminer). Point Cursor at the project and keep a terminal in the project root.</p>
      <h3>First weekend</h3>
      <ol>
        <li><strong>Friday.</strong> <code>laravel new inbox</code>. Accept the interactive starter prompts. Pick Pest. Open the site. Change the welcome text. Commit.</li>
        <li><strong>Saturday morning.</strong> Make a <code>notes</code> table: title, body, user later. Model, factory, a list page.</li>
        <li><strong>Saturday afternoon.</strong> Create and delete with validation errors visible.</li>
        <li><strong>Sunday.</strong> Add the auth starter if you skipped it. A note belongs to a user. A policy blocks strangers. One Pest test. Deploy is next week, not this hour.</li>
      </ol>
      <div class="code">
        <div class="code-bar"><span>Terminal</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>laravel new inbox
cd inbox
php artisan make:model Note --migration --factory
php artisan test
vendor/bin/pint --dirty</code></pre>
      </div>
      <p class="muted">The installer asks about the kit, database, and tests. If you already know you want Livewire, Vue, or React, say so there. Flags exist, and they change; the prompt is the stable interface.</p>
    `,
  },
  {
    id: "roadmap",
    group: "Learn",
    title: "Roadmap",
    tags: ["path"],
    html: `
      <p class="kicker">Junior → senior</p>
      <h2>Five phases. Exit only when the criteria are true.</h2>
      <p>Hours are focused practice, not calendar guilt. A working junior is someone who ships a safe CRUD. A mid-level dev operates queues, tests, and a server. Senior is judgment under production load.</p>
      <article class="phase">
        <header><h3>0 · Foundations</h3><span class="hours">30–50h</span></header>
        <p><span class="tag">Exit</span> You can explain a request, write a typed PHP class, join two tables, and commit a diff you actually read.</p>
      </article>
      <article class="phase">
        <header><h3>1 · Junior</h3><span class="hours">60–90h</span></header>
        <p>Routing, Blade or starter UI, Eloquent CRUD, validation, auth, policies, factories, one happy-path feature test. You use Artisan instead of hand-rolling files.</p>
        <p><span class="tag">Exit</span> Another person can register, create a private record, and fail to edit yours. Tests prove it. You can draw the tables.</p>
      </article>
      <article class="phase">
        <header><h3>2 · Independent</h3><span class="hours">80–120h</span></header>
        <p>Pick <strong>one</strong> product UI: Livewire or Inertia. Add mail, a queued job, file storage, eager loading, and a staging deploy with HTTPS. Read the log when it breaks.</p>
        <p><span class="tag">Exit</span> A small app survives a refresh, a failed job, and a server. You can demo it on a URL that is not localhost.</p>
      </article>
      <article class="phase">
        <header><h3>3 · Mid-level</h3><span class="hours">one serious product</span></header>
        <p>Form requests and policies are boring habit. Redis, the scheduler, rate limits, CI, and a decision about API auth. You structure code by feature without inventing a framework. You might add Filament for admin, Reverb for realtime, or Scout for search, because a feature needs them.</p>
        <p><span class="tag">Exit</span> You can take a vague ticket, slice it, ship it behind tests, and watch it in staging. You review other people's code for security and queries.</p>
      </article>
      <article class="phase">
        <header><h3>4 · Senior</h3><span class="hours">a body of production work</span></header>
        <p>You protect data during deploys, explain performance with measurements, design tenancy or integrations without drama, and make the team faster. You still write simple Laravel. You just know when simple stops being enough.</p>
        <p><span class="tag">Exit</span> You have owned an incident, a risky migration, and a roadmap decision someone else could follow.</p>
      </article>
      <div class="callout"><strong>Order is the hack.</strong> Auth and policies before Inertia animations. One deploy before Octane. Tests before a second package. Livewire <em>or</em> Inertia for the product UI. Filament beside either is fine later. Two product UIs on day one is how projects stall.</div>
    `,
  },
  {
    id: "core",
    group: "Build",
    title: "Laravel core",
    tags: ["path"],
    html: `
      <p class="kicker">The spine</p>
      <h2>Everything else hangs off this request path.</h2>
      <p>HTTP request → global middleware → route middleware → controller or component → response. Configuration lives in <code>config/</code>. Environment overrides live in <code>.env</code>, and code reads them through <code>config()</code>.</p>
      <h3>Where files go</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Path</th><th>Why it exists</th></tr></thead>
          <tbody>
            <tr><td><code>routes/web.php</code></td><td>Browser routes, sessions, CSRF.</td></tr>
            <tr><td><code>routes/console.php</code></td><td>Artisan commands and schedule entries in modern apps.</td></tr>
            <tr><td><code>bootstrap/app.php</code></td><td>Routing, middleware, exception hooks.</td></tr>
            <tr><td><code>app/Models</code></td><td>Eloquent models, casts, relationships.</td></tr>
            <tr><td><code>app/Http/Controllers</code></td><td>Thin coordinators. They authorize, validate, and delegate.</td></tr>
            <tr><td><code>app/Http/Requests</code></td><td>Form requests: rules and authorization for HTTP input.</td></tr>
            <tr><td><code>app/Policies</code></td><td>Who may view, update, or delete a model.</td></tr>
            <tr><td><code>resources/views</code></td><td>Blade. Livewire views live here too.</td></tr>
            <tr><td><code>resources/js</code></td><td>Vite, and Inertia pages if you chose that kit.</td></tr>
            <tr><td><code>database/migrations</code></td><td>Schema history. Never edit a migration that already ran in production. Add a new one.</td></tr>
            <tr><td><code>tests/Feature</code></td><td>HTTP and component behavior.</td></tr>
          </tbody>
        </table>
      </div>
      <h3>A resource you can explain</h3>
      <div class="code">
        <div class="code-bar"><span>routes/web.php</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>Route::middleware('auth')->group(function () {
    Route::get('/notes', [NoteController::class, 'index'])->name('notes.index');
    Route::post('/notes', [NoteController::class, 'store'])->name('notes.store');
    Route::patch('/notes/{note}', [NoteController::class, 'update'])->name('notes.update');
    Route::delete('/notes/{note}', [NoteController::class, 'destroy'])->name('notes.destroy');
});</code></pre>
      </div>
      <div class="code">
        <div class="code-bar"><span>app/Http/Controllers/NoteController.php</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>public function update(UpdateNoteRequest $request, Note $note)
{
    $this->authorize('update', $note);
    $note->update($request->validated());

    return redirect()->route('notes.index');
}</code></pre>
      </div>
      <h3>Validation and mass assignment</h3>
      <p>A form request <code>rules()</code> method returns the allowed shape. Controllers persist <code>$request->validated()</code>, never <code>$request->all()</code>. Models declare <code>$fillable</code> or a guarded empty array only when every assignment is already vetted. Cast dates, booleans, and enums in the model <code>casts()</code> method.</p>
      <h3>Authorization</h3>
      <p>Gates are app-wide abilities (<code>access-admin</code>). Policies are per model. Call <code>$this->authorize('update', $note)</code> in controllers and again inside Livewire actions. Inertia screens still authorize on the server. Hiding a button is not security.</p>
      <div class="code">
        <div class="code-bar"><span>app/Policies/NotePolicy.php</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>public function update(User $user, Note $note): bool
{
    return $user->id === $note->user_id;
}</code></pre>
      </div>
      <h3>Artisan you will actually type</h3>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Command</th><th>Use</th></tr></thead>
          <tbody>
            <tr><td><code>php artisan make:model Note -mf</code></td><td>Model, migration, factory.</td></tr>
            <tr><td><code>php artisan make:request UpdateNoteRequest</code></td><td>Validation object.</td></tr>
            <tr><td><code>php artisan make:policy NotePolicy --model=Note</code></td><td>Authorization.</td></tr>
            <tr><td><code>php artisan make:test NoteTest --pest</code></td><td>Feature test. Drop <code>--pest</code> if Pest is already the default.</td></tr>
            <tr><td><code>php artisan make:job SendDigest</code></td><td>Queued work.</td></tr>
            <tr><td><code>php artisan migrate</code></td><td>Apply new migrations.</td></tr>
            <tr><td><code>php artisan db:seed</code></td><td>Local sample data only.</td></tr>
            <tr><td><code>php artisan tinker</code></td><td>Poke models in a REPL.</td></tr>
            <tr><td><code>php artisan pail</code></td><td>Tail logs while you click around.</td></tr>
            <tr><td><code>php artisan route:list</code></td><td>See what you exposed.</td></tr>
            <tr><td><code>vendor/bin/pint --dirty</code></td><td>Format changed PHP.</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Config cache trap</h3>
      <p>After <code>php artisan config:cache</code> or <code>optimize</code>, <code>env()</code> outside config files returns null. Read <code>config('app.url')</code> in application code. Put new env keys into a config file and into <code>.env.example</code> with a fake value.</p>
      <h3>Service container, without theater</h3>
      <p>Laravel builds your controllers and jobs by type-hint. When a class needs an interface, bind the interface in <code>AppServiceProvider</code>. That is the container. You do not need a repository for every model. Reach for a dedicated action class when a controller method grows past a screenful or the same write happens from a job and a controller.</p>
    `,
  },
  {
    id: "eloquent",
    group: "Build",
    title: "Data and Eloquent",
    tags: ["path"],
    html: `
      <p class="kicker">The database is the product</p>
      <h2>Model the nouns before you paint the screen.</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Relationship</th><th>Example</th><th>You need</th></tr></thead>
          <tbody>
            <tr><td>belongsTo / hasMany</td><td>User has many notes</td><td><code>user_id</code> on notes, indexed, foreign key.</td></tr>
            <tr><td>hasOne</td><td>User has one profile</td><td>Unique <code>user_id</code> on profiles.</td></tr>
            <tr><td>belongsToMany</td><td>Posts and tags</td><td>A pivot table with a unique pair.</td></tr>
            <tr><td>hasManyThrough</td><td>Country → users → posts</td><td>Rare. Prefer it when the middle model is real.</td></tr>
            <tr><td>morphs</td><td>Comments on posts and videos</td><td>Powerful and easy to misuse. Start with concrete FKs.</td></tr>
          </tbody>
        </table>
      </div>
      <div class="code">
        <div class="code-bar"><span>app/Models/Note.php</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>class Note extends Model
{
    protected $fillable = ['title', 'body', 'user_id'];

    protected function casts(): array
    {
        return ['pinned' => 'boolean'];
    }

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class);
    }
}</code></pre>
      </div>
      <h3>Habits that separate juniors from people who get paged</h3>
      <ul>
        <li><strong>Eager load.</strong> <code>Note::with('user')->latest()->paginate(20)</code>. If a loop touches a relation, it belongs in <code>with</code>.</li>
        <li><strong>Paginate lists.</strong> <code>get()</code> on a growing table is a future outage.</li>
        <li><strong>Constrain updates.</strong> <code>whereKey($note->id)->update(...)</code> inside a policy-checked flow. Scopes such as <code>->whereBelongsTo($user)</code> keep queries honest.</li>
        <li><strong>Transactions</strong> around multi-row writes: create an invoice and its lines together.</li>
        <li><strong>Factories</strong> for every model you test. States for “published” or “banned”, not copy-pasted attributes.</li>
        <li><strong>Indexes</strong> on foreign keys and on columns you filter or sort. Unique indexes express business rules (one slug, one membership pair).</li>
        <li><strong>Avoid hiding columns in PHP</strong> that the database should have rejected. Unique and foreign keys belong in the migration.</li>
      </ul>
      <h3>Query you should be able to read</h3>
      <p>Install Laravel Debugbar or use <code>DB::listen</code> / Telescope locally when a page feels slow. <code>$notes->toRawSql()</code> on Laravel 10.15+ shows the SQL you are about to run. If you see the same <code>select * from users where id = ?</code> fifty times, you have an N+1.</p>
      <div class="callout warn"><strong>Seeders are not backups.</strong> <code>migrate:fresh --seed</code> is a local reset. On any database you care about, it deletes the world.</div>
    `,
  },
  {
    id: "livewire",
    group: "Build",
    title: "Livewire",
    tags: ["path", "livewire"],
    html: `
      <p class="kicker">PHP-first UI</p>
      <h2>Livewire when the team thinks in Blade and the server owns the state.</h2>
      <p>Livewire re-renders HTML on the server and patches the DOM. You write PHP public properties and methods. Alpine.js handles tiny client moments (focus, toggles) so you do not drag in a second application framework.</p>
      <div class="compare">
        <article class="card">
          <h3>Choose Livewire</h3>
          <ul>
            <li>CRUD apps, internal tools, multi-page products.</li>
            <li>You want SEO and simple deploys with less JavaScript.</li>
            <li>The people building UI are stronger in PHP than in React.</li>
            <li>Filament admin later, same mental model.</li>
          </ul>
        </article>
        <article class="card">
          <h3>Skip it for now</h3>
          <ul>
            <li>A highly stateful canvas, editor, or offline client.</li>
            <li>You already have a design system in React or Vue and people who own it.</li>
            <li>You need the whole UI to feel like a single client app. That is Inertia.</li>
          </ul>
        </article>
      </div>
      <h3>What to learn, in order</h3>
      <ol>
        <li>Full-page components and layouts. A page is a component with <code>#[Layout]</code> or a Blade layout.</li>
        <li><code>wire:model</code>, <code>wire:click</code>, <code>wire:submit</code>, loading targets, <code>wire:key</code> in loops.</li>
        <li>Validation with <code>$this->validate()</code> and error rendering.</li>
        <li><code>mount()</code> receives route parameters. Authorize there <strong>and</strong> in every action. Public properties can be changed by the client between requests. Never trust an id property as proof of ownership. Reload the model and authorize.</li>
        <li>Events: <code>$this->dispatch()</code> for siblings. Do not build a global bus for two components.</li>
        <li>File uploads, pagination, and <code>WithPagination</code>.</li>
        <li>Volt single-file components when you want the PHP and Blade in one file. Learn class components first so Volt is sugar, not mystery.</li>
        <li>Testing with <code>Livewire::test()</code>.</li>
      </ol>
      <div class="code">
        <div class="code-bar"><span>app/Livewire/Notes/Editor.php</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>class Editor extends Component
{
    public Note $note;
    public string $title = '';

    public function mount(Note $note): void
    {
        $this->authorize('update', $note);
        $this->note = $note;
        $this->title = $note->title;
    }

    public function save(): void
    {
        $this->authorize('update', $this->note);

        $validated = $this->validate([
            'title' => ['required', 'string', 'max:160'],
        ]);

        $this->note->update($validated);
    }

    public function render(): View
    {
        return view('livewire.notes.editor');
    }
}</code></pre>
      </div>
      <div class="code">
        <div class="code-bar"><span>resources/views/livewire/notes/editor.blade.php</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>&lt;form wire:submit="save"&gt;
    &lt;input wire:model="title" /&gt;
    @error('title') &lt;p&gt;{{ $message }}&lt;/p&gt; @enderror
    &lt;button wire:loading.attr="disabled"&gt;Save&lt;/button&gt;
&lt;/form&gt;</code></pre>
      </div>
      <h3>Practice path</h3>
      <ul>
        <li>Convert your notes list into a Livewire search box that queries the database, not JavaScript filter-on-everything.</li>
        <li>Add an inline edit with authorization tests: owner succeeds, stranger is forbidden.</li>
        <li>Extract a comment form component and pass the note id. Reset validation after success.</li>
        <li>Read the Livewire docs on hydration and security once. Then Flux or another Blade component library if you want prettier defaults.</li>
      </ul>
      <p>Official docs: <a href="https://livewire.laravel.com" target="_blank" rel="noreferrer">livewire.laravel.com</a>. UI kit often paired with it: <a href="https://fluxui.dev" target="_blank" rel="noreferrer">Flux</a>.</p>
    `,
  },
  {
    id: "inertia",
    group: "Build",
    title: "Inertia",
    tags: ["path", "inertia"],
    html: `
      <p class="kicker">SPA without an API</p>
      <h2>Inertia when you want Vue or React, and Laravel still owns the routes.</h2>
      <p>Inertia controllers return a page name plus props. The client router swaps the page without a full reload. There is no separate REST API unless you also need mobile apps or third parties. Do not build both “just in case”.</p>
      <div class="compare">
        <article class="card">
          <h3>Choose Inertia</h3>
          <ul>
            <li>Product UI with rich client state.</li>
            <li>You like React or Vue component ecosystems.</li>
            <li>Forms, dialogs, and optimistic UI are the job.</li>
            <li>You still want Laravel auth, validation, and redirects.</li>
          </ul>
        </article>
        <article class="card">
          <h3>Vue or React</h3>
          <ul>
            <li>Pick the one your starter kit used. Switching mid-app is a rewrite.</li>
            <li>TypeScript is worth it once pages share types for props.</li>
            <li>Laravel Wayfinder, if the kit includes it, gives typed route helpers. Use it instead of string URLs scattered everywhere.</li>
          </ul>
        </article>
      </div>
      <h3>What to learn, in order</h3>
      <ol>
        <li>A page component, a persistent layout, and <code>&lt;Link&gt;</code> instead of <code>&lt;a&gt;</code> for internal navigation.</li>
        <li><code>useForm</code>, validation errors from the server, <code>processing</code> disabled buttons.</li>
        <li>Shared props in the Inertia middleware: the current user, flashes, Ziggy or Wayfinder if present. Share the minimum. Never send password hashes. Hide secrets with <code>$hidden</code> and still shape props with <code>only()</code> or an API resource.</li>
        <li>Partial reloads and deferred props when one page would otherwise ship a huge payload.</li>
        <li>Redirects after writes, same as classic Laravel. Inertia follows them and updates the page.</li>
        <li>SSR only when SEO or first paint on public pages demands it. Add it after the happy path works.</li>
        <li>Feature tests still hit URLs with <code>$this->actingAs($user)->get('/notes')</code>. Assert inertia props, not HTML from React.</li>
      </ol>
      <div class="code">
        <div class="code-bar"><span>NoteController.php</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>public function edit(Note $note)
{
    $this->authorize('update', $note);

    return Inertia::render('Notes/Edit', [
        'note' => $note->only(['id', 'title', 'body']),
    ]);
}</code></pre>
      </div>
      <div class="code">
        <div class="code-bar"><span>resources/js/Pages/Notes/Edit.jsx</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>export default function Edit({ note }) {
  const form = useForm({ title: note.title, body: note.body });

  function submit(event) {
    event.preventDefault();
    form.put('/notes/' + note.id);
  }

  return (
    &lt;form onSubmit={submit}&gt;
      &lt;input value={form.data.title} onChange={(e) =&gt; form.setData('title', e.target.value)} /&gt;
      {form.errors.title &amp;&amp; &lt;p&gt;{form.errors.title}&lt;/p&gt;}
      &lt;button disabled={form.processing}&gt;Save&lt;/button&gt;
    &lt;/form&gt;
  );
}</code></pre>
      </div>
      <h3>Practice path</h3>
      <ul>
        <li>Notes index with pagination props and a search query string.</li>
        <li>Edit form that shows 422 errors without losing what you typed.</li>
        <li>A shared layout that shows the authenticated user from shared props.</li>
        <li>One test that a stranger cannot open the edit URL.</li>
      </ul>
      <p>Official docs: <a href="https://inertiajs.com" target="_blank" rel="noreferrer">inertiajs.com</a>. Starter kits and Breeze-style auth flows are documented at <a href="https://laravel.com/docs" target="_blank" rel="noreferrer">laravel.com/docs</a>.</p>
      <div class="callout"><strong>Mixing.</strong> A common senior shape is Inertia for the product and Filament (Livewire) for the admin panel, mounted on its own path. Building the same screen twice in both stacks is not that pattern. It is indecision.</div>
    `,
  },
  {
    id: "jobs",
    group: "Build",
    title: "Jobs, mail, realtime",
    tags: ["path"],
    html: `
      <p class="kicker">After the request ends</p>
      <h2>Anything slow or retryable leaves the request.</h2>
      <p>Mail, webhooks, image processing, imports, and digests belong in jobs. The user gets a fast response. A worker does the rest.</p>
      <div class="code">
        <div class="code-bar"><span>app/Jobs/SendDigest.php</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>class SendDigest implements ShouldQueue
{
    use Queueable;

    public function __construct(public int $userId) {}

    public function handle(): void
    {
        $user = User::query()->findOrFail($this->userId);
        $user->notify(new DigestReady($user->notes()->count()));
    }
}</code></pre>
      </div>
      <ul>
        <li>Locally, <code>php artisan queue:listen</code> picks up jobs. <code>sync</code> driver runs them inside the request, which hides production bugs. Use <code>database</code> or Redis once the feature works.</li>
        <li>Failed jobs need a home. Run <code>php artisan queue:failed-table</code> and migrate, or use Redis Horizon. Look at failures on purpose.</li>
        <li>Jobs must be safe to run twice. Sending a charge or an email should check “already done” before doing it again.</li>
        <li>Pass ids, not huge models, into the constructor. The model might change before the job runs.</li>
        <li>Notifications can fan out to mail, database, and broadcast. Start with mail plus a database notification you can show in the UI.</li>
        <li>The scheduler needs exactly one cron on the server: <code>* * * * * php artisan schedule:run</code>. Locally, <code>php artisan schedule:work</code> simulates it.</li>
        <li>Events and listeners are for “this happened” fan-out. Do not hide the main business write inside a listener you forget to register.</li>
        <li>Realtime: Laravel Reverb plus Echo when the UI must update without a refresh. Polling is an honest v1.</li>
        <li>Horizon is the Redis queue dashboard you add when more than one person needs to see throughput and failures.</li>
      </ul>
      <p>Storage: keep uploads on the <code>local</code> or <code>public</code> disk first. <code>php artisan storage:link</code> exposes the public disk. Move to S3-compatible storage when you have more than one app server.</p>
    `,
  },
  {
    id: "testing",
    group: "Prove",
    title: "Testing and quality",
    tags: ["path"],
    html: `
      <p class="kicker">The safety rail for vibe coding</p>
      <h2>Pest is how you stay fast after the AI leaves the chat.</h2>
      <div class="code">
        <div class="code-bar"><span>tests/Feature/NoteTest.php</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>it('lets the author rename a note', function () {
    $user = User::factory()->create();
    $note = Note::factory()->for($user)->create();

    $this->actingAs($user)
        ->patch(route('notes.update', $note), [
            'title' => 'Renamed',
            'body' => 'Body',
        ])
        ->assertRedirect();

    expect($note->refresh()->title)->toBe('Renamed');
});

it('forbids strangers', function () {
    $note = Note::factory()->create();

    $this->actingAs(User::factory()->create())
        ->patch(route('notes.update', $note), [
            'title' => 'Hijack',
            'body' => 'Body',
        ])
        ->assertForbidden();
});</code></pre>
      </div>
      <ul>
        <li>Feature tests hit routes. Unit tests are for a pure class with no framework. Most Laravel apps need more feature tests.</li>
        <li>Use factories and <code>RefreshDatabase</code>. Do not point tests at your real database.</li>
        <li>Assert the outcome (row changed, forbidden, queued job) more than the exact HTML.</li>
        <li><code>Mail::fake()</code>, <code>Queue::fake()</code>, <code>Storage::fake()</code> when the side effect is not the subject.</li>
        <li>Pint formats. Larastan (PHPStan for Laravel) catches type lies. Add Larastan when green tests are normal, not on day one.</li>
        <li>CI on GitHub Actions: checkout, PHP, <code>composer install</code>, <code>vendor/bin/pint --test</code>, <code>php artisan test</code>. Cache composer. Fail the PR when red.</li>
        <li>Browser tests (Pest browser plugin or Dusk) for one or two money paths, not for every field.</li>
      </ul>
      <div class="callout"><strong>Prompt contract.</strong> “Do not finish until <code>php artisan test</code> and <code>vendor/bin/pint --dirty</code> pass, and show me the command output.” Then still open the test and see that it would fail if the bug returned.</div>
    `,
  },
  {
    id: "security",
    group: "Prove",
    title: "Security",
    tags: ["path"],
    html: `
      <p class="kicker">Non-negotiable</p>
      <h2>Most Laravel holes are skipped checks, not clever exploits.</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Threat</th><th>Habit</th></tr></thead>
          <tbody>
            <tr><td>Someone edits another user's row</td><td>Policy on every read that is private and every write. Scope queries to the owner.</td></tr>
            <tr><td>Mass assignment</td><td><code>$fillable</code> and <code>validated()</code>. Keep <code>is_admin</code> off both.</td></tr>
            <tr><td>XSS</td><td>Blade <code>{{ }}</code> escapes. Do not sprinkle <code>{!! !!}</code> on user content.</td></tr>
            <tr><td>CSRF</td><td>Keep the middleware on web routes. 419 means the cookie or domain is wrong.</td></tr>
            <tr><td>SQL injection</td><td>Eloquent and query builder bindings. Do not concatenate request input into raw SQL.</td></tr>
            <tr><td>IDOR on downloads</td><td>Authorize, then stream. Unguessable names are not authorization.</td></tr>
            <tr><td>Brute force and abuse</td><td><code>RateLimiter</code> or <code>throttle</code> middleware on login and expensive APIs.</td></tr>
            <tr><td>Secrets in git</td><td><code>.env</code> stays local. <code>.env.example</code> has empty placeholders. Rotate anything you leaked.</td></tr>
            <tr><td>Open production debug</td><td><code>APP_DEBUG=false</code>, <code>APP_ENV=production</code>.</td></tr>
            <tr><td>Session theft</td><td>HTTPS, <code>SESSION_SECURE_COOKIE=true</code> in production, sensible <code>SESSION_DOMAIN</code>.</td></tr>
          </tbody>
        </table>
      </div>
      <h3>Auth choices</h3>
      <ul>
        <li><strong>Session auth</strong> for first-party web (Blade, Livewire, Inertia). Starter kits already wire this.</li>
        <li><strong>Sanctum</strong> token abilities for a mobile app or a third-party API. Sanctum also supports SPA cookie auth when the frontend is on another origin. Learn one mode fully.</li>
        <li><strong>Passport</strong> when you must be a full OAuth server. Most products do not.</li>
        <li>Password resets, email verification, and rate-limited login are features, not polish. Turn them on before real users.</li>
      </ul>
      <p>Signed URLs are for temporary links (unsubscribe, download) that should expire. They are not a login system.</p>
    `,
  },
  {
    id: "senior",
    group: "Prove",
    title: "Senior craft",
    tags: ["path", "senior"],
    html: `
      <p class="kicker">Judgment</p>
      <h2>Senior Laravel is boring code with sharp operations.</h2>
      <div class="grid-2">
        <article class="card">
          <h3>Architecture</h3>
          <ul>
            <li>A modular monolith grouped by feature beats a fake microservice split.</li>
            <li>Actions or domain services appear when a write is reused or hard to test. They are not a religion.</li>
            <li>DTOs help at boundaries: HTTP, jobs, third-party APIs.</li>
            <li>Multi-tenancy: start with a <code>team_id</code> column and global scopes you test. A database per tenant is a later, expensive choice.</li>
            <li>Write an ADR: context, decision, consequences. Half a page.</li>
          </ul>
        </article>
        <article class="card">
          <h3>Performance</h3>
          <ul>
            <li>Measure. Telescope locally, slow query log or your host's metrics in production. Pulse for app-level signals.</li>
            <li>Fix indexes, eager loads, and pagination before Octane.</li>
            <li>Cache derived reads with a clear key and a clear forget. Do not cache what you do not know how to invalidate.</li>
            <li>Octane or FrankenPHP when CPU and bootstrap time show up in profiles, and your code is safe for a long-lived process: no leaked static state, no request data in singletons.</li>
          </ul>
        </article>
      </div>
      <h3>Data changes without drama</h3>
      <p>Expand and contract. Add a nullable column. Deploy code that writes both old and new. Backfill with a queued command. Switch reads. Drop the old column in a later deploy. Long locks and “just rewrite the table” are how launches die.</p>
      <h3>Operability</h3>
      <ul>
        <li>Structured logs, an error tracker (Sentry or similar), and alerts a human will answer.</li>
        <li>Backups you have restored once. A backup you have never restored is a rumor.</li>
        <li>Health endpoint, queue depth, disk, and failed-job count.</li>
        <li>Feature flags or a simple config toggle for risky UI.</li>
        <li>Dependency updates on a cadence. Read Laravel release notes every major version. Budget a week, not a night.</li>
      </ul>
      <h3>People</h3>
      <p>Review for behavior, security, and queries. Leave the formatting to Pint. Document the local setup so a new person boots the app in under an hour. Pair on the first production deploy. Teaching the junior path in this guide is itself senior work.</p>
      <div class="callout warn"><strong>Package diet.</strong> Spatie packages, Cashier, Scout, Socialite, Filament, and Permission solve real problems. Add one when the feature is real. An unused package is an attack surface and an upgrade tax.</div>
    `,
  },
  {
    id: "playbook",
    group: "Ship",
    title: "Vibe playbook",
    tags: ["playbook"],
    html: `
      <p class="kicker">Working with Cursor</p>
      <h2>A slice prompt you can reuse tonight.</h2>
      <div class="code">
        <div class="code-bar"><span>Prompt</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>We are in a Laravel app. Match the existing style.

Feature: a user can pin their own note.
Out of scope: teams, notifications, redesign.

Do this:
- migration to add nullable timestamp pinned_at on notes
- policy so only the owner can pin
- route + controller or Livewire action
- UI control on the note row with an empty state unchanged
- Pest tests: owner pins, stranger forbidden, guest redirected
- run pint --dirty and php artisan test

Do not add new packages. Do not edit .env. Show the diff summary and the test result.</code></pre>
      </div>
      <h3>Project rules worth saving</h3>
      <p>Put this in <code>.cursor/rules</code> or <code>AGENTS.md</code> at the repo root so every session inherits it.</p>
      <div class="code">
        <div class="code-bar"><span>AGENTS.md</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code># Laravel working agreement
- Match current folders before inventing layers.
- Mutating routes need auth, Form Request validation, and a policy.
- Persist request->validated(), never request->all().
- No env() outside config files.
- Eager-load relations used in loops. Paginate lists.
- Livewire and job code must authorize again. Do not trust client-held ids.
- Add a Pest feature test for each behavior change.
- Run vendor/bin/pint --dirty on touched PHP.
- Never commit .env or suggest migrate:fresh on a shared database.
- Prefer a small slice over a rewrite.</code></pre>
      </div>
      <h3>Review checklist before you commit</h3>
      <ol>
        <li>Routes: middleware present, names present, no accidental public write.</li>
        <li>Queries: owner scope, eager load, pagination.</li>
        <li>Migrations: reversible where it is cheap, foreign keys, indexes, no destructive drop of live data.</li>
        <li>UI: errors, disabled submit, authorization reflected.</li>
        <li>Tests: they fail if you break the rule, not only if the route 500s.</li>
        <li>You clicked the path in the browser.</li>
      </ol>
      <h3>Daily rhythm</h3>
      <p>One slice before noon. Tests green. A short note in the README or a changelog: what works now. Stop while the next slice is obvious. That is how vibe stays a practice instead of a pile of generated files.</p>
    `,
  },
  {
    id: "projects",
    group: "Ship",
    title: "Project ladder",
    tags: ["path", "livewire", "inertia"],
    html: `
      <p class="kicker">Proof, not more tutorials</p>
      <h2>Build these in order. Each one adds one scar.</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>App</th><th>You must include</th><th>You are done when</th></tr></thead>
          <tbody>
            <tr><td>1 · Notes</td><td>Auth, CRUD, policy, Pest, factories</td><td>A second user cannot see your notes.</td></tr>
            <tr><td>2 · Team board</td><td>Teams, membership pivot, roles, invitations by signed URL or mail</td><td>A member and an outsider get different answers. Mail is visible in Mailpit or Herd mail.</td></tr>
            <tr><td>3 · Same app, richer UI</td><td>Rebuild the board UI in the stack you did not start with, or go deeper in the one you chose: Livewire filters or Inertia forms</td><td>You can explain the tradeoff in a short ADR.</td></tr>
            <tr><td>4 · Billing-shaped</td><td>Plans table, a fake checkout you control, a webhook job that is idempotent</td><td>Replaying the webhook does not double-grant the plan. Use Cashier only after this click is clear. Stripe test mode is optional, not the lesson.</td></tr>
            <tr><td>5 · Operated</td><td>Queue, scheduler, staging deploy, backups, error log, CI</td><td>A friend can use the URL. You can deploy a one-line copy change without SSH folklore.</td></tr>
          </tbody>
        </table>
      </div>
      <p>Keep one repository and grow it. Five abandoned tutorial repos teach less than one app that gained teams, mail, and a server.</p>
    `,
  },
  {
    id: "deploy",
    group: "Ship",
    title: "Deploy",
    tags: ["path", "deploy"],
    html: `
      <p class="kicker">From laptop to URL</p>
      <h2>Ship small, with a checklist you can repeat half-asleep.</h2>
      <div class="compare">
        <article class="card">
          <h3>Where to put it</h3>
          <ul>
            <li><strong>Laravel Cloud or Forge</strong> when you want Laravel-aware servers, queues, and deploys without building a platform. Forge pairs with Hetzner, DigitalOcean, Vultr, and similar VMs.</li>
            <li><strong>Ploi or Coolify</strong> if you prefer those panels. The checklist below does not change.</li>
            <li><strong>Vapor</strong> when you deliberately want serverless PHP. Learn a normal server first so queues, files, and cron are not abstract.</li>
            <li><strong>Shared hosting</strong> fights queues, websockets, and deploys. Fine for a static-ish demo, a poor home for this ladder.</li>
          </ul>
        </article>
        <article class="card">
          <h3>Environments</h3>
          <ul>
            <li><strong>Local</strong> Herd or Sail, <code>APP_DEBUG=true</code>, Mailpit.</li>
            <li><strong>Staging</strong> a cheap VM, real HTTPS, fake data, the same PHP major version as production.</li>
            <li><strong>Production</strong> its own database, its own <code>.env</code>, backups, debug off.</li>
          </ul>
        </article>
      </div>
      <h3>Server needs</h3>
      <ul>
        <li>PHP version matching <code>composer.json</code>, with extensions Laravel asks for (mbstring, openssl, pdo, tokenizer, xml, curl, zip, bcmath, and redis if you use it).</li>
        <li>A database you do not share with experiments. A dedicated user with a long password.</li>
        <li>Nginx or Caddy pointed at <code>public/</code>, never at the project root.</li>
        <li>A process supervisor for <code>php artisan queue:work</code> or Horizon. Workers keep old code in memory until restarted.</li>
        <li>Cron for the scheduler, one machine only.</li>
        <li>Redis when you outgrow database queues or need cache and rate limiting that survive a few app servers.</li>
      </ul>
      <h3>Deploy script</h3>
      <div class="code">
        <div class="code-bar"><span>deploy.sh</span><button type="button" class="copy-btn" data-copy>Copy</button></div>
        <pre><code>cd /var/www/inbox
git pull origin main
composer install --no-dev --optimize-autoloader
npm ci
npm run build
php artisan down --retry=15 || true
php artisan migrate --force
php artisan optimize
php artisan queue:restart
php artisan horizon:terminate || true
php artisan up</code></pre>
      </div>
      <p><code>horizon:terminate</code> only if Horizon is installed. <code>queue:restart</code> signals workers to exit after the current job so the supervisor boots them on new code. <code>optimize</code> caches config, routes, and views. That means route closures and <code>env()</code> in random classes will hurt you. Fix those before caching.</p>
      <h3>First-deploy checklist</h3>
      <ul>
        <li><code>APP_KEY</code> generated on the server, unique per environment.</li>
        <li><code>APP_ENV=production</code> and <code>APP_DEBUG=false</code>.</li>
        <li><code>APP_URL</code> is the real https origin. Signed URLs and mail links depend on it.</li>
        <li>Database credentials and a firewall that does not expose MySQL or Redis to the world.</li>
        <li><code>php artisan migrate --force</code> once, after a backup.</li>
        <li><code>php artisan storage:link</code> if you use the public disk.</li>
        <li>Vite manifest exists because you ran <code>npm run build</code>. If the site says the manifest is missing, the build did not run on the server or you did not commit the right path.</li>
        <li>Permissions: the web user can write <code>storage/</code> and <code>bootstrap/cache/</code>.</li>
        <li>HTTPS certificate. Then secure cookies.</li>
        <li>Trusted proxies configured if TLS ends at a load balancer, or Laravel will think every request is HTTP.</li>
        <li>Log and error tracking pointed somewhere you will look.</li>
        <li>A database backup schedule, and one restore onto staging.</li>
        <li>Smoke test: register, write a row, queue a job, receive mail, schedule a command, roll a second deploy.</li>
      </ul>
      <h3>Rollback</h3>
      <p>Prefer rolling forward with a fix. If the release is bad, check out the previous git revision, <code>composer install</code>, build assets, <code>optimize</code>, and restart workers. Migrations that dropped columns cannot roll back by checking out code. That is why destructive schema changes wait until the new code has been live.</p>
      <div class="callout warn"><strong>Never</strong> run <code>migrate:fresh</code>, <code>db:wipe</code>, or a seeder that truncates on staging or production unless you enjoy recreating user data from memory.</div>
      <h3>Zero-downtime, when it matters</h3>
      <p>Envoyer-style releases use a new directory and a symlink swap so PHP-FPM never sees a half-updated folder. You still run migrations carefully and still restart queues. Do this when a few seconds of <code>artisan down</code> is unacceptable. Until then, a short maintenance window and a correct script beat a clever one you do not understand.</p>
    `,
  },
  {
    id: "resources",
    group: "Ship",
    title: "Resources",
    tags: ["path"],
    html: `
      <p class="kicker">Primary sources</p>
      <h2>Docs first. Courses second. Random gists last.</h2>
      <div class="table-wrap">
        <table>
          <thead><tr><th>Source</th><th>Use it for</th></tr></thead>
          <tbody>
            <tr><td><a href="https://laravel.com/docs" target="_blank" rel="noreferrer">Laravel docs</a></td><td>The contract. Read the version that matches your app.</td></tr>
            <tr><td><a href="https://livewire.laravel.com" target="_blank" rel="noreferrer">Livewire docs</a></td><td>Lifecycle, security, forms, testing.</td></tr>
            <tr><td><a href="https://inertiajs.com" target="_blank" rel="noreferrer">Inertia docs</a></td><td>Protocol, forms, partial reloads, SSR.</td></tr>
            <tr><td><a href="https://pestphp.com" target="_blank" rel="noreferrer">Pest</a></td><td>Expectation API and plugins.</td></tr>
            <tr><td><a href="https://laracasts.com" target="_blank" rel="noreferrer">Laracasts</a></td><td>Structured video when a docs page will not stick.</td></tr>
            <tr><td><a href="https://laravel-news.com" target="_blank" rel="noreferrer">Laravel News</a></td><td>Release awareness. Do not chase every package announcement.</td></tr>
            <tr><td><a href="https://herd.laravel.com" target="_blank" rel="noreferrer">Herd</a></td><td>Local PHP on Windows and Mac.</td></tr>
            <tr><td><a href="https://forge.laravel.com" target="_blank" rel="noreferrer">Forge</a></td><td>Servers and deploys.</td></tr>
            <tr><td><a href="https://cloud.laravel.com" target="_blank" rel="noreferrer">Laravel Cloud</a></td><td>Hosted Laravel platform.</td></tr>
            <tr><td><a href="https://filamentphp.com" target="_blank" rel="noreferrer">Filament</a></td><td>Admin panels after your domain model exists.</td></tr>
            <tr><td><a href="https://github.com/laravel/framework" target="_blank" rel="noreferrer">framework source</a></td><td>When the docs imply a behavior, read the method. This is a senior habit.</td></tr>
          </tbody>
        </table>
      </div>
      <p>When an AI answer and the docs disagree, the docs and the source in your <code>vendor/laravel</code> win. Ask the model to reconcile against that file.</p>
    `,
  },
  {
    id: "checklist",
    group: "Ship",
    title: "Placement and progress",
    tags: ["path", "senior", "deploy"],
    html: `
      <p class="kicker">Make it yours</p>
      <h2>Where you are, and what is left.</h2>
      <p>Answer honestly. Then tick milestones as you actually do them. Progress stays in this browser only.</p>
      <h3>Placement</h3>
      <form class="quiz" data-quiz></form>
      <div class="result" data-quiz-result hidden></div>
      <h3>Milestones</h3>
      <div data-milestones></div>
    `,
  },
];
