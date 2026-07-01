import React, { useState, useEffect, useRef } from 'react';
import {
  RefreshCw, Play, ArrowDown, Truck, Package, Home, User,
  Mail, Sparkles, Check, Settings, ArrowRight, BookOpen, Clock,
  Bell, ToggleLeft, ToggleRight, Trash2, Plus, Info, Globe, Plane, Lock, Server, ArrowRightLeft
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function LiveDemo({ type }) {
  switch (type) {
    case 'html-vs-react-demo':
      return <HtmlVsReactDemo />;
    case 'jsx-babel-compiler-demo':
      return <JsxBabelCompilerDemo />;
    case 'components-reusability-demo':
      return <ComponentsReusabilityDemo />;
    case 'props-courier-demo':
      return <PropsCourierDemo />;
    case 'state-notice-board-demo':
      return <StateNoticeBoardDemo />;
    case 'event-handling-bell-demo':
      return <EventHandlingBellDemo />;
    case 'conditional-rendering-gate-demo':
      return <ConditionalRenderingGateDemo />;
    case 'lists-keys-id-demo':
      return <ListsKeysIdDemo />;
    case 'virtual-dom-blueprint-demo':
      return <VirtualDomBlueprintDemo />;
    case 'reconciliation-manager-demo':
      return <ReconciliationManagerDemo />;
    case 'hooks-access-card-demo':
      return <HooksAccessCardDemo />;
    case 'usestate-locker-demo':
      return <UseStateLockerDemo />;
    case 'useeffect-maintenance-demo':
      return <UseEffectMaintenanceDemo />;
    case 'useeffect-cleanup-demo':
      return <UseEffectCleanupDemo />;
    case 'useref-locker-key-demo':
      return <UseRefLockerKeyDemo />;
    case 'usememo-accountant-demo':
      return <UseMemoAccountantDemo />;
    case 'usecallback-hr-record-demo':
      return <UseCallbackHrRecordDemo />;
    case 'context-api-circular-demo':
      return <ContextApiCircularDemo />;
    case 'redux-control-room-demo':
      return <ReduxControlRoomDemo />;
    case 'immer-duplicate-file-demo':
      return <ImmerDuplicateFileDemo />;
    case 'redux-flow-courier-demo':
      return <ReduxFlowCourierDemo />;
    case 'async-thunks-demo':
      return <AsyncThunksDemo />;
    case 'rtk-query-demo':
      return <RtkQueryDemo />;
    case 'react-rendering-demo':
      return <ReactRenderingDemo />;
    case 'react-fiber-demo':
      return <ReactFiberDemo />;
    case 'browser-url-journey-demo':
      return <BrowserUrlJourneyDemo />;
    case 'html-parser-demo':
      return <HtmlParserDemo />;
    case 'cssom-demo':
      return <CssomDemo />;
    case 'render-tree-demo':
      return <RenderTreeDemo />;
    case 'layout-demo':
      return <LayoutDemo />;
    case 'paint-demo':
      return <PaintDemo />;
    case 'compositing-demo':
      return <CompositingDemo />;
    case 'javascript-engine-demo':
      return <JavaScriptEngineDemo />;
    case 'execution-context-demo':
      return <ExecutionContextDemo />;
    case 'call-stack-demo':
      return <CallStackDemo />;
    case 'web-apis-demo':
      return <WebApisDemo />;
    case 'event-loop-demo':
      return <EventLoopDemo />;
    case 'callback-queue-demo':
      return <CallbackQueueDemo />;
    default:
      return null;
  }
}

// 1. HTML vs React Demo (Episode 1)
function HtmlVsReactDemo() {
  const [htmlName, setHtmlName] = useState('');
  const [reactName, setReactName] = useState('');
  const [htmlCount, setHtmlCount] = useState(0);
  const [reactCount, setReactCount] = useState(0);

  const [isFlickering, setIsFlickering] = useState(false);
  const [isFlashingReact, setIsFlashingReact] = useState(false);

  const handleHtmlClick = () => {
    setIsFlickering(true);
    setTimeout(() => {
      setHtmlCount((c) => c + 1);
      setHtmlName(''); // Wiped out on page refresh
      setIsFlickering(false);
    }, 800);
  };

  const handleReactClick = () => {
    setIsFlashingReact(true);
    setReactCount((c) => c + 1);
    setTimeout(() => setIsFlashingReact(false), 500);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
      {/* HTML Page */}
      <div className="relative overflow-hidden rounded-xl border border-border bg-[#0B0F19] p-6 flex flex-col justify-between min-h-[350px] text-left">
        <AnimatePresence>
          {isFlickering && (
            <motion.div
              initial={{ opacity: 1 }}
              animate={{ opacity: [0.8, 0, 0.8, 1] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7 }}
              className="absolute inset-0 bg-[#020617] z-20 flex items-center justify-center"
            >
              <div className="flex flex-col items-center gap-3 text-red-400">
                <RefreshCw className="h-8 w-8 animate-spin" />
                <span className="text-xs font-semibold tracking-wider font-mono">LOADING ENTIRE PAGE...</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <div>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
            <span className="text-sm font-bold text-red-400 font-heading">Traditional HTML Page</span>
            <span className="rounded bg-red-950/40 px-2 py-0.5 text-[10px] font-semibold text-red-400 border border-red-500/20">Full Reload</span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-text-muted mb-1">Write your name (Form Input):</label>
              <input
                type="text"
                value={htmlName}
                onChange={(e) => setHtmlName(e.target.value)}
                placeholder="Type here..."
                className="w-full px-3 py-2 bg-slate-900 border border-border text-sm text-text-main rounded-lg outline-none focus:border-red-500/50"
              />
            </div>

            <div className="p-4 bg-slate-900/60 rounded-lg border border-slate-800 flex items-center justify-between">
              <span className="text-sm font-medium">Counter Status:</span>
              <span className="text-xl font-bold font-mono text-red-400">{htmlCount}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-900">
          <button
            onClick={handleHtmlClick}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-red-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-red-400 transition cursor-pointer"
          >
            <RefreshCw className="h-4 w-4" />
            Update Counter (Trigger Reload)
          </button>
          <p className="text-[10px] text-text-muted mt-2">
            *Notice: Clicking this causes a full page refresh, losing whatever text was in the input box!
          </p>
        </div>
      </div>

      {/* React Page */}
      <div className="relative overflow-hidden rounded-xl border border-border bg-[#0F172A] p-6 flex flex-col justify-between min-h-[350px] text-left">
        <div>
          <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-800">
            <span className="text-sm font-bold text-sky-400 font-heading">React Component App</span>
            <span className="rounded bg-sky-950/40 px-2 py-0.5 text-[10px] font-semibold text-sky-400 border border-sky-500/20">Virtual DOM Update</span>
          </div>

          <div className="space-y-4">
            <div>
              <label className="block text-xs text-text-muted mb-1">Write your name (Form Input):</label>
              <input
                type="text"
                value={reactName}
                onChange={(e) => setReactName(e.target.value)}
                placeholder="Type here..."
                className="w-full px-3 py-2 bg-slate-900 border border-border text-sm text-text-main rounded-lg outline-none focus:border-sky-500/50"
              />
            </div>

            <div
              className={`p-4 bg-slate-900/60 rounded-lg border transition-all duration-350 flex items-center justify-between ${isFlashingReact ? 'border-sky-400 shadow-lg shadow-sky-550/20 scale-[1.02]' : 'border-slate-800'
                }`}
            >
              <span className="text-sm font-medium">Counter Status:</span>
              <span className="text-xl font-bold font-mono text-sky-400">{reactCount}</span>
            </div>
          </div>
        </div>

        <div className="mt-6 pt-4 border-t border-slate-900">
          <button
            onClick={handleReactClick}
            className="w-full flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-sky-400 transition cursor-pointer"
          >
            <Play className="h-4 w-4" />
            Update Counter (Trigger State)
          </button>
          <p className="text-[10px] text-text-muted mt-2">
            *Notice: Only the counter counts up. The input textbox state remains perfectly preserved!
          </p>
        </div>
      </div>
    </div>
  );
}

// 2. JSX Babel Compiler Demo (Episode 2)
function JsxBabelCompilerDemo() {
  const snippets = [
    {
      id: 'h1',
      label: 'Heading Title',
      jsx: '<h1>Welcome Bro!</h1>',
      js: 'React.createElement(\n  "h1",\n  null,\n  "Welcome Bro!"\n);',
      preview: <h1 className="text-lg font-bold text-primary">Welcome Bro!</h1>
    },
    {
      id: 'button',
      label: 'Login Button',
      jsx: '<button className="login-btn">Login</button>',
      js: 'React.createElement(\n  "button",\n  { className: "login-btn" },\n  "Login"\n);',
      preview: <button className="px-4 py-1.5 bg-sky-500 text-slate-950 font-bold rounded text-xs">Login</button>
    },
    {
      id: 'nested',
      label: 'Card Layout',
      jsx: '<div className="card">\n  <p>Hello</p>\n</div>',
      js: 'React.createElement(\n  "div",\n  { className: "card" },\n  React.createElement("p", null, "Hello")\n);',
      preview: (
        <div className="p-3 bg-slate-900 border border-slate-800 rounded-lg text-center">
          <p className="text-xs text-text-muted font-sans">Hello</p>
        </div>
      )
    }
  ];

  const [activeId, setActiveId] = useState('h1');
  const [compiling, setCompiling] = useState(false);
  const [showResult, setShowResult] = useState(true);

  const activeSnippet = snippets.find(s => s.id === activeId);

  const handleSnippetChange = (id) => {
    setActiveId(id);
    setCompiling(true);
    setShowResult(false);
    setTimeout(() => {
      setCompiling(false);
      setShowResult(true);
    }, 600);
  };

  return (
    <div className="space-y-6 mt-6 text-left">
      <div className="flex gap-2">
        {snippets.map((s) => (
          <button
            key={s.id}
            onClick={() => handleSnippetChange(s.id)}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer border ${activeId === s.id
              ? 'bg-primary/10 border-primary text-primary'
              : 'bg-slate-900 border-slate-800 hover:border-slate-700 text-text-muted'
              }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* JSX Input */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 relative">
          <div className="absolute top-2 right-3 text-[10px] font-mono text-text-muted">JSX (Developer View)</div>
          <h4 className="text-xs font-bold text-sky-400 mb-3 font-heading">Input Code:</h4>
          <pre className="font-mono text-xs text-slate-300 bg-slate-950 p-4 rounded-lg border border-slate-900 overflow-x-auto min-h-[120px]">
            {activeSnippet.jsx}
          </pre>
        </div>

        {/* Compiled JS */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 relative">
          <div className="absolute top-2 right-3 text-[10px] font-mono text-text-muted">Babel Output</div>
          <h4 className="text-xs font-bold text-emerald-400 mb-3 font-heading flex items-center gap-1.5">
            {compiling ? <RefreshCw className="h-3 w.3 animate-spin text-accent" /> : <Settings className="h-3.5 w-3.5" />}
            <span>Browser JavaScript:</span>
          </h4>
          <pre className="font-mono text-xs text-emerald-400 bg-slate-950 p-4 rounded-lg border border-slate-900 overflow-x-auto min-h-[120px] leading-relaxed">
            {compiling ? (
              <span className="text-text-muted italic">Compiling JSX nodes...</span>
            ) : (
              activeSnippet.js
            )}
          </pre>
        </div>
      </div>

      {/* Simulated Browser Output */}
      <div className="border border-border bg-[#020617] rounded-xl p-5 text-center space-y-3 relative overflow-hidden">
        <div className="absolute top-2 left-3 flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-500"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-yellow-500"></span>
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
        </div>
        <span className="text-[10px] font-mono text-text-muted block">Simulated Browser Preview</span>

        <div className="py-8 flex items-center justify-center bg-slate-900/30 border border-slate-900 rounded-lg min-h-[100px]">
          {compiling ? (
            <div className="flex items-center gap-2 text-text-muted text-xs">
              <RefreshCw className="h-4 w-4 animate-spin text-primary" />
              <span>Translating tag to element...</span>
            </div>
          ) : (
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.2 }}
            >
              {activeSnippet.preview}
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

// 3. Components Reusability Demo (Episode 3)
function ComponentsReusabilityDemo() {
  const [titleText, setTitleText] = useState("Code Kathalu");
  const [colorTheme, setColorTheme] = useState('cyan');
  const [renderedFlash, setRenderedFlash] = useState(false);

  const colors = {
    cyan: 'bg-sky-500/20 border-sky-500 text-sky-400',
    purple: 'bg-purple-500/20 border-purple-500 text-purple-400',
    amber: 'bg-amber-500/20 border-amber-500 text-amber-400',
    emerald: 'bg-emerald-500/20 border-emerald-500 text-emerald-400'
  };

  const colorsRaw = {
    cyan: 'text-sky-400',
    purple: 'text-purple-400',
    amber: 'text-amber-400',
    emerald: 'text-emerald-400'
  };

  const handleUpdate = (e) => {
    setTitleText(e.target.value);
    setRenderedFlash(true);
  };

  useEffect(() => {
    if (renderedFlash) {
      const timer = setTimeout(() => setRenderedFlash(false), 800);
      return () => clearTimeout(timer);
    }
  }, [renderedFlash]);

  // Simulated Page Card Component
  const PagePreview = ({ name, content }) => (
    <div className="relative border border-slate-800 bg-slate-950/70 rounded-xl p-3 flex flex-col justify-between min-h-[170px] shadow-lg">
      <AnimatePresence>
        {renderedFlash && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 border-2 border-primary rounded-xl flex items-center justify-center bg-primary/5 pointer-events-none z-10"
          >
            <span className="bg-primary text-slate-950 text-[9px] font-bold px-2 py-0.5 rounded-full font-mono shadow">
              Refreshed Header!
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      <div>
        {/* Render Header Component */}
        <div className={`p-2 rounded border flex items-center justify-between mb-3 ${colors[colorTheme]} transition-colors duration-300`}>
          <span className="text-[10px] font-bold tracking-wide font-heading">{titleText}</span>
          <span className="text-[8px] bg-slate-950/40 px-1.5 py-0.5 rounded">Component</span>
        </div>

        {/* Page Content */}
        <div className="space-y-1.5">
          <h5 className="text-[11px] font-bold text-text-main uppercase font-heading">{name}</h5>
          <p className="text-[9px] text-text-muted leading-relaxed font-sans">{content}</p>
        </div>
      </div>
      <div className="text-[8px] font-mono text-text-muted border-t border-slate-900 pt-1.5 mt-2">
        includes &lt;Header /&gt;
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6 text-left">
      {/* Editor Panel */}
      <div className="md:col-span-1 bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
        <div className="space-y-4">
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Header Component Editor</h4>

          <div className="space-y-1.5">
            <label className="block text-[11px] text-text-muted">Edit Logo Title Text:</label>
            <input
              type="text"
              value={titleText}
              onChange={handleUpdate}
              className="w-full px-3 py-2 bg-slate-950 border border-slate-800 text-xs text-text-main rounded-lg outline-none focus:border-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-[11px] text-text-muted">Choose Primary Color:</label>
            <div className="grid grid-cols-2 gap-2">
              {Object.keys(colors).map((c) => (
                <button
                  key={c}
                  onClick={() => {
                    setColorTheme(c);
                    setRenderedFlash(true);
                  }}
                  className={`px-2 py-1 text-xs rounded border capitalize transition-all cursor-pointer ${colorTheme === c
                    ? 'bg-primary/10 border-primary text-primary font-bold'
                    : 'bg-slate-950 border-slate-800 text-text-muted hover:border-slate-700'
                    }`}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-900 text-[10px] text-text-muted leading-relaxed">
          Editing this single component instantly updates every page importing it!
        </div>
      </div>

      {/* Pages Container */}
      <div className="md:col-span-2 space-y-4 bg-[#0F172A] border border-border p-5 rounded-xl">
        <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider flex items-center justify-between">
          <span>Active Pages Preview</span>
          <span className="text-[10px] text-text-muted font-mono lowercase">3 instances of &lt;Header /&gt;</span>
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <PagePreview name="Home Page" content="Welcome to the stories feed layout. Scroll down to see topics." />
          <PagePreview name="About Us" content="Meet our developer characters who build and manage Code Kathalu." />
          <PagePreview name="Catalog" content="Search through standard lists and filter topics by technology." />
        </div>
      </div>
    </div>
  );
}

// 4. Props Courier Demo (Episode 4)
function PropsCourierDemo() {
  const [recipient, setRecipient] = useState('Venkat');
  const [gift, setGift] = useState('Biryani 🍲');
  const [courierState, setCourierState] = useState('idle'); // idle -> driving -> delivered
  const [houseText, setHouseText] = useState({ name: 'Guest', item: 'Nothing 📦' });

  const recipients = ['Venkat', 'Admin', 'Ravi'];
  const gifts = ['Laptop 💻', 'Books 📚', 'Biryani 🍲'];

  const handleSend = () => {
    setCourierState('driving');
    setTimeout(() => {
      setCourierState('delivered');
      setHouseText({ name: recipient, item: gift });
    }, 1800);
  };

  const handleReset = () => {
    setCourierState('idle');
    setHouseText({ name: 'Guest', item: 'Nothing 📦' });
  };

  return (
    <div className="space-y-6 mt-6 text-left">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">

        {/* Dispatch Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Parent Dispatch Center</h4>

            <div className="space-y-2">
              <label className="block text-[11px] text-text-muted font-semibold">Select Recipient (name Prop):</label>
              <div className="flex gap-2">
                {recipients.map((r) => (
                  <button
                    key={r}
                    onClick={() => {
                      if (courierState === 'delivered') handleReset();
                      setRecipient(r);
                    }}
                    className={`px-3 py-1 text-xs rounded border transition-all cursor-pointer ${recipient === r
                      ? 'bg-primary/25 border-primary text-primary font-bold'
                      : 'bg-slate-950 border-slate-800 text-text-muted'
                      }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-[11px] text-text-muted font-semibold">Select Gift (gift Prop):</label>
              <div className="flex gap-2">
                {gifts.map((g) => (
                  <button
                    key={g}
                    onClick={() => {
                      if (courierState === 'delivered') handleReset();
                      setGift(g);
                    }}
                    className={`px-3 py-1 text-xs rounded border transition-all cursor-pointer ${gift === g
                      ? 'bg-accent/25 border-accent text-accent font-bold'
                      : 'bg-slate-950 border-slate-800 text-text-muted'
                      }`}
                  >
                    {g}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-4 flex gap-2">
            <button
              onClick={handleSend}
              disabled={courierState === 'driving'}
              className="flex-grow py-2 bg-gradient-to-r from-primary to-accent text-[#020617] font-bold rounded-lg text-xs shadow hover:opacity-95 disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Truck className="h-4 w-4" />
              <span>Send Courier Prop</span>
            </button>

            {courierState === 'delivered' && (
              <button
                onClick={handleReset}
                className="px-3 py-2 border border-slate-800 text-text-muted text-xs hover:border-slate-700 rounded-lg cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Destination Card */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div>
            <div className="flex items-center justify-between pb-2 border-b border-slate-900 mb-4">
              <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Child Component &lt;Header /&gt;</h4>
              <span className="text-[9px] font-mono text-text-muted">props-driven UI</span>
            </div>

            <div className={`p-6 bg-slate-950/70 border rounded-2xl flex flex-col justify-center items-center text-center transition-all duration-350 min-h-[160px] ${courierState === 'delivered' ? 'border-emerald-500 bg-emerald-950/5 scale-102' : 'border-slate-850'
              }`}>
              <Home className={`h-8 w-8 mb-3 transition-colors ${courierState === 'delivered' ? 'text-emerald-400' : 'text-text-muted'}`} />
              <h3 className="text-sm font-bold text-text-main">
                Welcome {houseText.name}!
              </h3>
              <p className="text-xs text-text-muted mt-1 leading-relaxed max-w-xs font-sans">
                Received Parcel: <span className="font-bold text-accent">{houseText.item}</span>
              </p>
            </div>
          </div>

          <div className="text-[10px] text-text-muted border-t border-slate-900 pt-3">
            Rendered code: <code className="font-mono text-accent bg-slate-950 px-1 py-0.5 rounded">&lt;Header name="{recipient}" gift="{gift}" /&gt;</code>
          </div>
        </div>
      </div>

      {/* Animation Road */}
      <div className="bg-[#020617] border border-border p-4 rounded-xl relative overflow-hidden h-20 flex items-center justify-between">
        <div className="flex flex-col items-start select-none">
          <span className="text-[8px] font-mono text-text-muted">DISPATCH</span>
          <div className="h-6 w-6 bg-primary/10 border border-primary/20 rounded flex items-center justify-center text-primary text-xs font-bold font-mono">
            P
          </div>
        </div>

        {/* Courier Road track */}
        <div className="flex-grow mx-4 relative border-t-2 border-dashed border-slate-800 h-0 flex items-center">
          {courierState === 'driving' && (
            <motion.div
              initial={{ left: '0%' }}
              animate={{ left: '90%' }}
              transition={{ duration: 1.6, ease: 'easeInOut' }}
              className="absolute -top-3.5 flex flex-col items-center"
            >
              <Truck className="h-6 w-6 text-accent" />
              <span className="text-[8px] text-accent font-mono animate-bounce">{gift}</span>
            </motion.div>
          )}

          {courierState === 'delivered' && (
            <div className="absolute right-0 -top-3.5 flex flex-col items-center">
              <Check className="h-5 w-5 text-emerald-400 animate-pulse" />
              <span className="text-[8px] text-emerald-400 font-mono">Arrived!</span>
            </div>
          )}

          {courierState === 'idle' && (
            <span className="text-[9px] text-text-muted italic mx-auto">Waiting for delivery trigger...</span>
          )}
        </div>

        <div className="flex flex-col items-end select-none">
          <span className="text-[8px] font-mono text-text-muted">CHILD</span>
          <div className="h-6 w-6 bg-accent/10 border border-accent/20 rounded flex items-center justify-center text-accent text-xs font-bold font-mono">
            C
          </div>
        </div>
      </div>
    </div>
  );
}

// 5. State Notice Board Demo (Episode 5)
function StateNoticeBoardDemo() {
  const [count, setCount] = useState(120);
  const [flashing, setFlashing] = useState(false);
  const [actionLog, setActionLog] = useState('');

  const triggerChange = (action, val) => {
    setCount((prev) => {
      const next = prev + val;
      setActionLog(`setCount(count => ${prev} + ${val}) called!`);
      return next;
    });
    setFlashing(true);
  };

  useEffect(() => {
    if (flashing) {
      const timer = setTimeout(() => setFlashing(false), 500);
      return () => clearTimeout(timer);
    }
  }, [flashing]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left">
      {/* Notice Board visual screen */}
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
        <div>
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Simulated Reception Digital Board</h4>

          <div className={`p-8 bg-[#020617] border rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-300 relative ${flashing ? 'border-primary shadow-lg shadow-primary/20 scale-[1.01]' : 'border-slate-850'
            }`}>
            <span className="text-[10px] font-mono text-text-muted uppercase tracking-wider mb-2">Notice Board Status</span>

            <div className="text-4xl font-extrabold font-mono text-primary tracking-widest glow-primary bg-slate-950 border border-slate-900 px-8 py-4 rounded-xl min-w-[150px]">
              {count}
            </div>

            <p className="text-[10px] text-text-muted mt-3 font-sans">
              Employees Currently Logged In
            </p>
          </div>
        </div>

        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-900">
          <button
            onClick={() => triggerChange('Enter', 1)}
            className="flex-1 py-2.5 bg-primary/10 hover:bg-primary/25 border border-primary/20 text-primary font-bold text-xs rounded-lg cursor-pointer transition active:scale-98"
          >
            Employee Enter (+1)
          </button>
          <button
            onClick={() => triggerChange('Exit', -1)}
            className="flex-1 py-2.5 bg-red-950/20 hover:bg-red-950/40 border border-red-500/20 text-red-400 font-bold text-xs rounded-lg cursor-pointer transition active:scale-98"
          >
            Employee Exit (-1)
          </button>
        </div>
      </div>

      {/* Under the hood state visualizer */}
      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">React State Inspector</h4>
            <span className="text-[9px] text-text-muted">useState hooks</span>
          </div>

          <div className="space-y-3 text-xs bg-slate-950 p-4 rounded-lg border border-slate-900">
            <div>
              <span className="text-purple-400">const</span> [count, setCount] = <span className="text-sky-400">useState</span>(<span className="text-amber-400">120</span>);
            </div>
            <div className="text-text-muted pt-2 border-t border-slate-900">
              Current state value: <span className="text-primary font-bold">{count}</span>
            </div>
          </div>

          {actionLog && (
            <motion.div
              key={actionLog}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[11px] text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 p-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Check className="h-3.5 w-3.5" />
              <span>{actionLog}</span>
            </motion.div>
          )}
        </div>

        <div className="pt-4 border-t border-slate-900 text-[10px] text-text-muted leading-relaxed font-sans">
          When the state updater <code className="font-mono text-primary bg-slate-950 px-1 py-0.5 rounded">setCount</code> is called, React automatically re-renders the component. Notice how only the board updates, without reloading the page.
        </div>
      </div>
    </div>
  );
}

// 6. Event Handling Bell Demo (Episode 6)
function EventHandlingBellDemo() {
  const [clickCount, setClickCount] = useState(0);
  const [isRinging, setIsRinging] = useState(false);
  const [log, setLog] = useState('');

  const ringBell = () => {
    setIsRinging(true);
    setClickCount(c => c + 1);
    setLog(`Event Triggered: onClick caught! sayHello() called!`);
    setTimeout(() => setIsRinging(false), 500);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
        <div>
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Reception Desk Service Bell</h4>
          <div className="h-44 bg-[#020617] border border-slate-850 rounded-xl flex items-center justify-center relative overflow-hidden">
            {isRinging && (
              <span className="absolute h-24 w-24 rounded-full bg-primary/20 animate-ping border border-primary/30" />
            )}
            <motion.button
              onClick={ringBell}
              animate={isRinging ? { rotate: [-10, 10, -10, 10, 0] } : {}}
              transition={{ duration: 0.4 }}
              className="relative p-6 bg-slate-900 border border-border hover:border-primary/40 rounded-full cursor-pointer shadow-lg active:scale-95 transition-colors group animate-none"
            >
              <Bell className={`h-12 w-12 transition-colors ${isRinging ? 'text-primary' : 'text-slate-400'}`} />
            </motion.button>
            <div className="absolute bottom-2 text-[10px] text-text-muted">Click the bell to ring!</div>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-slate-900 flex justify-between items-center text-xs">
          <span className="text-text-muted">Visitor Signals Received:</span>
          <span className="font-mono text-primary font-bold text-lg bg-slate-900 border border-slate-850 px-3 py-1 rounded-md">{clickCount}</span>
        </div>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">React Event Inspector</h4>
            <span className="text-[9px] text-text-muted">onClick handler</span>
          </div>

          <div className="space-y-2 text-xs bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed">
            <div><span className="text-purple-400">function</span> <span className="text-emerald-400">sayHello</span>() &#123;</div>
            <div className="pl-4 text-emerald-400">alert("Welcome Bro!");</div>
            <div>&#125;</div>
            <div className="text-text-muted pt-2 border-t border-slate-900">
              JSX Button binding:
            </div>
            <div className="text-slate-300">
              &lt;<span className="text-red-400">button</span> <span className="text-amber-400">onClick</span>=&#123;sayHello&#125;&gt;Bell&lt;/<span className="text-red-400">button</span>&gt;
            </div>
          </div>

          {log && (
            <motion.div
              key={log}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[11px] text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 p-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Check className="h-3.5 w-3.5" />
              <span>{log}</span>
            </motion.div>
          )}
        </div>
        <p className="text-[10px] text-text-muted leading-relaxed font-sans mt-4 pt-4 border-t border-slate-900">
          Notice how the function name `sayHello` is passed as a reference without parentheses `()`. React only invokes it when the click event actually happens!
        </p>
      </div>
    </div>
  );
}

// 7. Conditional Rendering Gate Demo (Episode 7)
function ConditionalRenderingGateDemo() {
  const [hasIdCard, setHasIdCard] = useState(true);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[320px]">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Office Security Gate</h4>
            <button
              onClick={() => setHasIdCard(!hasIdCard)}
              className="text-xs flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded-lg hover:border-slate-700 transition cursor-pointer text-text-main"
            >
              {hasIdCard ? <ToggleRight className="h-5 w-5 text-emerald-400" /> : <ToggleLeft className="h-5 w-5 text-slate-500" />}
              <span>ID Card: {hasIdCard ? 'Present' : 'Missing'}</span>
            </button>
          </div>

          <div className="h-40 bg-[#020617] border border-slate-850 rounded-xl flex items-center justify-center relative overflow-hidden p-6">
            <AnimatePresence mode="wait">
              {hasIdCard ? (
                <motion.div
                  key="welcome"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full p-4 bg-emerald-950/20 border border-emerald-500/20 text-emerald-400 rounded-xl flex flex-col items-center gap-2 text-center"
                >
                  <span className="text-2xl">🚪🔓</span>
                  <span className="text-sm font-bold font-heading">Gate Opened - Welcome inside!</span>
                  <span className="text-[10px] text-emerald-500/70">Guard says: ID is Valid. Please enter.</span>
                </motion.div>
              ) : (
                <motion.div
                  key="denied"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="w-full p-4 bg-red-950/20 border border-red-500/20 text-red-400 rounded-xl flex flex-col items-center gap-2 text-center"
                >
                  <span className="text-2xl">🚫🔒</span>
                  <span className="text-sm font-bold font-heading">Gate Closed - Access Denied!</span>
                  <span className="text-[10px] text-red-500/70">Guard says: No ID Card, no entry.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
        <p className="text-[10px] text-text-muted pt-4 border-t border-slate-900">
          Try toggling the ID Card switch. Notice how React replaces the entire display node conditionally!
        </p>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[320px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Conditional Engine</h4>
            <span className="text-[9px] text-text-muted">Ternary conditional</span>
          </div>

          <div className="space-y-2 text-xs bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed">
            <div><span className="text-purple-400">return</span> (</div>
            <div className="pl-4 text-slate-400">&lt;<span className="text-red-400">div</span>&gt;</div>
            <div className="pl-8 text-sky-400">isLoggedIn ? (</div>
            <div className="pl-12 text-slate-300">&lt;<span className="text-red-400">h1</span>&gt;Welcome Back!&lt;/<span className="text-red-400">h1</span>&gt;</div>
            <div className="pl-8 text-sky-400">) : (</div>
            <div className="pl-12 text-slate-300">&lt;<span className="text-red-400">h1</span>&gt;Please Login&lt;/<span className="text-red-400">h1</span>&gt;</div>
            <div className="pl-8 text-sky-400">)</div>
            <div className="pl-4 text-slate-400">&lt;/<span className="text-red-400">div</span>&gt;</div>
            <div>);</div>
          </div>

          <div className="text-[11px] p-2.5 rounded-lg border border-slate-800 bg-slate-900/40 text-text-muted">
            <span className="font-bold text-accent">React Audit:</span> React checks the ID card condition first. It renders only the matching tag into the browser, saving performance.
          </div>
        </div>
      </div>
    </div>
  );
}

// 8. Lists & Keys Demo (Episode 8)
function ListsKeysIdDemo() {
  const [employees, setEmployees] = useState([
    { id: 101, name: 'Ravi' },
    { id: 102, name: 'Suresh' },
    { id: 103, name: 'Priya' }
  ]);
  const [flashId, setFlashId] = useState(null);
  const [log, setLog] = useState('');

  const addKiran = () => {
    if (employees.some(e => e.id === 104)) return;
    setEmployees(prev => [...prev, { id: 104, name: 'Kiran' }]);
    setFlashId(104);
    setLog('React: Added Kiran with key={104}. Created 1 new node only.');
    setTimeout(() => setFlashId(null), 800);
  };

  const removeSuresh = () => {
    if (!employees.some(e => e.id === 102)) return;
    setEmployees(prev => prev.filter(e => e.id !== 102));
    setLog('React: Removed Suresh with key={102}. Deleted 1 matching node.');
  };

  const resetList = () => {
    setEmployees([
      { id: 101, name: 'Ravi' },
      { id: 102, name: 'Suresh' },
      { id: 103, name: 'Priya' }
    ]);
    setLog('List reset to defaults.');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Employee Directory List</h4>
            <button
              onClick={resetList}
              className="text-[10px] font-bold text-text-muted hover:text-primary transition cursor-pointer"
            >
              Reset List
            </button>
          </div>

          <div className="space-y-2 bg-[#020617] border border-slate-850 p-4 rounded-xl min-h-[160px]">
            <AnimatePresence>
              {employees.map((emp) => (
                <motion.div
                  key={emp.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ duration: 0.3 }}
                  className={`p-3 rounded-lg border flex items-center justify-between transition-all duration-350 ${flashId === emp.id
                    ? 'border-emerald-400 bg-emerald-950/20 shadow-md shadow-emerald-500/10'
                    : 'border-slate-800 bg-slate-900/40'
                    }`}
                >
                  <div className="flex items-center gap-3">
                    <span className="text-[10px] font-mono font-bold bg-slate-850 px-2 py-0.5 border border-slate-800 rounded text-slate-400">
                      ID: {emp.id}
                    </span>
                    <span className="text-sm font-semibold">{emp.name}</span>
                  </div>
                  <span className="text-[9px] font-mono text-emerald-400 select-none">
                    key=&#123;{emp.id}&#125;
                  </span>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>

        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-900">
          <button
            onClick={addKiran}
            disabled={employees.some(e => e.id === 104)}
            className="flex-1 flex items-center justify-center gap-1 py-2 bg-[#0F172A] hover:bg-slate-800 disabled:opacity-30 border border-slate-800 text-slate-350 hover:text-emerald-400 font-bold text-xs rounded-lg cursor-pointer transition active:scale-98"
          >
            <Plus className="h-3.5 w-3.5" />
            <span>Add Kiran (104)</span>
          </button>
          <button
            onClick={removeSuresh}
            disabled={!employees.some(e => e.id === 102)}
            className="flex-1 flex items-center justify-center gap-1 py-2 bg-[#0F172A] hover:bg-slate-800 disabled:opacity-30 border border-slate-800 text-slate-350 hover:text-red-400 font-bold text-xs rounded-lg cursor-pointer transition active:scale-98"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Remove Suresh (102)</span>
          </button>
        </div>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Loop & Key Inspector</h4>
            <span className="text-[9px] text-text-muted">Array.map loop</span>
          </div>

          <div className="space-y-2 text-xs bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed text-slate-300">
            <div>
              employees.<span className="text-purple-400">map</span>(emp =&gt; (
            </div>
            <div className="pl-4 text-slate-350">
              &lt;<span className="text-red-400">EmployeeCard</span>
            </div>
            <div className="pl-8 text-amber-400">
              key=&#123;emp.id&#125;
            </div>
            <div className="pl-8 text-amber-400">
              name=&#123;emp.name&#125;
            </div>
            <div className="pl-4 text-slate-350">
              /&gt;
            </div>
            <div>));</div>
          </div>

          {log && (
            <motion.div
              key={log}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] text-accent bg-slate-950 border border-slate-900 p-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Info className="h-3.5 w-3.5 text-accent animate-none" />
              <span>{log}</span>
            </motion.div>
          )}
        </div>
        <p className="text-[10px] text-text-muted font-sans leading-relaxed pt-4 border-t border-slate-900">
          Keys serve as identifiers for React. Because each employee has an ID as its key, React knows Suresh (102) was removed and Kiran (104) was added, without re-rendering Ravi (101) or Priya (103)!
        </p>
      </div>
    </div>
  );
}

// 9. Virtual DOM Blueprint Demo (Episode 9)
function VirtualDomBlueprintDemo() {
  const [count, setCount] = useState(0);
  const [stage, setStage] = useState('idle'); // 'idle', 'vdom', 'realdom'

  const handleIncrement = () => {
    setStage('vdom');
    setTimeout(() => {
      setStage('realdom');
      setCount(c => c + 1);
      setTimeout(() => {
        setStage('idle');
      }, 600);
    }, 800);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      {/* Blueprint (Virtual DOM) */}
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[340px]">
        <div>
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-800">
            <h4 className="text-xs font-bold text-sky-400 font-heading uppercase tracking-wider">📄 Virtual DOM: Office Blueprint</h4>
            <span className="rounded bg-sky-950/40 px-2 py-0.5 text-[9px] font-semibold text-sky-400 border border-sky-500/20">In-Memory Copy</span>
          </div>

          <div className="bg-slate-950 border border-slate-900 rounded-xl p-6 h-36 flex flex-col justify-center relative font-mono text-xs overflow-hidden">
            {stage === 'vdom' && (
              <div className="absolute inset-0 bg-sky-550/5 animate-pulse border border-sky-400/30 rounded-xl" />
            )}
            <div className="space-y-2">
              <div className="text-slate-500">&lt;div className="app"&gt;</div>
              <div className="pl-4 flex items-center gap-1.5">
                <span className="text-slate-500">&lt;h1&gt;Count:</span>
                <span className={`px-2 py-0.5 rounded font-bold transition-all duration-300 ${stage === 'vdom' ? 'bg-sky-400 text-slate-950 scale-110 font-extrabold' : 'text-sky-400'
                  }`}>
                  {stage === 'vdom' ? count + 1 : count}
                </span>
                <span className="text-slate-500">&lt;/h1&gt;</span>
              </div>
              <div className="text-slate-500">&lt;/div&gt;</div>
            </div>
            {stage === 'vdom' && (
              <div className="absolute bottom-2 right-2 text-[9px] font-bold text-sky-400 animate-bounce">
                Diffing copy... change found!
              </div>
            )}
          </div>
        </div>

        <button
          onClick={handleIncrement}
          disabled={stage !== 'idle'}
          className="w-full py-2.5 bg-primary text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition disabled:opacity-40"
        >
          {stage === 'vdom' ? 'Creating Blueprint...' : stage === 'realdom' ? 'Updating Browser DOM...' : 'Trigger Change (setCount)'}
        </button>
      </div>

      {/* Real DOM */}
      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[340px]">
        <div>
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-800">
            <h4 className="text-xs font-bold text-emerald-400 font-heading uppercase tracking-wider">🏢 Real DOM: Browser UI</h4>
            <span className="rounded bg-emerald-950/40 px-2 py-0.5 text-[9px] font-semibold text-emerald-400 border border-emerald-500/20">Rendered Webpage</span>
          </div>

          <div className="bg-slate-950 border border-slate-900 rounded-xl p-6 h-36 flex flex-col items-center justify-center relative overflow-hidden">
            {stage === 'realdom' && (
              <div className="absolute inset-0 bg-emerald-500/5 animate-pulse border border-emerald-400/30 rounded-xl" />
            )}
            <div className="text-center space-y-2">
              <span className="text-[10px] text-text-muted uppercase tracking-wider block">Browser Window Preview</span>
              <div className={`text-3xl font-extrabold font-mono transition-all duration-300 ${stage === 'realdom' ? 'text-emerald-400 scale-105' : 'text-text-main'
                }`}>
                Count: {count}
              </div>
            </div>
            {stage === 'realdom' && (
              <div className="absolute bottom-2 right-2 text-[9px] font-bold text-emerald-400 animate-pulse">
                Selective Node Paint!
              </div>
            )}
          </div>
        </div>

        <div className="text-[10px] text-text-muted leading-relaxed font-sans pt-4 border-t border-slate-900">
          When you click change, React drafts the new blueprint value (Virtual DOM) first, finds the exact diff node, and then updates *only* that heading node in the actual Browser DOM, saving full page repaint.
        </div>
      </div>
    </div>
  );
}

// 10. Reconciliation Manager Demo (Episode 10)
function ReconciliationManagerDemo() {
  const [count, setCount] = useState(5);
  const [stage, setStage] = useState('idle'); // 'idle', 'comparing', 'patching'

  const handleUpdate = () => {
    setStage('comparing');
    setTimeout(() => {
      setStage('patching');
      setCount(c => c + 1);
      setTimeout(() => {
        setStage('idle');
      }, 500);
    }, 900);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
        <div>
          <div className="flex justify-between items-center mb-4 pb-2 border-b border-slate-800">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Smart Manager: Reconciliation</h4>
            <span className="rounded bg-amber-950/40 px-2 py-0.5 text-[9px] font-semibold text-warning border border-amber-500/20">Diffing Trees</span>
          </div>

          <div className="h-44 bg-[#020617] border border-slate-850 rounded-xl flex items-center justify-center p-4 relative overflow-hidden select-none font-mono text-[10px]">
            {stage === 'comparing' && (
              <div className="absolute inset-0 bg-amber-500/5 animate-pulse border border-amber-550/20 rounded-xl flex items-center justify-center z-10">
                <span className="text-warning text-xs font-bold font-heading uppercase tracking-widest px-3 py-1.5 bg-slate-900 border border-amber-500/20 rounded-lg animate-bounce shadow-xl">
                  Reconciliation: Analyzing Diff...
                </span>
              </div>
            )}

            <div className="grid grid-cols-3 gap-2 w-full text-center relative z-0">
              <div className="p-2 border border-slate-800 bg-slate-900/60 rounded flex flex-col items-center justify-center">
                <span className="text-purple-400">&lt;Dashboard /&gt;</span>
                <span className="text-[8px] text-text-muted mt-1">Node Type: Component</span>
              </div>

              <div className={`p-2 border rounded flex flex-col items-center justify-center transition-all duration-300 ${stage === 'patching'
                ? 'border-emerald-400 bg-emerald-950/20 scale-105'
                : 'border-slate-800 bg-slate-900/60'
                }`}>
                <span className={`${stage === 'patching' ? 'text-emerald-400' : 'text-slate-350'}`}>&lt;h2&gt;</span>
                <span className="font-bold text-primary font-sans">Val: {stage === 'comparing' ? count + 1 : count}</span>
                <span className={`${stage === 'patching' ? 'text-emerald-400' : 'text-slate-350'}`}>&lt;/h2&gt;</span>
              </div>

              <div className="p-2 border border-slate-800 bg-slate-900/60 rounded flex flex-col items-center justify-center">
                <span className="text-slate-400">&lt;button&gt;</span>
                <span className="text-[8px] text-text-muted mt-1">No Changes</span>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleUpdate}
          disabled={stage !== 'idle'}
          className="w-full py-2.5 bg-accent hover:bg-amber-400 text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition disabled:opacity-40 animate-none"
        >
          {stage === 'comparing' ? 'Reconciler analyzing tree...' : stage === 'patching' ? 'Patching DOM node...' : 'Add Notification (setCount)'}
        </button>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900 font-mono">
            <h4 className="text-xs font-bold text-emerald-400 font-heading uppercase tracking-wider">DOM update patches</h4>
            <span className="text-[9px] text-text-muted">Reconciliation Decisions</span>
          </div>

          <div className="space-y-2 text-xs font-mono bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed text-left text-slate-300">
            <div className="text-[10px] text-text-muted uppercase border-b border-slate-900 pb-1.5 mb-2 font-sans font-bold">Smart Manager Report:</div>
            <div>
              - Checking Node Type: <span className="text-purple-400">Dashboard</span> (Match)
            </div>
            <div>
              - Checking Node Type: <span className="text-emerald-400">h2</span> (Match)
            </div>
            <div>
              - Diffing Children value: <span className="text-warning">"{count}"</span> vs <span className="text-emerald-400">"{count + 1}"</span>
            </div>
            <div className="text-emerald-400 font-semibold pt-1 text-[11px]">
              ➜ Decision: Update count value node. Do NOT recreate H2 or Dashboard!
            </div>
          </div>
        </div>
        <p className="text-[10px] text-text-muted leading-relaxed font-sans mt-4 pt-4 border-t border-slate-900 text-left">
          The smart Reconciler algorithm runs deep structure checks. If components have matching structures, React avoids reconstructing them. It just modifies the text node value directly, yielding the highest possible speed!
        </p>
      </div>
    </div>
  );
}

// 11. Hooks Access Card Demo (Episode 11)
function HooksAccessCardDemo() {
  const [activeHook, setActiveHook] = useState(null);
  const [swiping, setSwiping] = useState(false);
  const [log, setLog] = useState('');

  const handleSwipe = (hookName, deptName, desc) => {
    setSwiping(true);
    setLog(`Swiping ${hookName} Access Card...`);
    setActiveHook(null);
    setTimeout(() => {
      setSwiping(false);
      setActiveHook({ hookName, deptName, desc });
      setLog(`Access Granted! Welcome to the ${deptName}!`);
    }, 600);
  };

  const hooks = [
    { name: 'useState()', dept: 'State Department', desc: 'Allows functional components to store and update local memory cells.' },
    { name: 'useEffect()', dept: 'Effects Department', desc: 'Runs side effects (API calls, timers, listeners) after the component renders.' },
    { name: 'useContext()', dept: 'Context Department', desc: 'Broadcasts data globally to any nested child without using props.' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[340px]">
        <div>
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Hooks Card Rack</h4>
          <div className="space-y-2">
            {hooks.map((h) => (
              <button
                key={h.name}
                onClick={() => handleSwipe(h.name, h.dept, h.desc)}
                disabled={swiping}
                className="w-full flex items-center justify-between p-3 bg-slate-900 border border-slate-800 rounded-lg hover:border-primary/30 transition text-left cursor-pointer group"
              >
                <div className="flex items-center gap-2.5">
                  <span className="h-2 w-2 rounded-full bg-primary group-hover:scale-125 transition-transform" />
                  <span className="font-mono text-xs font-bold text-text-main">{h.name}</span>
                </div>
                <span className="text-[10px] text-text-muted font-mono bg-slate-950 px-2 py-0.5 border border-slate-850 rounded">Swipe Card</span>
              </button>
            ))}
          </div>
        </div>
        <p className="text-[10px] text-text-muted mt-4 pt-4 border-t border-slate-900">
          *Notice: Clicking a Hook card simulates swiping the access token to authenticate entry into its React engine department!
        </p>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[340px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Department Access Reader</h4>
            <span className="text-[9px] text-text-muted">Swipe Status</span>
          </div>

          <div className="h-32 bg-slate-950 border border-slate-900 rounded-lg p-4 flex flex-col justify-center items-center text-center relative overflow-hidden">
            {swiping ? (
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 1.2, ease: 'linear' }}
                className="h-7 w-7 border-2 border-accent border-t-transparent rounded-full"
              />
            ) : activeHook ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-1.5"
              >
                <div className="text-[9px] font-bold tracking-wider text-emerald-400 bg-emerald-950/20 border border-emerald-500/20 px-2 py-0.5 rounded-full inline-block">
                  AUTHENTICATED
                </div>
                <h5 className="text-sm font-bold font-heading text-text-main">{activeHook.deptName}</h5>
                <p className="text-[10px] text-text-muted leading-relaxed font-sans max-w-xs">
                  {activeHook.desc}
                </p>
              </motion.div>
            ) : (
              <span className="text-xs text-text-muted italic">Waiting for access card swipe...</span>
            )}
          </div>

          {log && (
            <div className="text-[10px] text-accent bg-slate-950 border border-slate-900 p-2.5 rounded-lg flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5" />
              <span>{log}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 12. useState Locker Demo (Episode 12)
function UseStateLockerDemo() {
  const [realCount, setRealCount] = useState(0);
  const [directMutatedCount, setDirectMutatedCount] = useState(0);
  const [log, setLog] = useState('');
  const [flashing, setFlashing] = useState(false);

  // Simulated direct variable modification (which React won't see)
  const handleDirectMutation = () => {
    // Modify helper directly without using setter
    setDirectMutatedCount(prev => {
      const next = prev + 1;
      setLog(`Local Mutation: count = ${next} written, but no re-render was scheduled! React is blind to this!`);
      return next;
    });
  };

  const handleSetterKey = () => {
    setRealCount(prev => {
      const next = prev + 1;
      setLog(`setCount(${next}) called! State locker updated & re-render triggered!`);
      return next;
    });
    setFlashing(true);
    setTimeout(() => setFlashing(false), 500);
  };

  const handleReset = () => {
    setRealCount(0);
    setDirectMutatedCount(0);
    setLog('State lockers reset.');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">React State Locker Room</h4>
            <button onClick={handleReset} className="text-[10px] font-bold text-text-muted hover:text-primary transition cursor-pointer">
              Reset Lockers
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {/* Direct variable locker */}
            <div className="p-4 bg-slate-950 border border-slate-900 rounded-xl text-center flex flex-col justify-center min-h-[140px]">
              <span className="text-[9px] font-mono text-red-400 uppercase font-bold tracking-wider mb-2">Direct Mutation Locker</span>
              <div className="text-3xl font-extrabold text-slate-500 font-mono">
                {realCount}
              </div>
              <span className="text-[8px] text-text-muted mt-2 block">
                Local value: {directMutatedCount} (Invisible to UI)
              </span>
            </div>

            {/* SetCount key locker */}
            <div className={`p-4 bg-slate-950 border rounded-xl text-center flex flex-col justify-center min-h-[140px] transition-all duration-300 ${flashing ? 'border-primary shadow-lg shadow-primary/20 scale-[1.01]' : 'border-slate-850'
              }`}>
              <span className="text-[9px] font-mono text-primary uppercase font-bold tracking-wider mb-2">setCount Key Locker</span>
              <div className="text-3xl font-extrabold text-primary font-mono">
                {realCount}
              </div>
              <span className="text-[8px] text-text-muted mt-2 block">
                State value: {realCount} (Synced to UI)
              </span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-900">
          <button
            onClick={handleDirectMutation}
            className="flex-1 py-2 bg-red-950/20 hover:bg-red-950/40 border border-red-500/20 text-red-400 font-bold text-xs rounded-lg cursor-pointer transition"
          >
            Direct Mutation (+1)
          </button>
          <button
            onClick={handleSetterKey}
            className="flex-1 py-2 bg-primary/10 hover:bg-primary/25 border border-primary/20 text-primary font-bold text-xs rounded-lg cursor-pointer transition"
          >
            Use setCount Key (+1)
          </button>
        </div>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Locker State Inspector</h4>
            <span className="text-[9px] text-text-muted">useState updates</span>
          </div>

          <div className="space-y-2 text-xs bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed text-slate-350">
            <div>
              <span className="text-purple-400">const</span> [count, setCount] = <span className="text-sky-400">useState</span>(<span className="text-amber-400">0</span>);
            </div>
            <div className="text-text-muted pt-2 border-t border-slate-900">
              - Value count: <span className="text-primary font-bold">{realCount}</span>
            </div>
            <div>
              - Updater setCount: <span className="text-accent italic">&lt;Locker Key Function&gt;</span>
            </div>
          </div>

          {log && (
            <motion.div
              key={log}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] text-accent bg-slate-950 border border-slate-900 p-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Info className="h-3.5 w-3.5 text-accent animate-none" />
              <span>{log}</span>
            </motion.div>
          )}
        </div>
        <p className="text-[10px] text-text-muted font-sans leading-relaxed pt-4 border-t border-slate-900">
          Notice: Mutating the local variable directly updates its reference value, but React remains unaware. Calling `setCount` updates the locker value and schedules a re-render.
        </p>
      </div>
    </div>
  );
}

// 13. useEffect Maintenance Demo (Episode 13)
function UseEffectMaintenanceDemo() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(0);
  const [depType, setDepType] = useState('count'); // 'empty', 'none', 'count'
  const [log, setLog] = useState('');
  const [crewFlashing, setCrewFlashing] = useState(false);

  // Trigger effect simulator whenever states update
  useEffect(() => {
    if (depType === 'none') {
      triggerCrew('Render Trigger: Running maintenance routine...');
    } else if (depType === 'count') {
      triggerCrew('Dependency Trigger: count variable updated!');
    }
  }, [count, otherState, depType]);

  // Handle Mount logic only
  useEffect(() => {
    triggerCrew('Mount Trigger: Cleaned office on initial load!');
  }, []);

  const triggerCrew = (msg) => {
    setLog(msg);
    setCrewFlashing(true);
    setTimeout(() => setCrewFlashing(false), 500);
  };

  const handleIncrementCount = () => {
    setCount(c => c + 1);
    if (depType === 'empty') {
      setLog('Render: count updated. Maintenance bypassed due to dependency list []!');
    }
  };

  const handleIncrementOther = () => {
    setOtherState(o => o + 1);
    if (depType === 'count') {
      setLog('Render: unrelated state changed. Maintenance bypassed due to [count] dependency.');
    } else if (depType === 'empty') {
      setLog('Render: unrelated state changed. Maintenance bypassed due to [] dependency.');
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[360px]">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Maintenance Crew Scheduler</h4>
            <div className="flex gap-1 border border-slate-800 rounded-lg p-0.5 bg-slate-900/60">
              {['empty', 'none', 'count'].map((d) => (
                <button
                  key={d}
                  onClick={() => setDepType(d)}
                  className={`px-2 py-0.5 rounded text-[9px] font-bold cursor-pointer transition ${depType === d ? 'bg-primary text-[#020617]' : 'text-text-muted hover:text-text-main'
                    }`}
                >
                  {d === 'empty' ? '[]' : d === 'none' ? 'None' : '[count]'}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="p-3 bg-slate-950 border border-slate-900 rounded-lg text-center">
              <span className="text-[9px] text-text-muted uppercase block mb-1">State: count</span>
              <span className="text-2xl font-bold font-mono text-primary">{count}</span>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-900 rounded-lg text-center">
              <span className="text-[9px] text-text-muted uppercase block mb-1">State: unrelated</span>
              <span className="text-2xl font-bold font-mono text-accent">{otherState}</span>
            </div>
          </div>

          <div className={`p-4 bg-[#020617] border rounded-xl text-center transition-all duration-300 ${crewFlashing ? 'border-emerald-400 bg-emerald-950/20 shadow-md shadow-emerald-500/10' : 'border-slate-850'
            }`}>
            <span className="text-[10px] font-mono text-text-muted block mb-1">Maintenance Crew Action</span>
            <span className={`text-xs font-bold font-heading ${crewFlashing ? 'text-emerald-400' : 'text-slate-400'}`}>
              {crewFlashing ? '🧹 Cleaning crew is executing!' : 'Crew in closet (Standby)'}
            </span>
          </div>
        </div>

        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-900">
          <button
            onClick={handleIncrementCount}
            className="flex-1 py-2 bg-slate-900 border border-slate-800 text-text-main font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition"
          >
            Update count State
          </button>
          <button
            onClick={handleIncrementOther}
            className="flex-1 py-2 bg-slate-900 border border-slate-800 text-text-main font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition"
          >
            Update unrelated State
          </button>
        </div>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[360px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Effect Inspector</h4>
            <span className="text-[9px] text-text-muted">useEffect Hook</span>
          </div>

          <div className="space-y-2 text-xs bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed text-slate-350">
            <div>
              <span className="text-sky-400">useEffect</span>(() =&gt; &#123;
            </div>
            <div className="pl-4 text-emerald-400">
              runMaintenance();
            </div>
            <div>
              &#125;, <span className="text-amber-400">{
                depType === 'empty' ? '[]' : depType === 'none' ? '' : '[count]'
              }</span>);
            </div>
          </div>

          {log && (
            <motion.div
              key={log}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] text-accent bg-slate-950 border border-slate-900 p-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Info className="h-3.5 w-3.5 text-accent animate-none" />
              <span>{log}</span>
            </motion.div>
          )}
        </div>
        <p className="text-[10px] text-text-muted font-sans leading-relaxed pt-4 border-t border-slate-900">
          Change dependencies using selectors. An empty dependency `[]` triggers the effect *only on initial mount*. `None` runs it after every single render. `[count]` restricts runs only to when count updates.
        </p>
      </div>
    </div>
  );
}

// 14. useEffect Cleanup Demo (Episode 14)
function UseEffectCleanupDemo() {
  const [mounted, setMounted] = useState(true);
  const [logs, setLogs] = useState(['Initial: Livestream component mounted.']);

  const addLog = (msg) => {
    setLogs(prev => [msg, ...prev.slice(0, 4)]);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[320px]">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Office CCTV Livestream</h4>
            <button
              onClick={() => {
                if (mounted) {
                  addLog('🧹 Cleanup Trigger: return () => stopCamera() called by React.');
                } else {
                  addLog('Mount Trigger: Camera feed initialized.');
                }
                setMounted(!mounted);
              }}
              className={`px-3 py-1 text-[10px] font-bold rounded-lg transition cursor-pointer border ${mounted ? 'bg-red-950/20 border-red-500/20 text-red-400' : 'bg-emerald-950/20 border-emerald-500/20 text-emerald-400'
                }`}
            >
              {mounted ? 'Unmount (Close App)' : 'Mount (Open App)'}
            </button>
          </div>

          <div className="h-36 bg-[#020617] border border-slate-850 rounded-xl flex flex-col items-center justify-center p-6 relative overflow-hidden text-center">
            {mounted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="space-y-1.5"
              >
                <div className="h-2 w-2 bg-red-500 rounded-full animate-ping mx-auto" />
                <span className="text-xs font-bold text-text-main block">Camera Livestream Live 📹</span>
                <span className="text-[9px] text-text-muted">Listening for visitor motion signals...</span>
              </motion.div>
            ) : (
              <div className="space-y-1 text-slate-500">
                <span className="text-xl">📹 Off</span>
                <span className="text-[10px] text-text-muted block">Camera Offline. Listeners removed.</span>
              </div>
            )}
          </div>
        </div>
        <p className="text-[10px] text-text-muted pt-4 border-t border-slate-900">
          Unmounting the component simulates navigating away from the page, triggering the return cleanup function!
        </p>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[320px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Closing Routine Log</h4>
            <span className="text-[9px] text-text-muted">Memory cleanup</span>
          </div>

          <div className="space-y-1.5 text-[11px] bg-slate-950 p-4 rounded-lg border border-slate-900 min-h-[140px]">
            {logs.map((l, i) => (
              <div key={i} className={`flex items-start gap-1.5 ${i === 0 ? 'text-primary font-bold' : 'text-slate-500'}`}>
                <span>&gt;</span>
                <span>{l}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

// 15. useRef Locker Key Demo (Episode 15)
function UseRefLockerKeyDemo() {
  const [stateCount, setStateCount] = useState(0);
  const refCount = useRef(0);
  const [refValRendered, setRefValRendered] = useState(0);
  const [log, setLog] = useState('');
  const [flashing, setFlashing] = useState('');

  const incrementState = () => {
    setStateCount(prev => prev + 1);
    setLog(`State Count updated to ${stateCount + 1}. Re-render triggered!`);
    setFlashing('state');
    setTimeout(() => setFlashing(''), 300);
  };

  const incrementRef = () => {
    refCount.current += 1;
    setLog(`Ref Count updated to ${refCount.current} (.current). Silence! No re-render triggered.`);
    setFlashing('ref');
    setTimeout(() => setFlashing(''), 300);
  };

  const forceRender = () => {
    setRefValRendered(refCount.current);
    setLog('Forcing component re-render. Ref values synchronized to display.');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
        <div>
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Locker count values</h4>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className={`p-4 bg-slate-950 border rounded-xl text-center flex flex-col justify-center transition-all ${flashing === 'state' ? 'border-primary scale-102 bg-primary/5' : 'border-slate-900'
              }`}>
              <span className="text-[9px] text-primary uppercase font-bold tracking-wider block mb-1">State Count</span>
              <span className="text-3xl font-extrabold text-primary font-mono">{stateCount}</span>
              <span className="text-[8px] text-text-muted mt-1 block">Renders on change</span>
            </div>

            <div className={`p-4 bg-slate-950 border rounded-xl text-center flex flex-col justify-center transition-all ${flashing === 'ref' ? 'border-accent scale-102 bg-accent/5' : 'border-slate-900'
              }`}>
              <span className="text-[9px] text-accent uppercase font-bold tracking-wider block mb-1">Ref Count</span>
              <span className="text-3xl font-extrabold text-slate-500 font-mono">{refCount.current}</span>
              <span className="text-[8px] text-text-muted mt-1 block">Silent (Matches: {refCount.current})</span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-slate-900">
          <div className="flex gap-2">
            <button
              onClick={incrementState}
              className="flex-1 py-2 bg-primary/10 hover:bg-primary/25 border border-primary/20 text-primary font-bold text-xs rounded-lg cursor-pointer transition"
            >
              Increment State
            </button>
            <button
              onClick={incrementRef}
              className="flex-1 py-2 bg-accent/10 hover:bg-accent/25 border border-accent/20 text-accent font-bold text-xs rounded-lg cursor-pointer transition"
            >
              Increment Ref
            </button>
          </div>
          <button
            onClick={forceRender}
            className="w-full py-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-text-muted hover:text-text-main text-[10px] font-bold rounded-lg cursor-pointer transition"
          >
            Force Re-render (Sync Display)
          </button>
        </div>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Silent Storage Inspector</h4>
            <span className="text-[9px] text-text-muted">State vs Ref</span>
          </div>

          <div className="space-y-2 text-xs bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed text-slate-350">
            <div>
              <span className="text-purple-400">const</span> countRef = <span className="text-sky-400">useRef</span>(<span className="text-amber-400">0</span>);
            </div>
            <div className="text-text-muted pt-2 border-t border-slate-900">
              - Value inside .current: <span className="text-accent font-bold">{refCount.current}</span>
            </div>
            <div>
              - Updates trigger re-renders: <span className="text-red-400 font-bold">FALSE</span>
            </div>
          </div>

          {log && (
            <motion.div
              key={log}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] text-accent bg-slate-950 border border-slate-900 p-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Info className="h-3.5 w-3.5 text-accent animate-none" />
              <span>{log}</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

// 16. useMemo Accountant Demo (Episode 16)
function UseMemoAccountantDemo() {
  const [count, setCount] = useState(0);
  const [multiplier, setMultiplier] = useState(1);
  const [loading, setLoading] = useState(false);
  const [log, setLog] = useState('');
  const [calcTime, setCalcTime] = useState(0);

  // Expensive calculation memoized
  const expensiveTotal = useMemo(() => {
    // Return cached immediately if not in recalculate trigger
    return (count * 10000) * multiplier;
  }, [count, multiplier]);

  const triggerCalculation = () => {
    setLoading(true);
    setLog('Accountant: Computing expensive formula (re-running loops)...');
    setCalcTime(0);
    setTimeout(() => {
      setLoading(false);
      setCalcTime(1200); // Simulated calculation latency
      setLog(`Accountant: Done! Formula computed in 1200ms. Result cached!`);
    }, 1000);
  };

  const triggerCachedCall = () => {
    setCalcTime(0);
    setLog(`Accountant: Cached! Report retrieved instantly from drawer (0ms).`);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Accountant Calculator Drawer</h4>
            <div className="flex items-center gap-1">
              <span className="text-[9px] text-text-muted">Factor:</span>
              <input
                type="number"
                value={multiplier}
                onChange={(e) => {
                  setMultiplier(Number(e.target.value));
                  setLog('Inputs changed. Accountant drawer invalidated!');
                }}
                className="w-10 bg-slate-900 border border-slate-800 rounded px-1.5 py-0.5 text-xs text-center text-primary font-bold outline-none"
              />
            </div>
          </div>

          <div className="space-y-3 bg-[#020617] border border-slate-850 p-4 rounded-xl min-h-[160px] flex flex-col justify-center items-center text-center">
            {loading ? (
              <div className="space-y-2 text-center w-full px-8">
                <span className="text-[10px] text-warning uppercase font-bold animate-pulse">Running Heavy Sum Loops...</span>
                <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden">
                  <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1 }} className="h-full bg-warning" />
                </div>
              </div>
            ) : (
              <>
                <span className="text-[9px] text-text-muted uppercase tracking-wider">Cached Total Salary Result</span>
                <div className="text-3xl font-extrabold font-mono text-primary bg-slate-950 px-6 py-2.5 rounded-xl border border-slate-900 mt-1">
                  ${expensiveTotal.toLocaleString()}
                </div>
                {calcTime > 0 && (
                  <span className="text-[9px] text-emerald-400 mt-2 font-mono">Completed in {calcTime}ms</span>
                )}
              </>
            )}
          </div>
        </div>

        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-900">
          <button
            onClick={triggerCalculation}
            disabled={loading}
            className="flex-1 py-2.5 bg-primary text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition disabled:opacity-40"
          >
            Force Recalculate (Expensive)
          </button>
          <button
            onClick={triggerCachedCall}
            disabled={loading}
            className="flex-1 py-2.5 bg-slate-900 border border-slate-800 text-slate-350 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition"
          >
            Request Report (Cache check)
          </button>
        </div>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Drawer Cache Log</h4>
            <span className="text-[9px] text-text-muted">Memoized Result</span>
          </div>

          <div className="space-y-2 text-xs bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed text-slate-350">
            <div>
              <span className="text-purple-400">const</span> total = <span className="text-sky-400">useMemo</span>(() =&gt; &#123;
            </div>
            <div className="pl-4 text-slate-400">
              <span className="text-purple-400">return</span> runHeavySumLoop(multiplier);
            </div>
            <div>
              &#125;, [multiplier]);
            </div>
          </div>

          {log && (
            <motion.div
              key={log}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] text-accent bg-slate-950 border border-slate-900 p-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Info className="h-3.5 w-3.5 text-accent animate-none" />
              <span>{log}</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

// 17. useCallback HR Record Demo (Episode 17)
function UseCallbackHrRecordDemo() {
  const [count, setCount] = useState(0);
  const [otherState, setOtherState] = useState(0);
  const [log, setLog] = useState('');

  // Recreated on every render
  const standardCallback = () => {
    console.log('Standard callback trigger');
  };

  // Saved in cabinet
  const memoizedCallback = useCallback(() => {
    console.log('Memoized callback trigger');
  }, []);

  // Track function identities using ref
  const lastStandardRef = useRef(standardCallback);
  const lastMemoizedRef = useRef(memoizedCallback);

  useEffect(() => {
    if (count > 0 || otherState > 0) {
      const standardRecreated = lastStandardRef.current !== standardCallback;
      const memoizedRecreated = lastMemoizedRef.current !== memoizedCallback;

      lastStandardRef.current = standardCallback;
      lastMemoizedRef.current = memoizedCallback;

      setLog(
        `Render Triggered! Standard: ${standardRecreated ? 'Recreated 🚨 (New reference)' : 'Reused ✅'
        } | useCallback: ${memoizedRecreated ? 'Recreated 🚨' : 'Reused ✅ (Same reference)'
        }`
      );
    }
  }, [count, otherState]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
        <div>
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">HR Employee Cabinet</h4>

          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="p-3 bg-slate-950 border border-slate-900 rounded-lg text-center">
              <span className="text-[9px] text-slate-400 block mb-1">Standard Callback</span>
              <span className="text-[10px] text-red-400 font-bold block bg-red-950/20 border border-red-500/10 py-1 rounded">Re-instantiated</span>
            </div>
            <div className="p-3 bg-slate-950 border border-slate-900 rounded-lg text-center">
              <span className="text-[9px] text-slate-400 block mb-1">useCallback</span>
              <span className="text-[10px] text-emerald-400 font-bold block bg-emerald-950/20 border border-emerald-500/10 py-1 rounded">Retained Equality</span>
            </div>
          </div>
        </div>

        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-900">
          <button
            onClick={() => setCount(c => c + 1)}
            className="flex-1 py-2.5 bg-primary text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition"
          >
            Increment Count ({count})
          </button>
          <button
            onClick={() => setOtherState(o => o + 1)}
            className="flex-1 py-2.5 bg-slate-900 border border-slate-800 text-slate-350 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition"
          >
            Unrelated Update ({otherState})
          </button>
        </div>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">HR Cabinet Identity Log</h4>
            <span className="text-[9px] text-text-muted">Function Referential check</span>
          </div>

          <div className="space-y-2 text-xs bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed text-slate-350">
            <div>
              <span className="text-purple-400">const</span> handleClick = <span className="text-sky-400">useCallback</span>(() =&gt; &#123;
            </div>
            <div className="pl-4 text-emerald-400">
              console.log("Clicked");
            </div>
            <div>
              &#125;, []);
            </div>
          </div>

          {log && (
            <motion.div
              key={log}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] text-accent bg-slate-950 border border-slate-900 p-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Info className="h-3.5 w-3.5 text-accent animate-none" />
              <span>{log}</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

// 18. Context API Circular Demo (Episode 18)
function ContextApiCircularDemo() {
  const [dressCode, setDressCode] = useState('Casual'); // 'Casual', 'Blue Shirt'
  const [routingMode, setRoutingMode] = useState(null); // 'drilling', 'context'
  const [animationStep, setAnimationStep] = useState(0);

  const handlePropDrilling = () => {
    setRoutingMode('drilling');
    setAnimationStep(0);
    setDressCode('Casual');
  };

  const handleContextBroadcast = () => {
    setRoutingMode('context');
    setDressCode('Blue Shirt');
    setAnimationStep(5);
  };

  useEffect(() => {
    if (routingMode === 'drilling') {
      const interval = setInterval(() => {
        setAnimationStep((prev) => {
          if (prev >= 4) {
            setDressCode('Blue Shirt');
            clearInterval(interval);
            return 4;
          }
          return prev + 1;
        });
      }, 700);
      return () => clearInterval(interval);
    }
  }, [routingMode]);

  const resetCode = () => {
    setDressCode('Casual');
    setRoutingMode(null);
    setAnimationStep(0);
  };

  const layers = ['CEO', 'Manager', 'Team Lead', 'Senior', 'Junior'];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Dress Code Circular Broadcast</h4>
            <button onClick={resetCode} className="text-[10px] font-bold text-text-muted hover:text-primary transition cursor-pointer">
              Reset Code
            </button>
          </div>

          {/* Org structure layout */}
          <div className="space-y-1.5 bg-[#020617] border border-slate-850 p-4 rounded-xl min-h-[170px] flex flex-col justify-center">
            {layers.map((layer, idx) => {
              const activeDrilled = routingMode === 'drilling' && animationStep >= idx;
              const activeContext = routingMode === 'context';
              const wearsBlue = dressCode === 'Blue Shirt' && (activeContext || activeDrilled);

              return (
                <div
                  key={layer}
                  style={{ marginLeft: `${idx * 12}px` }}
                  className={`px-3 py-1 border rounded-lg text-[10px] font-bold flex items-center justify-between transition-all duration-300 ${wearsBlue
                    ? 'border-sky-500 bg-sky-950/20 text-sky-400'
                    : 'border-slate-850 bg-slate-900/30 text-slate-400'
                    }`}
                >
                  <span>{layer}</span>
                  {wearsBlue ? (
                    <span className="text-[9px] font-mono uppercase bg-sky-900/30 px-1.5 py-0.5 rounded">Wears Blue</span>
                  ) : (
                    <span className="text-[9px] font-mono text-text-muted">Casual Dress</span>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-900">
          <button
            onClick={handlePropDrilling}
            className="flex-1 py-2 bg-slate-900 border border-slate-800 text-slate-350 hover:text-text-main font-bold text-xs rounded-lg cursor-pointer transition"
          >
            Prop Drilling (Step-by-step)
          </button>
          <button
            onClick={handleContextBroadcast}
            className="flex-1 py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition"
          >
            Context Broadcast (Instant)
          </button>
        </div>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Broadcaster Engine</h4>
            <span className="text-[9px] text-text-muted">circular circular circular</span>
          </div>

          <div className="space-y-2 text-xs bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed text-slate-350 text-left">
            <div>
              &lt;<span className="text-red-400">ThemeContext.Provider</span> <span className="text-amber-400">value</span>=<span className="text-emerald-400">"Dark"</span>&gt;
            </div>
            <div className="pl-4">
              &lt;<span className="text-red-400">App</span> /&gt;
            </div>
            <div>
              &lt;/<span className="text-red-400">ThemeContext.Provider</span>&gt;
            </div>
          </div>

          {routingMode && (
            <div className="text-[10px] text-accent bg-slate-950 border border-slate-900 p-2.5 rounded-lg flex items-center gap-1.5">
              <Info className="h-3.5 w-3.5 text-accent" />
              <span>
                {routingMode === 'drilling'
                  ? 'Drilling: Parcel package crawling slowly through intermediate managers...'
                  : 'Context API: circular email broadcast! All departments received dressCode: "Blue Shirt" instantly!'}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 19. Redux Control Room Demo (Episode 19)
function ReduxControlRoomDemo() {
  const [cartItems, setCartItems] = useState([]);
  const [log, setLog] = useState('');
  const [flashing, setFlashing] = useState(false);

  const dispatchAdd = (name, price) => {
    setCartItems(prev => [...prev, { name, price }]);
    setLog(`Dispatched: { type: "addItem", payload: "${name}" } to Redux Store.`);
    setFlashing(true);
    setTimeout(() => setFlashing(false), 500);
  };

  const dispatchClear = () => {
    setCartItems([]);
    setLog('Dispatched: { type: "clearCart" } to Redux Store.');
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 text-left font-sans">
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[360px]">
        <div>
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Global Redux Store</h4>
            <button onClick={dispatchClear} className="text-[10px] font-bold text-text-muted hover:text-primary transition cursor-pointer">
              Clear Store
            </button>
          </div>

          {/* Central database dashboard screen */}
          <div className={`p-4 bg-[#020617] border rounded-2xl transition-all duration-300 ${flashing ? 'border-primary shadow-lg shadow-primary/20 scale-[1.01]' : 'border-slate-850'
            }`}>
            <span className="text-[10px] font-mono text-text-muted uppercase block text-center mb-2">Central Control Database</span>
            <div className="space-y-1.5 max-h-[120px] overflow-y-auto pr-1">
              {cartItems.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center bg-slate-900/50 border border-slate-850 px-3 py-1 rounded text-xs">
                  <span className="font-semibold text-text-main">{item.name}</span>
                  <span className="font-mono text-primary">${item.price}</span>
                </div>
              ))}
              {cartItems.length === 0 && (
                <span className="text-xs text-text-muted italic block text-center py-4">Database Empty (No global state items).</span>
              )}
            </div>
          </div>
        </div>

        <div className="flex gap-2 mt-4 pt-4 border-t border-slate-900">
          <button
            onClick={() => dispatchAdd('Biryani 🍲', 12)}
            className="flex-1 py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition"
          >
            Dispatch Add Biryani
          </button>
          <button
            onClick={() => dispatchAdd('Laptop 💻', 899)}
            className="flex-1 py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition"
          >
            Dispatch Add Laptop
          </button>
        </div>
      </div>

      <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[360px] font-mono">
        <div className="space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-900">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Control Panel Inspectors</h4>
            <span className="text-[9px] text-text-muted">useSelector listeners</span>
          </div>

          <div className="grid grid-cols-2 gap-2 text-[10px]">
            <div className="p-2 border border-slate-800 bg-slate-950 rounded">
              <span className="text-purple-400 block mb-1">Navbar Badge</span>
              <span className="font-bold text-primary">Cart Count: {cartItems.length}</span>
            </div>
            <div className="p-2 border border-slate-800 bg-slate-950 rounded">
              <span className="text-purple-400 block mb-1">Checkout Panel</span>
              <span className="font-bold text-accent">Total Items: {cartItems.length}</span>
            </div>
          </div>

          {log && (
            <motion.div
              key={log}
              initial={{ opacity: 0, x: -5 }}
              animate={{ opacity: 1, x: 0 }}
              className="text-[10px] text-accent bg-slate-950 border border-slate-900 p-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Info className="h-3.5 w-3.5 text-accent animate-none" />
              <span>{log}</span>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

// 20. Immer Duplicate File Demo (Episode 20)
function ImmerDuplicateFileDemo() {
  const [originalState, setOriginalState] = useState(['Apple 🍎', 'Banana 🍌']);
  const [draft, setDraft] = useState(null);
  const [newState, setNewState] = useState(null);
  const [step, setStep] = useState(0);
  const [log, setLog] = useState('');

  const handleMutate = (item) => {
    setStep(1); setDraft([...originalState]); setNewState(null);
    setLog(`Immer created a draft copy...`);
    setTimeout(() => {
      setStep(2);
      setDraft(prev => [...prev, item]);
      setLog(`Draft mutated: added "${item}"`);
      setTimeout(() => {
        setStep(3);
        setNewState([...originalState, item]);
        setDraft(null);
        setLog(`✅ New immutable state created! Original unchanged.`);
      }, 900);
    }, 900);
  };

  const reset = () => { setStep(0); setDraft(null); setNewState(null); setLog(''); };

  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="grid grid-cols-3 gap-3">
        {/* Original State */}
        <div className={`p-3 rounded-xl border-2 transition-all duration-300 ${step === 0 ? 'border-primary' : 'border-slate-700'} bg-slate-950`}>
          <div className="text-[9px] text-text-muted uppercase mb-2 font-bold">📁 Original State</div>
          {originalState.map((i, idx) => <div key={idx} className="text-emerald-400 py-0.5">{i}</div>)}
          {step >= 1 && <div className="text-[9px] mt-2 text-emerald-300 italic">✅ Untouched!</div>}
        </div>
        {/* Immer Draft */}
        <div className={`p-3 rounded-xl border-2 transition-all duration-300 ${draft ? 'border-yellow-400 shadow-yellow-400/20 shadow-lg' : 'border-slate-800'} bg-slate-950`}>
          <div className="text-[9px] text-text-muted uppercase mb-2 font-bold">📝 Immer Draft</div>
          {draft ? draft.map((i, idx) => <div key={idx} className={`py-0.5 ${idx >= originalState.length ? 'text-yellow-400 font-bold' : 'text-slate-300'}`}>{i}</div>)
            : <div className="text-slate-600 italic text-[9px] mt-4">No draft yet</div>}
        </div>
        {/* New Immutable State */}
        <div className={`p-3 rounded-xl border-2 transition-all duration-300 ${newState ? 'border-accent shadow-accent/20 shadow-lg' : 'border-slate-800'} bg-slate-950`}>
          <div className="text-[9px] text-text-muted uppercase mb-2 font-bold">🆕 New State</div>
          {newState ? newState.map((i, idx) => <div key={idx} className={`py-0.5 ${idx >= originalState.length ? 'text-accent font-bold' : 'text-slate-300'}`}>{i}</div>)
            : <div className="text-slate-600 italic text-[9px] mt-4">Not yet produced</div>}
        </div>
      </div>

      {log && (
        <motion.div key={log} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
          className="text-[10px] text-accent bg-slate-950 border border-slate-800 p-2 rounded-lg text-center">{log}</motion.div>
      )}

      <div className="grid grid-cols-3 gap-2 mt-2">
        <button onClick={() => handleMutate('Mango 🥭')} disabled={step > 0 && !newState}
          className="py-2 bg-primary text-slate-950 font-bold rounded-lg cursor-pointer disabled:opacity-40">Push Mango</button>
        <button onClick={() => handleMutate('Grape 🍇')} disabled={step > 0 && !newState}
          className="py-2 bg-yellow-400 text-slate-950 font-bold rounded-lg cursor-pointer disabled:opacity-40">Push Grape</button>
        <button onClick={reset}
          className="py-2 bg-slate-700 text-white font-bold rounded-lg cursor-pointer">Reset</button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-[9px] text-text-muted text-center">
        Immer intercepts <span className="text-yellow-400">state.push()</span> → mutates <span className="text-primary">draft</span> → returns new <span className="text-accent">immutable state</span>
      </div>
    </div>
  );
}

// 21. Redux Flow Courier Demo (Episode 21)
function ReduxFlowCourierDemo() {
  const STEPS = [
    { id: 0, label: 'dispatch(addItem())', icon: '📤', color: 'text-yellow-400', desc: 'You call dispatch() to send a request' },
    { id: 1, label: 'Action Created', icon: '📋', color: 'text-blue-400', desc: '{ type: "ADD_ITEM", payload: product }' },
    { id: 2, label: 'Reducer Processes', icon: '⚙️', color: 'text-purple-400', desc: 'Rule check: if ADD_ITEM → update cart' },
    { id: 3, label: 'Store Updated', icon: '🗄️', color: 'text-primary', desc: 'Redux Store has new immutable state' },
    { id: 4, label: 'UI Re-renders', icon: '🖥️', color: 'text-accent', desc: 'useSelector() components re-render' },
  ];

  const [currentStep, setCurrentStep] = useState(-1);
  const [running, setRunning] = useState(false);
  const [cartCount, setCartCount] = useState(0);

  const runFlow = () => {
    if (running) return;
    setRunning(true);
    setCurrentStep(-1);
    let step = 0;
    const interval = setInterval(() => {
      setCurrentStep(step);
      if (step === STEPS.length - 1) {
        setCartCount(c => c + 1);
        clearInterval(interval);
        setRunning(false);
      }
      step++;
    }, 700);
  };

  const reset = () => { setCurrentStep(-1); setRunning(false); setCartCount(0); };

  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="flex flex-col gap-2">
        {STEPS.map((step, idx) => (
          <div key={step.id}
            className={`flex items-center gap-3 p-2.5 rounded-xl border transition-all duration-500 ${currentStep >= idx ? 'border-primary bg-primary/5' : 'border-slate-800 bg-slate-950 opacity-40'}`}>
            <span className="text-xl">{step.icon}</span>
            <div className="flex-1">
              <div className={`font-bold ${currentStep >= idx ? step.color : 'text-slate-500'}`}>{step.label}</div>
              <div className="text-[9px] text-text-muted">{step.desc}</div>
            </div>
            {currentStep >= idx && <Check className="h-3.5 w-3.5 text-primary" />}
          </div>
        ))}
      </div>

      {cartCount > 0 && (
        <motion.div initial={{ scale: 0.8 }} animate={{ scale: 1 }}
          className="text-center text-accent font-bold py-2 bg-accent/10 border border-accent rounded-xl">
          🛒 Cart Count: {cartCount} item{cartCount > 1 ? 's' : ''} — All components updated!
        </motion.div>
      )}

      <div className="grid grid-cols-2 gap-2">
        <button onClick={runFlow} disabled={running}
          className="py-2 bg-primary text-slate-950 font-bold rounded-lg cursor-pointer disabled:opacity-40">
          {running ? '⏳ Processing...' : '📤 Dispatch addItem()'}
        </button>
        <button onClick={reset} className="py-2 bg-slate-700 text-white font-bold rounded-lg cursor-pointer">Reset</button>
      </div>
    </div>
  );
}

// 22. Async Thunks Demo (Episode 22)
function AsyncThunksDemo() {
  const [phase, setPhase] = useState('idle'); // idle | pending | fulfilled | rejected
  const [users, setUsers] = useState([]);
  const [log, setLog] = useState('');

  const fakeUsers = ['Ravi 👨', 'Priya 👩', 'Kiran 👦', 'Sneha 👧'];

  const fetchUsers = (shouldFail = false) => {
    setPhase('pending'); setUsers([]); setLog('⏳ Thunk dispatched... API call in progress');
    setTimeout(() => {
      if (shouldFail) {
        setPhase('rejected'); setLog('❌ API failed! Action: users/fetchUsers/rejected');
      } else {
        setPhase('fulfilled'); setUsers(fakeUsers); setLog('✅ Data received! Action: users/fetchUsers/fulfilled');
      }
    }, 1800);
  };

  const reset = () => { setPhase('idle'); setUsers([]); setLog(''); };

  const phaseStyles = {
    idle: 'border-slate-700',
    pending: 'border-yellow-400 shadow-yellow-400/20 shadow-lg',
    fulfilled: 'border-primary shadow-primary/20 shadow-lg',
    rejected: 'border-red-400 shadow-red-400/20 shadow-lg',
  };

  return (
    <div className="space-y-4 font-mono text-xs">
      {/* Status Lifecycle */}
      <div className="grid grid-cols-3 gap-2">
        {['pending', 'fulfilled', 'rejected'].map(s => (
          <div key={s} className={`p-2.5 rounded-xl border-2 text-center transition-all duration-500 ${phase === s ? phaseStyles[s] : 'border-slate-800 opacity-40'} bg-slate-950`}>
            <div className="text-lg">{s === 'pending' ? '⏳' : s === 'fulfilled' ? '✅' : '❌'}</div>
            <div className={`font-bold text-[9px] capitalize ${phase === s ? (s === 'fulfilled' ? 'text-primary' : s === 'rejected' ? 'text-red-400' : 'text-yellow-400') : 'text-slate-500'}`}>{s}</div>
          </div>
        ))}
      </div>

      {/* User data panel */}
      <div className={`p-3 border-2 rounded-xl transition-all duration-500 bg-slate-950 ${phaseStyles[phase]}`}>
        <div className="text-[9px] text-text-muted mb-2 uppercase font-bold">External API Response</div>
        {phase === 'idle' && <div className="text-slate-500 italic text-center py-3">Click Dispatch to send the Thunk courier</div>}
        {phase === 'pending' && <div className="text-yellow-400 animate-pulse text-center py-3">🚀 Thunk agent traveling to API server...</div>}
        {phase === 'fulfilled' && users.map((u, i) => <div key={i} className="text-primary py-0.5">{u}</div>)}
        {phase === 'rejected' && <div className="text-red-400 text-center py-3">API Error! Network timeout.</div>}
      </div>

      {log && <motion.div key={log} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="text-[10px] text-accent bg-slate-950 border border-slate-800 p-2 rounded-lg text-center">{log}</motion.div>}

      <div className="grid grid-cols-3 gap-2">
        <button onClick={() => fetchUsers(false)} disabled={phase === 'pending'}
          className="py-2 bg-primary text-slate-950 font-bold rounded-lg cursor-pointer disabled:opacity-40">Dispatch Thunk</button>
        <button onClick={() => fetchUsers(true)} disabled={phase === 'pending'}
          className="py-2 bg-red-500 text-white font-bold rounded-lg cursor-pointer disabled:opacity-40">Simulate Fail</button>
        <button onClick={reset} className="py-2 bg-slate-700 text-white font-bold rounded-lg cursor-pointer">Reset</button>
      </div>

      <div className="bg-slate-900 border border-slate-800 rounded-lg p-2 text-[9px] text-text-muted text-center">
        Thunk = Field Courier | Reducer = Office Manager (never leaves office)
      </div>
    </div>
  );
}

// 23. RTK Query Smart Cache Demo (Episode 23)
function RtkQueryDemo() {
  const [cache, setCache] = useState({});
  const [current, setCurrent] = useState(null);
  const [status, setStatus] = useState('idle');
  const [log, setLog] = useState('');

  const fakeData = {
    users: ['Ravi 👨', 'Priya 👩', 'Kiran 👦'],
    products: ['Laptop 💻', 'Phone 📱', 'Tablet 📟'],
    orders: ['Order #101 ✅', 'Order #102 ⏳', 'Order #103 ❌'],
  };

  const query = (endpoint) => {
    setCurrent(endpoint);
    if (cache[endpoint]) {
      setStatus('cache-hit');
      setLog(`⚡ Cache hit! Serving "${endpoint}" instantly — no API call needed.`);
      return;
    }
    setStatus('loading');
    setLog(`⏳ Fetching "${endpoint}" from API...`);
    setTimeout(() => {
      setCache(prev => ({ ...prev, [endpoint]: fakeData[endpoint] }));
      setStatus('fulfilled');
      setLog(`✅ "${endpoint}" fetched & cached! Next call will be instant.`);
    }, 1500);
  };

  const reset = () => { setCache({}); setCurrent(null); setStatus('idle'); setLog(''); };

  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="grid grid-cols-3 gap-2">
        {Object.keys(fakeData).map(ep => (
          <button key={ep} onClick={() => query(ep)} disabled={status === 'loading'}
            className={`py-2 px-1 rounded-xl border-2 font-bold text-[10px] transition-all cursor-pointer disabled:opacity-40 ${cache[ep] ? 'border-primary bg-primary/10 text-primary' : 'border-slate-700 bg-slate-950 text-slate-300'}`}>
            {cache[ep] ? '⚡' : '🔄'} {ep}
            {cache[ep] && <div className="text-[8px] text-primary font-normal">cached</div>}
          </button>
        ))}
      </div>

      <div className={`p-3 border-2 rounded-xl transition-all duration-500 bg-slate-950 ${status === 'loading' ? 'border-yellow-400' : status === 'fulfilled' ? 'border-primary' : status === 'cache-hit' ? 'border-accent' : 'border-slate-700'}`}>
        <div className="text-[9px] text-text-muted mb-2 uppercase">API Response / Cache</div>
        {!current && <div className="text-slate-500 italic text-center py-2">Click an endpoint to query</div>}
        {status === 'loading' && <div className="text-yellow-400 animate-pulse text-center py-2">🚀 Fetching from server...</div>}
        {(status === 'fulfilled' || status === 'cache-hit') && cache[current] && cache[current].map((item, i) => (
          <div key={i} className={`py-0.5 ${status === 'cache-hit' ? 'text-accent' : 'text-primary'}`}>{item}</div>
        ))}
      </div>

      {log && <motion.div key={log} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
        className="text-[10px] text-accent bg-slate-950 border border-slate-800 p-2 rounded-lg text-center">{log}</motion.div>}

      <div className="grid grid-cols-2 gap-2">
        <div className="text-[9px] text-center py-2 bg-slate-900 border border-slate-800 rounded-lg">
          <span className="text-primary font-bold">Cached:</span> {Object.keys(cache).length}/{Object.keys(fakeData).length} endpoints
        </div>
        <button onClick={reset} className="py-2 bg-slate-700 text-white font-bold rounded-lg cursor-pointer">Clear Cache</button>
      </div>
    </div>
  );
}

// 24. React Rendering Internals Demo (Episode 24)
function ReactRenderingDemo() {
  const [name, setName] = useState('John Doe');
  const [phase, setPhase] = useState('idle'); // idle | render | commit | done
  const [domValue, setDomValue] = useState('John Doe');
  const [vdomDiff, setVdomDiff] = useState(null);
  const [log, setLog] = useState('');

  const triggerUpdate = (newName) => {
    if (phase !== 'idle') return;
    setPhase('render');
    setVdomDiff(`Old: "${name}" → New: "${newName}"`);
    setLog('🎬 Render Phase: Planning changes (Virtual DOM diff)...');
    setTimeout(() => {
      setPhase('commit');
      setLog('🎥 Commit Phase: Applying only changed nodes to Real DOM...');
      setTimeout(() => {
        setName(newName); setDomValue(newName);
        setPhase('done');
        setLog(`✅ Done! Only <h1> updated. Rest of DOM untouched.`);
        setTimeout(() => { setPhase('idle'); setVdomDiff(null); }, 1500);
      }, 900);
    }, 900);
  };

  const names = ['Alice 👩', 'Bob 👨', 'Charlie 🧑', 'Diana 👩‍💻'];

  return (
    <div className="space-y-4 font-mono text-xs">
      <div className="grid grid-cols-2 gap-3">
        {/* Virtual DOM */}
        <div className={`p-3 rounded-xl border-2 transition-all duration-500 ${phase === 'render' ? 'border-yellow-400 shadow-yellow-400/20 shadow-lg' : 'border-slate-700'} bg-slate-950`}>
          <div className="text-[9px] text-text-muted uppercase mb-2 font-bold">🎬 Virtual DOM (Rehearsal)</div>
          <div className="text-[9px] text-slate-400 mb-1">Previous: <span className="text-slate-300">{name}</span></div>
          {vdomDiff && <div className="text-yellow-400 text-[9px]">Diff: {vdomDiff}</div>}
          {phase === 'render' && <div className="text-yellow-300 text-[9px] animate-pulse mt-1">Comparing trees...</div>}
          {!vdomDiff && <div className="text-slate-600 italic text-[9px] mt-3">No pending diff</div>}
        </div>
        {/* Real DOM */}
        <div className={`p-3 rounded-xl border-2 transition-all duration-500 ${phase === 'commit' ? 'border-primary shadow-primary/20 shadow-lg' : phase === 'done' ? 'border-accent' : 'border-slate-700'} bg-slate-950`}>
          <div className="text-[9px] text-text-muted uppercase mb-2 font-bold">🖥️ Real DOM (Final Shoot)</div>
          <div className={`font-bold text-sm transition-all ${phase === 'done' ? 'text-primary' : 'text-slate-300'}`}>&lt;h1&gt;{domValue}&lt;/h1&gt;</div>
          <div className="text-slate-500 text-[9px] mt-2">&lt;nav&gt;...not touched&lt;/nav&gt;</div>
          <div className="text-slate-500 text-[9px]">&lt;footer&gt;...not touched&lt;/footer&gt;</div>
        </div>
      </div>

      {/* Phase indicator */}
      <div className="grid grid-cols-3 gap-1.5">
        {['render', 'commit', 'done'].map((p, i) => (
          <div key={p} className={`text-center py-1.5 rounded-lg border text-[9px] font-bold transition-all ${phase === p ? (p === 'render' ? 'border-yellow-400 text-yellow-400 bg-yellow-400/10' : p === 'commit' ? 'border-primary text-primary bg-primary/10' : 'border-accent text-accent bg-accent/10') : 'border-slate-800 text-slate-500'}`}>
            {['🎬 Render', '🎥 Commit', '✅ Paint'][i]}
          </div>
        ))}
      </div>

      {log && <motion.div key={log} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="text-[10px] text-accent bg-slate-950 border border-slate-800 p-2 rounded-lg text-center">{log}</motion.div>}

      <div className="grid grid-cols-2 gap-2">
        {names.map(n => (
          <button key={n} onClick={() => triggerUpdate(n)} disabled={phase !== 'idle'}
            className="py-1.5 bg-primary text-slate-950 font-bold rounded-lg cursor-pointer disabled:opacity-40 text-[10px]">
            Set Name: {n}
          </button>
        ))}
      </div>
    </div>
  );
}

// 25. React Fiber Priority Scheduler Demo (Episode 25)
function ReactFiberDemo() {
  const [inputVal, setInputVal] = useState('');
  const [renderProgress, setRenderProgress] = useState(0);
  const [isRendering, setIsRendering] = useState(false);
  const [paused, setPaused] = useState(false);
  const [log, setLog] = useState('');
  const intervalRef = useRef(null);

  const startHeavyRender = () => {
    if (isRendering) return;
    setRenderProgress(0); setIsRendering(true); setPaused(false);
    setLog('🔄 Low-priority render started: 100 product cards...');
    let progress = 0;
    intervalRef.current = setInterval(() => {
      progress += 4;
      setRenderProgress(Math.min(progress, 100));
      if (progress >= 100) {
        clearInterval(intervalRef.current);
        setIsRendering(false);
        setLog('✅ Background render complete!');
      }
    }, 120);
  };

  const handleInput = (e) => {
    setInputVal(e.target.value);
    if (isRendering) {
      setPaused(true);
      setLog('⚡ High-priority typing detected! React Fiber pauses background render...');
      clearInterval(intervalRef.current);
      setTimeout(() => {
        setPaused(false);
        setLog('▶️ Background render resumed after handling user input.');
        let progress = renderProgress;
        intervalRef.current = setInterval(() => {
          progress += 4;
          setRenderProgress(Math.min(progress, 100));
          if (progress >= 100) {
            clearInterval(intervalRef.current);
            setIsRendering(false);
            setLog('✅ All done! Fiber handled both priorities without freezing!');
          }
        }, 120);
      }, 1200);
    }
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setRenderProgress(0); setIsRendering(false); setPaused(false); setInputVal(''); setLog('');
  };

  return (
    <div className="space-y-4 font-mono text-xs">
      {/* Priority Legend */}
      <div className="grid grid-cols-2 gap-2">
        <div className="p-2 rounded-xl border-2 border-red-400 bg-red-400/5 text-center">
          <div className="text-red-400 font-bold text-[10px]">🚑 HIGH Priority</div>
          <div className="text-[9px] text-slate-400 mt-0.5">User Typing (Ambulance)</div>
        </div>
        <div className="p-2 rounded-xl border-2 border-slate-600 bg-slate-950 text-center">
          <div className="text-slate-400 font-bold text-[10px]">🚗 LOW Priority</div>
          <div className="text-[9px] text-slate-500 mt-0.5">Background Render (Traffic)</div>
        </div>
      </div>

      {/* Background render progress */}
      <div className={`p-3 rounded-xl border-2 transition-all ${paused ? 'border-yellow-400' : isRendering ? 'border-slate-500' : renderProgress >= 100 ? 'border-primary' : 'border-slate-700'} bg-slate-950`}>
        <div className="flex justify-between mb-1.5">
          <span className="text-[9px] text-text-muted uppercase font-bold">Background Render Progress</span>
          <span className={`text-[9px] font-bold ${paused ? 'text-yellow-400' : 'text-primary'}`}>{paused ? '⏸ PAUSED' : `${Math.round(renderProgress)}%`}</span>
        </div>
        <div className="w-full bg-slate-800 rounded-full h-2">
          <div
            className={`h-2 rounded-full transition-all duration-100 ${paused ? 'bg-yellow-400' : 'bg-primary'}`}
            style={{ width: `${renderProgress}%` }}
          />
        </div>
        {renderProgress >= 100 && <div className="text-primary text-[9px] mt-1 text-center">✅ All 100 products rendered!</div>}
      </div>

      {/* High-priority input */}
      <div className="p-3 rounded-xl border-2 border-red-400/50 bg-red-400/5">
        <div className="text-[9px] text-red-400 font-bold uppercase mb-1.5">⚡ High-Priority Input (Type here!)</div>
        <input
          type="text"
          value={inputVal}
          onChange={handleInput}
          placeholder="Start typing to trigger Fiber priority..."
          className="w-full bg-slate-900 border border-red-400/30 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-red-400"
        />
        {inputVal && <div className="text-red-300 text-[9px] mt-1">Input: "{inputVal}" — responded instantly!</div>}
      </div>

      {log && <motion.div key={log} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
        className="text-[10px] text-accent bg-slate-950 border border-slate-800 p-2 rounded-lg text-center">{log}</motion.div>}

      <div className="grid grid-cols-2 gap-2">
        <button onClick={startHeavyRender} disabled={isRendering || renderProgress >= 100}
          className="py-2 bg-slate-600 text-white font-bold rounded-lg cursor-pointer disabled:opacity-40">
          🚀 Start Heavy Render
        </button>
        <button onClick={reset} className="py-2 bg-slate-700 text-white font-bold rounded-lg cursor-pointer">Reset</button>
      </div>
    </div>
  );
}

// 26. Browser URL Journey Demo (Episode 26)
function BrowserUrlJourneyDemo() {
  const [urlInput, setUrlInput] = useState('www.amazon.com');
  const [activeStep, setActiveStep] = useState(0); // 0: Idle, 1 to 6: Active step
  const [isTraveling, setIsTraveling] = useState(false);
  const [statusLog, setStatusLog] = useState('Click "Start Journey" to initiate the request journey.');

  const steps = [
    {
      num: 1,
      title: 'Ticket Counter (URL)',
      subtitle: '🎫 URL entered',
      desc: 'Browser reads URL path & destination target.',
      log: 'Browser read ticket details: Destination = www.amazon.com.'
    },
    {
      num: 2,
      title: 'Info Desk (DNS Lookup)',
      subtitle: '🗺️ Name Resolution',
      desc: 'Resolving domain name to numeric IP address.',
      log: 'DNS records checked. www.amazon.com maps to IP: 15.197.142.173.'
    },
    {
      num: 3,
      title: 'Security Check (TCP/TLS)',
      subtitle: '🔐 Secure Connection',
      desc: 'Establishing secure cryptographic TLS connection keys.',
      log: 'TLS Handshake succeeded. Established secure encrypted HTTPS connection.'
    },
    {
      num: 4,
      title: 'Boarding Gate (HTTP Request)',
      subtitle: '✈️ Sending request',
      desc: 'GET / Request flight departs to destination server.',
      log: 'GET request packet sent: Host = www.amazon.com, Method = GET.'
    },
    {
      num: 5,
      title: 'Destination (Server)',
      subtitle: '🏢 Processing files',
      desc: 'Amazon Server searches & prepares response resource package.',
      log: 'Server query completed: prepared HTML, CSS, JS resource packages.'
    },
    {
      num: 6,
      title: 'Flight Returns (HTTP Response)',
      subtitle: '📦 Asset Cargo Received',
      desc: 'Assets cargo delivered back: HTML, CSS, JS, Images received.',
      log: 'Flight arrived back at browser client airport. HTML resources ready to parse!'
    }
  ];

  useEffect(() => {
    let timer;
    if (isTraveling && activeStep < 6) {
      timer = setTimeout(() => {
        const nextStep = activeStep + 1;
        setActiveStep(nextStep);
        setStatusLog(steps[nextStep - 1].log);
      }, 2200);
    } else if (activeStep === 6) {
      setIsTraveling(false);
    }
    return () => clearTimeout(timer);
  }, [isTraveling, activeStep]);

  const handleStart = (e) => {
    e.preventDefault();
    if (!urlInput.trim()) return;
    setIsTraveling(true);
    setActiveStep(1);
    setStatusLog(steps[0].log);
  };

  const handleReset = () => {
    setActiveStep(0);
    setIsTraveling(false);
    setStatusLog('Journey reset. Click "Start Journey" to run again.');
  };

  return (
    <div className="space-y-6">
      {/* Address Bar Simulation */}
      <form onSubmit={handleStart} className="flex gap-2 p-3 bg-slate-900 border border-border rounded-xl shadow-sm">
        <div className="flex items-center gap-2 flex-grow bg-card border border-border rounded-lg px-3 py-1.5">
          <Globe className="h-4 w-4 text-primary shrink-0" />
          <span className="text-xs text-text-faint select-none">https://</span>
          <input
            type="text"
            value={urlInput}
            onChange={(e) => setUrlInput(e.target.value)}
            disabled={isTraveling}
            placeholder="Type website address..."
            className="w-full bg-transparent text-xs text-text-main outline-none"
          />
        </div>
        <button
          type="submit"
          disabled={isTraveling || !urlInput.trim()}
          className="px-4 py-1.5 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white font-bold text-xs rounded-lg transition"
        >
          {isTraveling ? 'Traveling...' : 'Start Journey'}
        </button>
        {activeStep > 0 && !isTraveling && (
          <button
            type="button"
            onClick={handleReset}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-text-muted text-xs font-bold rounded-lg transition"
          >
            Reset
          </button>
        )}
      </form>

      {/* Grid of Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
        {steps.map((step) => {
          const isActive = activeStep === step.num;
          const isDone = activeStep > step.num;

          return (
            <div
              key={step.num}
              className={`p-4 rounded-xl border transition-all duration-300 flex flex-col justify-between min-h-[120px] ${
                isActive
                  ? 'border-primary bg-primary/5 shadow-md scale-[1.02]'
                  : isDone
                  ? 'border-emerald-500 bg-emerald-500/5'
                  : 'border-border bg-card'
              }`}
            >
              <div className="flex justify-between items-start">
                <span className="text-[10px] font-bold text-text-faint">STEP {step.num}</span>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                  isActive
                    ? 'bg-primary/20 text-primary animate-pulse'
                    : isDone
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-slate-900 text-text-faint'
                }`}>
                  {isActive ? 'ACTIVE' : isDone ? 'RESOLVED' : 'WAITING'}
                </span>
              </div>

              <div className="my-2">
                <h4 className="text-xs font-bold text-text-main">{step.title}</h4>
                <p className="text-[10px] text-text-muted mt-1 leading-relaxed">{step.desc}</p>
              </div>

              <div className="text-[10px] font-semibold text-primary">{step.subtitle}</div>
            </div>
          );
        })}
      </div>

      {/* Terminal Output */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <ArrowRightLeft className="h-3.5 w-3.5 text-primary" />
          <span>Internet Flight Journey Log Console</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{statusLog}</span>
        </div>
      </div>
    </div>
  );
}

// 27. HTML Parser Demo (Episode 27)
function HtmlParserDemo() {
  const defaultHtml = `<html>
  <body>
    <h1>Code Kathalu</h1>
    <button>Subscribe</button>
  </body>
</html>`;

  const [htmlCode, setHtmlCode] = useState(defaultHtml);
  const [activeLine, setActiveLine] = useState(-1);
  const [isParsing, setIsParsing] = useState(false);
  const [visibleNodes, setVisibleNodes] = useState([]);
  const [architectAction, setArchitectAction] = useState('Click "Parse HTML" to start the architect parser.');

  const parserSteps = [
    {
      line: 0,
      text: '<html>',
      action: '👷 Chief Architect reads <html>: Initiating the building structure. Creating the root <html> node.',
      nodes: [{ id: 'html', label: 'html', parent: null, level: 0 }]
    },
    {
      line: 1,
      text: '  <body>',
      action: '👷 Chief Architect reads <body>: Nesting body inside HTML. Creating <body> DOM node.',
      nodes: [
        { id: 'html', label: 'html', parent: null, level: 0 },
        { id: 'body', label: 'body', parent: 'html', level: 1 }
      ]
    },
    {
      line: 2,
      text: '    <h1>Code Kathalu</h1>',
      action: '👷 Chief Architect reads <h1>: Creating <h1> heading inside <body>. Appending text "Code Kathalu".',
      nodes: [
        { id: 'html', label: 'html', parent: null, level: 0 },
        { id: 'body', label: 'body', parent: 'html', level: 1 },
        { id: 'h1', label: 'h1: "Code Kathalu"', parent: 'body', level: 2 }
      ]
    },
    {
      line: 3,
      text: '    <button>Subscribe</button>',
      action: '👷 Chief Architect reads <button>: Appending <button> element inside <body> with label "Subscribe".',
      nodes: [
        { id: 'html', label: 'html', parent: null, level: 0 },
        { id: 'body', label: 'body', parent: 'html', level: 1 },
        { id: 'h1', label: 'h1: "Code Kathalu"', parent: 'body', level: 2 },
        { id: 'button', label: 'button: "Subscribe"', parent: 'body', level: 2 }
      ]
    },
    {
      line: 4,
      text: '  </body>',
      action: '👷 Chief Architect reads </body>: Closing body block. Returning building focus up to html level.',
      nodes: [
        { id: 'html', label: 'html', parent: null, level: 0 },
        { id: 'body', label: 'body', parent: 'html', level: 1 },
        { id: 'h1', label: 'h1: "Code Kathalu"', parent: 'body', level: 2 },
        { id: 'button', label: 'button: "Subscribe"', parent: 'body', level: 2 }
      ]
    },
    {
      line: 5,
      text: '</html>',
      action: '👷 DOM Tree fully built successfully! Ready for JavaScript querying.',
      nodes: [
        { id: 'html', label: 'html', parent: null, level: 0 },
        { id: 'body', label: 'body', parent: 'html', level: 1 },
        { id: 'h1', label: 'h1: "Code Kathalu"', parent: 'body', level: 2 },
        { id: 'button', label: 'button: "Subscribe"', parent: 'body', level: 2 }
      ]
    }
  ];

  useEffect(() => {
    let timer;
    if (isParsing && activeLine < 5) {
      timer = setTimeout(() => {
        const nextLine = activeLine + 1;
        setActiveLine(nextLine);
        setArchitectAction(parserSteps[nextLine].action);
        setVisibleNodes(parserSteps[nextLine].nodes);
      }, 2500);
    } else if (activeLine === 5) {
      setIsParsing(false);
    }
    return () => clearTimeout(timer);
  }, [isParsing, activeLine]);

  const startParse = () => {
    setIsParsing(true);
    setActiveLine(0);
    setArchitectAction(parserSteps[0].action);
    setVisibleNodes(parserSteps[0].nodes);
  };

  const resetParser = () => {
    setActiveLine(-1);
    setIsParsing(false);
    setVisibleNodes([]);
    setArchitectAction('Parser reset. Click "Parse HTML" to restart.');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* HTML Code Editor Preview */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. Raw HTML Blueprint</label>
          <div className="bg-slate-900 border border-border rounded-xl p-4 font-mono text-xs overflow-x-auto min-h-[180px] flex flex-col justify-between">
            <div className="space-y-1">
              {htmlCode.split('\n').map((line, idx) => (
                <div
                  key={idx}
                  className={`px-2 py-0.5 rounded transition-colors ${
                    activeLine === idx ? 'bg-primary/20 text-text-main font-bold border-l-2 border-primary' : 'text-text-muted'
                  }`}
                >
                  <span className="text-[10px] text-text-faint mr-3 select-none">{idx + 1}</span>
                  {line}
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4 pt-4 border-t border-border/40">
              <button
                onClick={startParse}
                disabled={isParsing || activeLine >= 0}
                className="px-4 py-1.5 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white text-xs font-bold rounded-lg transition"
              >
                {isParsing ? 'Parsing...' : 'Parse HTML'}
              </button>
              {activeLine >= 0 && (
                <button
                  onClick={resetParser}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-text-muted text-xs font-bold rounded-lg transition"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* DOM Tree Construction Preview */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. Document Object Model (DOM) Tree</label>
          <div className="bg-card border border-border rounded-xl p-4 min-h-[180px] flex flex-col justify-between shadow-sm">
            {visibleNodes.length > 0 ? (
              <div className="font-mono text-xs space-y-2.5">
                {visibleNodes.map((node) => {
                  const paddingLeft = `${node.level * 24}px`;
                  return (
                    <motion.div
                      key={node.id}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-1.5"
                      style={{ paddingLeft }}
                    >
                      {node.level > 0 && <span className="text-text-faint select-none">└──</span>}
                      <span className={`px-2.5 py-1 rounded-md border text-[11px] font-bold shadow-sm ${
                        node.id === 'html'
                          ? 'bg-blue-100 border-blue-200 text-blue-800'
                          : node.id === 'body'
                          ? 'bg-purple-100 border-purple-200 text-purple-800'
                          : 'bg-emerald-100 border-emerald-200 text-emerald-800'
                      }`}>
                        {node.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-xs text-text-faint italic py-10 select-none">
                DOM Tree not built yet. Click Parse HTML to start.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Architect Console Output */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>Architect Parser Activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{architectAction}</span>
        </div>
      </div>
    </div>
  );
}

// 28. CSSOM Parser Demo (Episode 28)
function CssomDemo() {
  const defaultCss = `h1 {
  color: blue;
}
button {
  background: purple;
}`;

  const [cssCode, setCssCode] = useState(defaultCss);
  const [activeLine, setActiveLine] = useState(-1);
  const [isParsing, setIsParsing] = useState(false);
  const [visibleNodes, setVisibleNodes] = useState([]);
  const [designerAction, setDesignerAction] = useState('Click "Parse CSS" to start the interior designer parser.');

  const parserSteps = [
    {
      line: 0,
      action: '🎨 Interior Designer reads h1 selector: Searching target room nodes in DOM Tree...',
      nodes: [{ id: 'styles', label: 'Styles (Root)', parent: null, level: 0 }]
    },
    {
      line: 1,
      action: '🎨 Interior Designer resolves h1 styling: Mapping property [color: blue] to h1 DOM nodes.',
      nodes: [
        { id: 'styles', label: 'Styles (Root)', parent: null, level: 0 },
        { id: 'h1', label: 'h1 ➔ color: blue', parent: 'styles', level: 1 }
      ]
    },
    {
      line: 2,
      action: '🎨 Interior Designer reads button selector: Searching button elements inside DOM Tree...',
      nodes: [
        { id: 'styles', label: 'Styles (Root)', parent: null, level: 0 },
        { id: 'h1', label: 'h1 ➔ color: blue', parent: 'styles', level: 1 }
      ]
    },
    {
      line: 3,
      action: '🎨 Interior Designer resolves button styling: Mapping property [background: purple] to button elements.',
      nodes: [
        { id: 'styles', label: 'Styles (Root)', parent: null, level: 0 },
        { id: 'h1', label: 'h1 ➔ color: blue', parent: 'styles', level: 1 },
        { id: 'button', label: 'button ➔ bg: purple', parent: 'styles', level: 1 }
      ]
    },
    {
      line: 4,
      action: '🎨 Stylesheet parsed! CSSOM Tree build completed. Styles plan fully mapped.',
      nodes: [
        { id: 'styles', label: 'Styles (Root)', parent: null, level: 0 },
        { id: 'h1', label: 'h1 ➔ color: blue', parent: 'styles', level: 1 },
        { id: 'button', label: 'button ➔ bg: purple', parent: 'styles', level: 1 }
      ]
    }
  ];

  useEffect(() => {
    let timer;
    if (isParsing && activeLine < 4) {
      timer = setTimeout(() => {
        const nextLine = activeLine + 1;
        setActiveLine(nextLine);
        setDesignerAction(parserSteps[nextLine].action);
        setVisibleNodes(parserSteps[nextLine].nodes);
      }, 2500);
    } else if (activeLine === 4) {
      setIsParsing(false);
    }
    return () => clearTimeout(timer);
  }, [isParsing, activeLine]);

  const startParse = () => {
    setIsParsing(true);
    setActiveLine(0);
    setDesignerAction(parserSteps[0].action);
    setVisibleNodes(parserSteps[0].nodes);
  };

  const resetParser = () => {
    setActiveLine(-1);
    setIsParsing(false);
    setVisibleNodes([]);
    setDesignerAction('Parser reset. Click "Parse CSS" to restart.');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* CSS Code Editor Preview */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. Style Book CSS Rules</label>
          <div className="bg-slate-900 border border-border rounded-xl p-4 font-mono text-xs overflow-x-auto min-h-[180px] flex flex-col justify-between">
            <div className="space-y-1">
              {cssCode.split('\n').map((line, idx) => {
                // Highlight corresponding editor line groups
                let shouldHighlight = false;
                if (activeLine === 0 || activeLine === 1) {
                  shouldHighlight = idx < 3;
                } else if (activeLine === 2 || activeLine === 3) {
                  shouldHighlight = idx >= 3 && idx < 6;
                } else if (activeLine === 4) {
                  shouldHighlight = true;
                }

                return (
                  <div
                    key={idx}
                    className={`px-2 py-0.5 rounded transition-colors ${
                      shouldHighlight && isParsing ? 'bg-primary/20 text-text-main font-bold border-l-2 border-primary' : 'text-text-muted'
                    }`}
                  >
                    <span className="text-[10px] text-text-faint mr-3 select-none">{idx + 1}</span>
                    {line}
                  </div>
                );
              })}
            </div>
            <div className="flex gap-2 mt-4 pt-4 border-t border-border/40">
              <button
                onClick={startParse}
                disabled={isParsing || activeLine >= 0}
                className="px-4 py-1.5 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white text-xs font-bold rounded-lg transition"
              >
                {isParsing ? 'Parsing CSS...' : 'Parse CSS'}
              </button>
              {activeLine >= 0 && (
                <button
                  onClick={resetParser}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-text-muted text-xs font-bold rounded-lg transition"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* CSSOM Tree Construction Preview */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. CSS Object Model (CSSOM) Tree</label>
          <div className="bg-card border border-border rounded-xl p-4 min-h-[180px] flex flex-col justify-between shadow-sm">
            {visibleNodes.length > 0 ? (
              <div className="font-mono text-xs space-y-2.5">
                {visibleNodes.map((node) => {
                  const paddingLeft = `${node.level * 24}px`;
                  return (
                    <motion.div
                      key={node.id}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-1.5"
                      style={{ paddingLeft }}
                    >
                      {node.level > 0 && <span className="text-text-faint select-none">└──</span>}
                      <span className={`px-2.5 py-1 rounded-md border text-[11px] font-bold shadow-sm ${
                        node.id === 'styles'
                          ? 'bg-blue-100 border-blue-200 text-blue-800'
                          : node.id === 'h1'
                          ? 'bg-amber-100 border-amber-200 text-amber-800'
                          : 'bg-purple-100 border-purple-200 text-purple-800'
                      }`}>
                        {node.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-xs text-text-faint italic py-10 select-none">
                CSSOM Tree not built yet. Click Parse CSS to start.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Designer Console Output */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>Designer Parser Activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{designerAction}</span>
        </div>
      </div>
    </div>
  );
}

// 29. Render Tree Demo (Episode 29)
function RenderTreeDemo() {
  const [pDisplayNone, setPDisplayNone] = useState(true);
  const [activeStep, setActiveLine] = useState(-1);
  const [isBuilding, setIsBuilding] = useState(false);
  const [visibleNodes, setVisibleNodes] = useState([]);
  const [engineerAction, setEngineerAction] = useState('Click "Build Render Tree" to combine structure & styles.');

  const parserSteps = [
    {
      line: 0,
      action: '👷♂️ Master Engineer starts checks: Comparing h1 structure & styles. Found h1 ➔ color: blue. Appending to Render Tree.',
      nodes: [
        { id: 'body', label: 'body', level: 0 },
        { id: 'h1', label: 'h1 ➔ color: blue', level: 1 }
      ]
    },
    {
      line: 1,
      action: '👷♂️ Master Engineer checks button: Found button ➔ bg: purple. Appending to Render Tree.',
      nodes: [
        { id: 'body', label: 'body', level: 0 },
        { id: 'h1', label: 'h1 ➔ color: blue', level: 1 },
        { id: 'button', label: 'button ➔ bg: purple', level: 1 }
      ]
    },
    {
      line: 2,
      action: pDisplayNone
        ? '👷♂️ Master Engineer checks paragraph: display is "none"! Omit element from Render Tree construction plan.'
        : '👷♂️ Master Engineer checks paragraph: display is "block"! Appending to Render Tree.',
      nodes: pDisplayNone
        ? [
            { id: 'body', label: 'body', level: 0 },
            { id: 'h1', label: 'h1 ➔ color: blue', level: 1 },
            { id: 'button', label: 'button ➔ bg: purple', level: 1 }
          ]
        : [
            { id: 'body', label: 'body', level: 0 },
            { id: 'h1', label: 'h1 ➔ color: blue', level: 1 },
            { id: 'button', label: 'button ➔ bg: purple', level: 1 },
            { id: 'p', label: 'p ➔ color: normal', level: 1 }
          ]
    },
    {
      line: 3,
      action: '👷♂️ Render Tree compilation complete! Ready for Layout & Reflow coordinates mapping.',
      nodes: pDisplayNone
        ? [
            { id: 'body', label: 'body', level: 0 },
            { id: 'h1', label: 'h1 ➔ color: blue', level: 1 },
            { id: 'button', label: 'button ➔ bg: purple', level: 1 }
          ]
        : [
            { id: 'body', label: 'body', level: 0 },
            { id: 'h1', label: 'h1 ➔ color: blue', level: 1 },
            { id: 'button', label: 'button ➔ bg: purple', level: 1 },
            { id: 'p', label: 'p ➔ color: normal', level: 1 }
          ]
    }
  ];

  useEffect(() => {
    let timer;
    if (isBuilding && activeStep < 3) {
      timer = setTimeout(() => {
        const nextStep = activeStep + 1;
        setActiveLine(nextStep);
        setEngineerAction(parserSteps[nextStep].action);
        setVisibleNodes(parserSteps[nextStep].nodes);
      }, 2500);
    } else if (activeStep === 3) {
      setIsBuilding(false);
    }
    return () => clearTimeout(timer);
  }, [isBuilding, activeStep, pDisplayNone]);

  const startBuild = () => {
    setIsBuilding(true);
    setActiveLine(0);
    setEngineerAction(parserSteps[0].action);
    setVisibleNodes(parserSteps[0].nodes);
  };

  const resetBuilder = () => {
    setActiveLine(-1);
    setIsBuilding(false);
    setVisibleNodes([]);
    setEngineerAction('Plan reset. Adjust settings and click Build Render Tree.');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Style configurations */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. DOM & CSSOM Style configurations</label>
          <div className="bg-slate-900 border border-border rounded-xl p-5 flex flex-col justify-between min-h-[220px]">
            <div className="space-y-4">
              <div className="p-3 bg-card border border-border rounded-lg text-xs font-mono text-text-muted">
                <div>&lt;body&gt;</div>
                <div className="pl-4 text-blue-500">&lt;h1&gt;Code Kathalu&lt;/h1&gt;</div>
                <div className="pl-4 text-purple-500">&lt;button&gt;Subscribe&lt;/button&gt;</div>
                <div className={`pl-4 transition-colors ${pDisplayNone ? 'text-text-faint line-through' : 'text-text-main'}`}>
                  &lt;p&gt;Secret Message&lt;/p&gt;
                </div>
                <div>&lt;/body&gt;</div>
              </div>

              <div className="flex items-center justify-between p-3 bg-card border border-border rounded-lg">
                <span className="text-xs font-semibold text-text-main">CSS Paragraph rule:</span>
                <button
                  type="button"
                  onClick={() => setPDisplayNone(!pDisplayNone)}
                  disabled={isBuilding}
                  className={`px-3 py-1 text-[11px] font-bold rounded border transition-colors cursor-pointer ${
                    pDisplayNone
                      ? 'bg-amber-100 border-amber-200 text-amber-800'
                      : 'bg-emerald-100 border-emerald-200 text-emerald-800'
                  }`}
                >
                  {pDisplayNone ? 'display: none (Hidden)' : 'display: block (Visible)'}
                </button>
              </div>
            </div>

            <div className="flex gap-2 mt-4 pt-4 border-t border-border/40">
              <button
                onClick={startBuild}
                disabled={isBuilding || activeStep >= 0}
                className="px-4 py-1.5 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white text-xs font-bold rounded-lg transition"
              >
                {isBuilding ? 'Building Plan...' : 'Build Render Tree'}
              </button>
              {activeStep >= 0 && (
                <button
                  onClick={resetBuilder}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-text-muted text-xs font-bold rounded-lg transition"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Render Tree output */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. Combined Render Tree Plan</label>
          <div className="bg-card border border-border rounded-xl p-5 min-h-[220px] flex flex-col justify-between shadow-sm">
            {visibleNodes.length > 0 ? (
              <div className="font-mono text-xs space-y-2.5">
                {visibleNodes.map((node) => {
                  const paddingLeft = `${node.level * 24}px`;
                  return (
                    <motion.div
                      key={node.id}
                      initial={{ x: -10, opacity: 0 }}
                      animate={{ x: 0, opacity: 1 }}
                      transition={{ duration: 0.3 }}
                      className="flex items-center gap-1.5"
                      style={{ paddingLeft }}
                    >
                      {node.level > 0 && <span className="text-text-faint select-none">└──</span>}
                      <span className={`px-2.5 py-1 rounded-md border text-[11px] font-bold shadow-sm ${
                        node.id === 'body'
                          ? 'bg-blue-100 border-blue-200 text-blue-800'
                          : node.id === 'h1'
                          ? 'bg-amber-100 border-amber-200 text-amber-800'
                          : node.id === 'button'
                          ? 'bg-purple-100 border-purple-200 text-purple-800'
                          : 'bg-emerald-100 border-emerald-200 text-emerald-800'
                      }`}>
                        {node.label}
                      </span>
                    </motion.div>
                  );
                })}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-xs text-text-faint italic py-10 select-none">
                Render Tree not constructed yet. Click Build to start.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Engineer Activity Console Output */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>Master Engineer activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{engineerAction}</span>
        </div>
      </div>
    </div>
  );
}

// 30. Layout (Reflow) Demo (Episode 30)
function LayoutDemo() {
  const [btnWidth, setBtnWidth] = useState(120);
  const [btnHeight] = useState(40);
  const [showReflowFlash, setShowReflowFlash] = useState(false);
  const [surveyLog, setSurveyLog] = useState('Surveyor is waiting. Change layout parameters to calculate coordinates.');

  const handleWidthChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setBtnWidth(val);
    setShowReflowFlash(true);
    setSurveyLog(`⚠️ REFLOW! Width changed to ${val}px. Recalculating positions: Button(W: ${val}px, H: 40px, X: 20px, Y: 95px).`);
  };

  useEffect(() => {
    if (showReflowFlash) {
      const timer = setTimeout(() => {
        setShowReflowFlash(false);
      }, 1000);
      return () => clearTimeout(timer);
    }
  }, [showReflowFlash]);

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Style & Geometry Controls */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. Style Geometric parameters</label>
          <div className="bg-slate-900 border border-border rounded-xl p-5 space-y-5 min-h-[220px] flex flex-col justify-between">
            <div className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-text-muted font-bold">Button Width:</span>
                  <span className="text-xs font-bold text-primary">{btnWidth}px</span>
                </div>
                <input
                  type="range"
                  min="100"
                  max="320"
                  value={btnWidth}
                  onChange={handleWidthChange}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>

              <div className="p-3 bg-card border border-border rounded-lg space-y-1 text-xs font-mono">
                <div className="text-text-faint font-bold uppercase text-[9px] mb-1.5">Surveyor Coordinates Sheet</div>
                <div className="flex justify-between text-[11px]">
                  <span className="text-blue-500">h1 (Heading):</span>
                  <span>W: 100%, H: 45px, X: 20px, Y: 20px</span>
                </div>
                <div className="flex justify-between text-[11px] mt-1">
                  <span className="text-purple-500">button (Subscribe):</span>
                  <span>W: {btnWidth}px, H: {btnHeight}px, X: 20px, Y: 85px</span>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-text-faint leading-relaxed italic border-t border-border/40 pt-3">
              Note: Changing button width affects surrounding element alignment, forcing browser to trigger Reflow calculations.
            </div>
          </div>
        </div>

        {/* Viewport simulation */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. Viewport Geometry Sandbox</label>
          <div className="bg-card border border-border rounded-xl p-5 min-h-[220px] relative overflow-hidden flex flex-col justify-start gap-4 shadow-sm">
            {/* Reflow Flash overlay */}
            <AnimatePresence>
              {showReflowFlash && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 bg-amber-500/10 border border-amber-500/40 rounded-xl flex items-center justify-center pointer-events-none z-10"
                >
                  <span className="bg-amber-100 border border-amber-200 text-amber-900 px-3 py-1 text-[10px] font-bold rounded shadow-md tracking-wider">
                    ⚡ REFLOW DETECTED
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Mock Element 1 */}
            <div className="relative border-2 border-dashed border-blue-400 bg-blue-400/5 p-3 rounded-lg flex items-center justify-between">
              <span className="text-xs font-bold text-blue-900">Code Kathalu (h1)</span>
              <span className="font-mono text-[9px] text-blue-800 bg-blue-100 px-1 py-0.5 rounded">W: 100% | H: 45px</span>
            </div>

            {/* Mock Element 2 */}
            <div
              className="relative border-2 border-dashed border-purple-400 bg-purple-400/5 p-2 rounded-lg flex items-center justify-between transition-all duration-100"
              style={{ width: `${btnWidth}px`, height: `${btnHeight}px` }}
            >
              <span className="text-xs font-bold text-purple-900 truncate">Subscribe</span>
              <span className="font-mono text-[9px] text-purple-800 bg-purple-100 px-1 py-0.5 rounded shrink-0">W: {btnWidth}px</span>
            </div>
          </div>
        </div>
      </div>

      {/* Surveyor activity console output */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>Surveyor reflow activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{surveyLog}</span>
        </div>
      </div>
    </div>
  );
}

// 31. Paint Demo (Episode 31)
function PaintDemo() {
  const [btnBg, setBtnBg] = useState('purple');
  const [btnWidth, setBtnWidth] = useState(140);
  const [activePipelineStage, setActivePipelineStage] = useState(''); // 'layout', 'paint', or ''
  const [paintLog, setPaintLog] = useState('Select styles on the left to trigger the painting engine.');

  const triggerColorChange = (color) => {
    setBtnBg(color);
    setActivePipelineStage('paint');
    setPaintLog(`🎨 Color changed to ${color}. Coordinates didn't change ➔ Skipping Layout! Running Paint only.`);
    setTimeout(() => {
      setActivePipelineStage('');
    }, 1500);
  };

  const triggerWidthChange = (e) => {
    const val = parseInt(e.target.value, 10);
    setBtnWidth(val);
    setActivePipelineStage('layout');
    setPaintLog(`📐 Width changed to ${val}px. Layout geometry changed ➔ Recalculating positions (Layout)...`);
    
    setTimeout(() => {
      setActivePipelineStage('paint');
      setPaintLog(`🎨 Layout resolved. Now painting pixels on the screen (Paint)...`);
      setTimeout(() => {
        setActivePipelineStage('');
      }, 1200);
    }, 1200);
  };

  const colors = [
    { name: 'purple', class: 'bg-purple-600 border-purple-700 text-white' },
    { name: 'red', class: 'bg-red-600 border-red-700 text-white' },
    { name: 'blue', class: 'bg-blue-600 border-blue-700 text-white' },
    { name: 'emerald', class: 'bg-emerald-600 border-emerald-700 text-white' }
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Paint Pipeline Controls */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. Style triggers</label>
          <div className="bg-slate-900 border border-border rounded-xl p-5 space-y-5 min-h-[220px] flex flex-col justify-between">
            <div className="space-y-4">
              {/* Color selectors */}
              <div>
                <span className="block text-xs text-text-muted font-bold mb-2">Change Button Background:</span>
                <div className="flex gap-2">
                  {colors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => triggerColorChange(c.name)}
                      disabled={activePipelineStage !== ''}
                      className={`px-3 py-1.5 text-xs font-semibold rounded border capitalize transition cursor-pointer ${
                        btnBg === c.name ? 'ring-2 ring-primary ring-offset-2 ring-offset-slate-950' : ''
                      } ${c.class}`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              {/* Width slider */}
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-xs text-text-muted font-bold">Change Button Width (Geometry):</span>
                  <span className="text-xs font-bold text-primary">{btnWidth}px</span>
                </div>
                <input
                  type="range"
                  min="110"
                  max="280"
                  value={btnWidth}
                  onChange={triggerWidthChange}
                  disabled={activePipelineStage !== ''}
                  className="w-full h-1.5 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-primary"
                />
              </div>
            </div>

            <div className="text-[10px] text-text-faint leading-relaxed border-t border-border/40 pt-3">
              Observe the rendering pipeline highlights below when applying these changes.
            </div>
          </div>
        </div>

        {/* Viewport & Pipeline stage display */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. Render viewport & pipeline path</label>
          <div className="bg-card border border-border rounded-xl p-5 min-h-[220px] flex flex-col justify-between shadow-sm">
            {/* Viewport mockup */}
            <div className="flex items-center justify-center p-6 border border-border rounded-xl bg-slate-50/50">
              <div
                className={`flex items-center justify-center h-11 text-xs font-bold rounded-xl shadow-md border text-white transition-all duration-300 ${
                  btnBg === 'purple'
                    ? 'bg-purple-600 border-purple-700'
                    : btnBg === 'red'
                    ? 'bg-red-600 border-red-700'
                    : btnBg === 'blue'
                    ? 'bg-blue-600 border-blue-700'
                    : 'bg-emerald-600 border-emerald-700'
                }`}
                style={{ width: `${btnWidth}px` }}
              >
                Subscribe
              </div>
            </div>

            {/* Pipeline Stage Indicators */}
            <div className="grid grid-cols-3 gap-2 text-center text-[10px] font-bold font-mono mt-3">
              <div className="p-2 border border-border bg-slate-900 text-text-muted rounded-lg">
                🌳 Render Tree
              </div>
              <div className={`p-2 border transition-all duration-300 rounded-lg ${
                activePipelineStage === 'layout'
                  ? 'border-amber-500 bg-amber-500/10 text-amber-600 shadow-md scale-[1.03]'
                  : 'border-border bg-slate-900 text-text-faint'
              }`}>
                📐 Layout
              </div>
              <div className={`p-2 border transition-all duration-300 rounded-lg ${
                activePipelineStage === 'paint'
                  ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 shadow-md scale-[1.03]'
                  : 'border-border bg-slate-900 text-text-faint'
              }`}>
                🎨 Paint
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Painter activity console output */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>Painter activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{paintLog}</span>
        </div>
      </div>
    </div>
  );
}

// 32. Compositing & GPU Demo (Episode 32)
function CompositingDemo() {
  const [animationType, setAnimationType] = useState(''); // 'transform' or 'left'
  const [activePipelineStage, setActivePipelineStage] = useState(''); // 'layout', 'paint', 'composite', or ''
  const [compositeLog, setCompositeLog] = useState('Select an animation method to test the compositor pipeline.');
  const [balloonPosition, setBalloonPosition] = useState(0);

  useEffect(() => {
    let interval;
    if (animationType !== '') {
      let step = 0;
      interval = setInterval(() => {
        step = (step + 10) % 200;
        setBalloonPosition(step);

        if (animationType === 'transform') {
          setActivePipelineStage('composite');
          setCompositeLog(`🚁 GPU Compositing! translate3d(${step}px, 0, 0) skips Layout & Paint, drawing 60 FPS layers directly.`);
        } else {
          // 'left' animation triggers full cycle
          setActivePipelineStage('layout');
          setCompositeLog(`📐 left: ${step}px changed! Triggering Layout reflow calculations...`);
          
          setTimeout(() => {
            setActivePipelineStage('paint');
            setCompositeLog(`🎨 Positions resolved. Repainting pixels into bitmap layers...`);
            
            setTimeout(() => {
              setActivePipelineStage('composite');
              setCompositeLog(`🖥️ GPU compositing modified bitmap layers...`);
            }, 300);
          }, 300);
        }
      }, 900);
    } else {
      setBalloonPosition(0);
      setActivePipelineStage('');
    }

    return () => clearInterval(interval);
  }, [animationType]);

  const handleToggle = (type) => {
    if (animationType === type) {
      setAnimationType('');
      setCompositeLog('Animation stopped. Select method to run.');
    } else {
      setAnimationType(type);
    }
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Controls */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. Animation controls</label>
          <div className="bg-slate-900 border border-border rounded-xl p-5 space-y-4 min-h-[220px] flex flex-col justify-between">
            <div className="space-y-3">
              <span className="block text-xs text-text-muted font-bold">Select Positioning Property:</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleToggle('transform')}
                  className={`px-3 py-1.5 text-xs font-bold rounded border transition cursor-pointer ${
                    animationType === 'transform'
                      ? 'bg-emerald-600 border-emerald-700 text-white shadow-md'
                      : 'bg-slate-800 border-slate-700 text-text-muted hover:bg-slate-700'
                  }`}
                >
                  🚀 use transform (GPU-friendly)
                </button>
                <button
                  onClick={() => handleToggle('left')}
                  className={`px-3 py-1.5 text-xs font-bold rounded border transition cursor-pointer ${
                    animationType === 'left'
                      ? 'bg-red-600 border-red-700 text-white shadow-md'
                      : 'bg-slate-800 border-slate-700 text-text-muted hover:bg-slate-700'
                  }`}
                >
                  ⚠️ use left (CPU-heavy)
                </button>
              </div>
            </div>

            <div className="text-[10px] text-text-faint leading-relaxed border-t border-border/40 pt-3">
              Notice: Animating with `left` forces Layout and Paint on every single frame, whereas `transform` communicates directly with the GPU.
            </div>
          </div>
        </div>

        {/* Pipeline & Layer visualization */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. Viewport & Pipeline activity</label>
          <div className="bg-card border border-border rounded-xl p-5 min-h-[220px] flex flex-col justify-between shadow-sm relative overflow-hidden">
            {/* Viewport mockup */}
            <div className="h-28 border border-border rounded-xl bg-slate-50/50 p-3 relative flex items-center">
              <div className="absolute left-3 right-3 border-b border-dashed border-slate-300"></div>
              
              {/* Animated Balloon Layer */}
              <div
                className="w-10 h-10 bg-primary/20 border-2 border-primary rounded-full flex items-center justify-center text-xs shadow-md transition-all duration-300 relative z-10 font-bold"
                style={
                  animationType === 'transform'
                    ? { transform: `translate3d(${balloonPosition}px, 0, 0)`, transition: 'transform 0.1s linear' }
                    : { left: `${balloonPosition}px`, position: 'relative' }
                }
              >
                🎈
              </div>
            </div>

            {/* Pipeline flowchart */}
            <div className="grid grid-cols-3 gap-2 text-center text-[9px] font-bold font-mono mt-3">
              <div className={`p-1.5 border rounded transition-all duration-200 ${
                activePipelineStage === 'layout' ? 'border-amber-500 bg-amber-500/10 text-amber-600 font-bold scale-[1.03]' : 'border-border bg-slate-900 text-text-faint'
              }`}>
                📐 Layout
              </div>
              <div className={`p-1.5 border rounded transition-all duration-200 ${
                activePipelineStage === 'paint' ? 'border-amber-500 bg-amber-500/10 text-amber-600 font-bold scale-[1.03]' : 'border-border bg-slate-900 text-text-faint'
              }`}>
                🎨 Paint
              </div>
              <div className={`p-1.5 border rounded transition-all duration-200 ${
                activePipelineStage === 'composite' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-600 font-bold scale-[1.03]' : 'border-border bg-slate-900 text-text-faint'
              }`}>
                🚁 Composite
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Console Output */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>Compositing GPU activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{compositeLog}</span>
        </div>
      </div>
    </div>
  );
}

// 33. JavaScript Engine V8 Demo (Episode 33)
function JavaScriptEngineDemo() {
  const [jsCode, setJsCode] = useState(`function greet() {
  console.log("Hello");
}
greet();`);
  const [activeStep, setActiveStep] = useState(-1);
  const [isTranslating, setIsTranslating] = useState(false);
  const [outputLog, setOutputLog] = useState('Click "Translate V8" to compile into CPU instructions.');
  
  const v8Steps = [
    {
      stage: 'parsing',
      title: '1. Parser (AST generation)',
      action: 'V8 Engine parses JS characters to build Abstract Syntax Tree (AST) structure.',
      codeVal: 'AST Nodes:\n- FunctionDeclaration (greet)\n- ExpressionStatement (Callgreet)'
    },
    {
      stage: 'bytecode',
      title: '2. Ignition (Interpreter)',
      action: 'V8 Ignition translates AST into intermediate bytecode bytes.',
      codeVal: 'Bytecode Ops:\n[0x54] LdaUndefined\n[0x23] Star r0\n[0x61] CallRuntime greet'
    },
    {
      stage: 'turbofan',
      title: '3. Turbofan (Optimizer)',
      action: 'V8 Turbofan compiles frequently run bytes into highly optimized native machine assembly.',
      codeVal: 'Optimized ASM:\nmov rax, [rbp-8]\njmp greet_assembly'
    },
    {
      stage: 'machine',
      title: '4. CPU Execution (Machine Binary)',
      action: 'CPU executes binary machine instructions directly. Output: "Hello".',
      codeVal: 'Machine Hex:\n55 48 89 E5 B8 01 00 00 00 C9 C3'
    }
  ];

  useEffect(() => {
    let timer;
    if (isTranslating && activeStep < 3) {
      timer = setTimeout(() => {
        const nextStep = activeStep + 1;
        setActiveStep(nextStep);
        setOutputLog(v8Steps[nextStep].action);
      }, 2400);
    } else if (activeStep === 3) {
      setIsTranslating(false);
    }
    return () => clearTimeout(timer);
  }, [isTranslating, activeStep]);

  const handleTranslate = (e) => {
    e.preventDefault();
    if (!jsCode.trim()) return;
    setIsTranslating(true);
    setActiveStep(0);
    setOutputLog(v8Steps[0].action);
  };

  const handleReset = () => {
    setActiveStep(-1);
    setIsTranslating(false);
    setOutputLog('Reset complete. Input code and click Translate.');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Editor panel */}
        <form onSubmit={handleTranslate} className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. JS Source Code Input</label>
          <div className="bg-slate-900 border border-border rounded-xl p-4 min-h-[220px] flex flex-col justify-between">
            <textarea
              value={jsCode}
              onChange={(e) => setJsCode(e.target.value)}
              disabled={isTranslating}
              className="w-full bg-transparent border-0 resize-none font-mono text-xs text-text-main outline-none flex-grow h-28 focus:ring-0"
              placeholder="Write javascript code here..."
            />
            
            <div className="flex gap-2 mt-4 pt-4 border-t border-border/40 shrink-0">
              <button
                type="submit"
                disabled={isTranslating || !jsCode.trim()}
                className="px-4 py-1.5 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white text-xs font-bold rounded-lg transition"
              >
                {isTranslating ? 'Translating...' : 'Translate V8'}
              </button>
              {activeStep >= 0 && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-text-muted text-xs font-bold rounded-lg transition"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </form>

        {/* V8 Engine stages */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. V8 Engine Translation pipeline</label>
          <div className="bg-card border border-border rounded-xl p-5 min-h-[220px] flex flex-col justify-between shadow-sm">
            {activeStep >= 0 ? (
              <div className="space-y-4">
                <div className="text-xs font-bold text-text-main">
                  {v8Steps[activeStep].title}
                </div>
                <pre className="p-3 bg-slate-950 border border-border rounded-lg text-[10px] text-text-muted font-mono leading-relaxed overflow-x-auto">
                  {v8Steps[activeStep].codeVal}
                </pre>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full py-12 text-xs text-text-faint italic select-none">
                V8 Translator is idle. Click Translate V8 to begin.
              </div>
            )}

            {/* Steps indicator nodes */}
            <div className="flex justify-between items-center text-[9px] font-bold font-mono border-t border-border/40 pt-3 mt-3">
              {v8Steps.map((s, idx) => (
                <div
                  key={s.stage}
                  className={`px-1.5 py-0.5 rounded border transition-colors ${
                    activeStep === idx
                      ? 'bg-primary/20 border-primary text-primary font-bold animate-pulse'
                      : activeStep > idx
                      ? 'bg-emerald-100 border-emerald-200 text-emerald-800'
                      : 'bg-slate-900 border-border text-text-faint'
                  }`}
                >
                  {s.stage}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Output Console Log */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>V8 Engine Compiler activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{outputLog}</span>
        </div>
      </div>
    </div>
  );
}

// 34. Execution Context Demo (Episode 34)
function ExecutionContextDemo() {
  const [step, setStep] = useState(0); // 0: idle, 1: Creation, 2: Global Execution, 3: Function Context, 4: Done
  const [contextLog, setContextLog] = useState('Click "Step Workspace" to start the Execution Context lifecycle.');

  const stepsData = [
    {
      action: '🏢 V8 scans script. Creation Phase: allocates variables inside Memory cabinet as undefined.',
      globalMemory: [
        { name: 'company', val: 'undefined' },
        { name: 'greet', val: 'function() {...}' }
      ],
      funcContext: null
    },
    {
      action: '▶️ Global Execution Phase: V8 executes line 1. company variable assigned to "Code Kathalu".',
      globalMemory: [
        { name: 'company', val: '"Code Kathalu"' },
        { name: 'greet', val: 'function() {...}' }
      ],
      funcContext: null
    },
    {
      action: '🪑 greet() invoked! Spawning a separate Function Execution Context workspace with its own Memory.',
      globalMemory: [
        { name: 'company', val: '"Code Kathalu"' },
        { name: 'greet', val: 'function() {...}' }
      ],
      funcContext: {
        name: 'greet() Context',
        memory: [
          { name: 'name', val: '"Venkat"' }
        ],
        execLog: 'console.log(name) ➔ Venkat'
      }
    },
    {
      action: '✅ Execution finished. Function context destroyed. Back to Global scope context.',
      globalMemory: [
        { name: 'company', val: '"Code Kathalu"' },
        { name: 'greet', val: 'function() {...}' }
      ],
      funcContext: null
    }
  ];

  const handleNextStep = () => {
    if (step < 4) {
      const nextStep = step + 1;
      setStep(nextStep);
      setContextLog(stepsData[nextStep - 1].action);
    }
  };

  const handleReset = () => {
    setStep(0);
    setContextLog('Reset complete. Click Step Workspace to run.');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Code View */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. JavaScript Script Sandbox</label>
          <div className="bg-slate-900 border border-border rounded-xl p-5 space-y-4 min-h-[240px] flex flex-col justify-between">
            <div className="font-mono text-xs space-y-1.5 text-text-muted">
              <div className={`${step === 2 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>
                let company = "Code Kathalu";
              </div>
              <div className="px-2">function greet() &#123;</div>
              <div className={`${step === 3 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2 pl-6'}`}>
                let name = "Venkat";
              </div>
              <div className="px-2 pl-6">console.log(name);</div>
              <div className="px-2">&#125;</div>
              <div className={`${step === 3 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>
                greet();
              </div>
            </div>

            <div className="flex gap-2 border-t border-border/40 pt-4">
              <button
                onClick={handleNextStep}
                disabled={step >= 4}
                className="px-4 py-1.5 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white text-xs font-bold rounded-lg transition"
              >
                {step === 0 ? 'Start Creation Phase' : step === 3 ? 'Destroy context' : step >= 4 ? 'Done' : 'Step Execution'}
              </button>
              {step > 0 && (
                <button
                  onClick={handleReset}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-text-muted text-xs font-bold rounded-lg transition"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Execution Context View */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. V8 Engine Workspace Contexts</label>
          <div className="bg-card border border-border rounded-xl p-5 min-h-[240px] flex flex-col justify-start gap-4 shadow-sm">
            {step > 0 ? (
              <div className="space-y-4 w-full">
                {/* Global Context */}
                <div className="p-3 border border-blue-200 bg-blue-50/50 rounded-xl space-y-2">
                  <div className="text-[10px] font-bold text-blue-900 uppercase">Global Execution Context</div>
                  <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                    <div className="bg-slate-900 text-text-muted p-2 rounded-lg">
                      <div className="text-[8px] text-text-faint font-bold border-b border-border/30 pb-0.5 mb-1">MEMORY (VARIABLES)</div>
                      {stepsData[step - 1].globalMemory.map((m) => (
                        <div key={m.name} className="flex justify-between">
                          <span className="text-primary">{m.name}:</span>
                          <span className="text-text-main font-bold">{m.val}</span>
                        </div>
                      ))}
                    </div>
                    <div className="bg-slate-900 text-text-muted p-2 rounded-lg">
                      <div className="text-[8px] text-text-faint font-bold border-b border-border/30 pb-0.5 mb-1">EXECUTION (THREAD)</div>
                      <div className="text-text-main font-semibold">
                        {step === 1 ? 'Creation scanning...' : step === 2 ? 'Running line 1...' : 'Executing lines...'}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Function Context */}
                {stepsData[step - 1].funcContext && (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-3 border border-purple-200 bg-purple-50/50 rounded-xl space-y-2"
                  >
                    <div className="text-[10px] font-bold text-purple-900 uppercase">Function Execution Context (greet)</div>
                    <div className="grid grid-cols-2 gap-2 text-[10px] font-mono">
                      <div className="bg-slate-900 text-text-muted p-2 rounded-lg">
                        <div className="text-[8px] text-text-faint font-bold border-b border-border/30 pb-0.5 mb-1">MEMORY</div>
                        {stepsData[step - 1].funcContext.memory.map((m) => (
                          <div key={m.name} className="flex justify-between">
                            <span className="text-primary">{m.name}:</span>
                            <span className="text-text-main font-bold">{m.val}</span>
                          </div>
                        ))}
                      </div>
                      <div className="bg-slate-900 text-text-muted p-2 rounded-lg">
                        <div className="text-[8px] text-text-faint font-bold border-b border-border/30 pb-0.5 mb-1">EXECUTION</div>
                        <div className="text-emerald-400 font-bold">{stepsData[step - 1].funcContext.execLog}</div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="flex items-center justify-center h-full py-16 text-xs text-text-faint italic select-none">
                Workspace desk is empty. Click Step to initialize.
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Output Console Log */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>Workspace engine activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{contextLog}</span>
        </div>
      </div>
    </div>
  );
}

// 35. Call Stack Demo (Episode 35)
function CallStackDemo() {
  const [demoType, setDemoType] = useState('nested'); // 'nested' or 'recursion'
  const [stack, setStack] = useState(['Global Context']);
  const [stepIndex, setStepIndex] = useState(0); // For nested steps
  const [recursionCount, setRecursionCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [stackLog, setStackLog] = useState('Select a scenario and click Start to execute V8 Call Stack.');

  const nestedSteps = [
    {
      action: '📁 one() is called. Pushing one() Execution Context to the top of the Call Stack.',
      stack: ['Global Context', 'one() Context']
    },
    {
      action: '📁 Inside one(), two() is called. Pushing two() Context to the top.',
      stack: ['Global Context', 'one() Context', 'two() Context']
    },
    {
      action: '📁 Inside two(), three() is called. Pushing three() Context to the top.',
      stack: ['Global Context', 'one() Context', 'two() Context', 'three() Context']
    },
    {
      action: 'Done output printed. three() complete. Popping three() off the stack.',
      stack: ['Global Context', 'one() Context', 'two() Context']
    },
    {
      action: 'two() complete. Popping two() off the stack.',
      stack: ['Global Context', 'one() Context']
    },
    {
      action: 'one() complete. Popping one() off the stack. Only Global Context remains.',
      stack: ['Global Context']
    }
  ];

  const handleStartNested = () => {
    setIsAnimating(true);
    setStepIndex(0);
    setStack(['Global Context', 'one() Context']);
    setStackLog(nestedSteps[0].action);
  };

  const handleNextNested = () => {
    if (stepIndex < 5) {
      const nextIdx = stepIndex + 1;
      setStepIndex(nextIdx);
      setStack(nestedSteps[nextIdx].stack);
      setStackLog(nestedSteps[nextIdx].action);
    } else {
      setIsAnimating(false);
    }
  };

  const handleStartRecursion = () => {
    setIsAnimating(true);
    setRecursionCount(0);
    setStack(['Global Context']);
    setStackLog('loop() called. Starting infinite recursion...');
  };

  useEffect(() => {
    let timer;
    if (demoType === 'recursion' && isAnimating && recursionCount < 10) {
      timer = setTimeout(() => {
        const nextCount = recursionCount + 1;
        setRecursionCount(nextCount);
        setStack((prev) => [...prev, `loop() Context #${nextCount}`]);
        setStackLog(`loop() #${nextCount} pushed. Stack size growing...`);
      }, 500);
    } else if (recursionCount === 10) {
      setIsAnimating(false);
      setStackLog('🚨 STACK OVERFLOW! Maximum Call Stack Size Exceeded. Loop crashed.');
    }
    return () => clearTimeout(timer);
  }, [isAnimating, recursionCount, demoType]);

  const handleReset = () => {
    setStack(['Global Context']);
    setStepIndex(0);
    setRecursionCount(0);
    setIsAnimating(false);
    setStackLog('Call Stack reset. Ready to run.');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Code & controls */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. Scenarios & Code Preview</label>
          <div className="bg-slate-900 border border-border rounded-xl p-5 space-y-4 min-h-[260px] flex flex-col justify-between">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => { setDemoType('nested'); handleReset(); }}
                className={`px-3 py-1 text-xs font-bold rounded border transition ${
                  demoType === 'nested' ? 'bg-primary text-white border-primary-dark' : 'bg-slate-800 text-text-muted border-slate-700'
                }`}
              >
                Nested Calls (one ➔ two ➔ three)
              </button>
              <button
                type="button"
                onClick={() => { setDemoType('recursion'); handleReset(); }}
                className={`px-3 py-1 text-xs font-bold rounded border transition ${
                  demoType === 'recursion' ? 'bg-primary text-white border-primary-dark' : 'bg-slate-800 text-text-muted border-slate-700'
                }`}
              >
                Recursion Loop (loop ➔ loop)
              </button>
            </div>

            {/* Code view */}
            <div className="font-mono text-xs text-text-muted bg-card/40 p-3 rounded-lg border border-border">
              {demoType === 'nested' ? (
                <div className="space-y-1">
                  <div>function one() &#123; two(); &#125;</div>
                  <div>function two() &#123; three(); &#125;</div>
                  <div>function three() &#123; console.log("Done"); &#125;</div>
                  <div className="text-primary font-bold">one();</div>
                </div>
              ) : (
                <div className="space-y-1">
                  <div>function loop() &#123;</div>
                  <div className="pl-4 text-red-400">loop(); // Infinite call!</div>
                  <div>&#125;</div>
                  <div className="text-primary font-bold">loop();</div>
                </div>
              )}
            </div>

            <div className="flex gap-2 border-t border-border/40 pt-4">
              {demoType === 'nested' ? (
                <>
                  <button
                    onClick={handleStartNested}
                    disabled={isAnimating}
                    className="px-4 py-1.5 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white text-xs font-bold rounded-lg transition"
                  >
                    Start Nested calls
                  </button>
                  <button
                    onClick={handleNextNested}
                    disabled={!isAnimating || stepIndex >= 5}
                    className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white disabled:opacity-40 text-xs font-bold rounded-lg transition"
                  >
                    Step Frame
                  </button>
                </>
              ) : (
                <button
                  onClick={handleStartRecursion}
                  disabled={isAnimating || recursionCount > 0}
                  className="px-4 py-1.5 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white text-xs font-bold rounded-lg transition"
                >
                  Start Recursion
                </button>
              )}

              {(stepIndex > 0 || recursionCount > 0) && (
                <button
                  onClick={handleReset}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-text-muted text-xs font-bold rounded-lg transition"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Call Stack Rack View */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. V8 Engine Call Stack (LIFO File Rack)</label>
          <div className="bg-card border border-border rounded-xl p-5 min-h-[260px] flex flex-col justify-end items-center relative shadow-sm overflow-hidden">
            {/* Stack Overflow Flash overlay */}
            {recursionCount === 10 && (
              <div className="absolute inset-0 bg-red-500/10 border border-red-500/30 rounded-xl flex items-center justify-center z-10 pointer-events-none">
                <span className="bg-red-100 border border-red-200 text-red-900 px-4 py-2 text-[11px] font-bold rounded shadow-md animate-pulse">
                  🚨 STACK OVERFLOW! Stack Limit Exceeded
                </span>
              </div>
            )}

            {/* Stack frames column (rendered bottom-up) */}
            <div className="w-full max-w-[280px] flex flex-col-reverse gap-2 bg-slate-900 border-2 border-border p-4 rounded-xl relative min-h-[180px]">
              <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-border rounded-b-xl"></div>
              
              <AnimatePresence>
                {stack.map((frame, idx) => (
                  <motion.div
                    key={frame}
                    initial={{ y: -20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className={`p-2 rounded-lg border text-center font-mono text-[10px] font-bold shadow-sm relative ${
                      idx === stack.length - 1
                        ? 'bg-amber-100 border-amber-200 text-amber-800 ring-2 ring-primary ring-offset-2 ring-offset-slate-900'
                        : 'bg-blue-100 border-blue-200 text-blue-800'
                    }`}
                  >
                    {frame}
                    {idx === stack.length - 1 && (
                      <span className="absolute -top-1.5 -right-1 bg-primary text-white text-[7px] font-bold px-1 rounded uppercase tracking-wider scale-95">
                        TOP
                      </span>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>

      {/* Output Console Log */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>Call Stack LIFO activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{stackLog}</span>
        </div>
      </div>
    </div>
  );
}

// 36. Web APIs Demo (Episode 36)
function WebApisDemo() {
  const [isRunning, setIsRunning] = useState(false);
  const [activeDept, setActiveDept] = useState(''); // 'timer', 'network', or ''
  const [timerVal, setTimerVal] = useState(0);
  const [outputs, setOutputs] = useState([]);
  const [apiLog, setApiLog] = useState('Select an asynchronous operation to test V8 delegation.');

  const runTimeoutDemo = () => {
    setIsRunning(true);
    setOutputs([]);
    setActiveDept('timer');
    setApiLog('console.log("Start") executed.');
    setOutputs((prev) => [...prev, 'Start']);
    
    setTimeout(() => {
      setApiLog('setTimeout() called. Delegated to Timer Dept. Continuing execution...');
      setOutputs((prev) => [...prev, 'End']);
      setApiLog('console.log("End") executed immediately.');
      
      let sec = 3;
      setTimerVal(sec);
      const countdown = setInterval(() => {
        sec -= 1;
        setTimerVal(sec);
        if (sec <= 0) {
          clearInterval(countdown);
          setActiveDept('');
          setOutputs((prev) => [...prev, 'Timer Done']);
          setApiLog('Timer Dept finished! Callback returned. console.log("Timer Done") printed.');
          setIsRunning(false);
        }
      }, 1000);
    }, 1000);
  };

  const runFetchDemo = () => {
    setIsRunning(true);
    setOutputs([]);
    setActiveDept('network');
    setApiLog('console.log("Start") executed.');
    setOutputs((prev) => [...prev, 'Start']);

    setTimeout(() => {
      setApiLog('fetch() called. Delegated to Network Dept. Continuing execution...');
      setOutputs((prev) => [...prev, 'End']);
      setApiLog('console.log("End") executed immediately.');

      setTimeout(() => {
        setActiveDept('');
        setOutputs((prev) => [...prev, 'Response: { id: 1, name: "Venkat" }']);
        setApiLog('Network Dept resolved! Callback returned API data response.');
        setIsRunning(false);
      }, 3000);
    }, 1000);
  };

  const handleReset = () => {
    setOutputs([]);
    setActiveDept('');
    setTimerVal(0);
    setIsRunning(false);
    setApiLog('Workspace reset. Ready to run.');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Controls */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. Asynchronous Triggers</label>
          <div className="bg-slate-900 border border-border rounded-xl p-5 space-y-4 min-h-[240px] flex flex-col justify-between">
            <div className="space-y-3">
              <span className="block text-xs text-text-muted font-bold">Select Operation:</span>
              <div className="flex gap-2">
                <button
                  onClick={runTimeoutDemo}
                  disabled={isRunning}
                  className="px-4 py-2 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white text-xs font-bold rounded-lg transition cursor-pointer"
                >
                  🕒 setTimeout() Timer
                </button>
                <button
                  onClick={runFetchDemo}
                  disabled={isRunning}
                  className="px-4 py-2 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white text-xs font-bold rounded-lg transition cursor-pointer"
                >
                  🌐 fetch() API Request
                </button>
              </div>
            </div>

            {/* Code preview */}
            <div className="font-mono text-xs text-text-muted bg-card/40 p-3 rounded-lg border border-border">
              {activeDept === 'timer' ? (
                <div className="space-y-1 text-[11px]">
                  <div>console.log("Start");</div>
                  <div className="text-primary font-bold">setTimeout(() =&gt; &#123;</div>
                  <div className="text-primary font-bold pl-4">console.log("Timer Done");</div>
                  <div className="text-primary font-bold">&#125;, 3000);</div>
                  <div>console.log("End");</div>
                </div>
              ) : (
                <div className="space-y-1 text-[11px]">
                  <div>console.log("Start");</div>
                  <div className="text-primary font-bold">fetch("/users");</div>
                  <div>console.log("End");</div>
                </div>
              )}
            </div>

            {outputs.length > 0 && (
              <button
                onClick={handleReset}
                disabled={isRunning}
                className="w-full py-1.5 bg-slate-800 hover:bg-slate-700 text-text-muted text-xs font-bold rounded-lg transition cursor-pointer"
              >
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Viewport simulation */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. Browser Architecture & outputs</label>
          <div className="bg-card border border-border rounded-xl p-5 min-h-[240px] flex flex-col justify-between shadow-sm">
            <div className="grid grid-cols-2 gap-4 h-28">
              {/* JS Engine Stack */}
              <div className="border border-border rounded-xl p-3 bg-slate-50/50 flex flex-col justify-between">
                <span className="text-[9px] font-bold text-text-faint uppercase">V8 Thread Execution</span>
                <div className="bg-slate-900 text-text-main font-mono text-[10px] p-2 rounded-lg text-center font-bold">
                  {isRunning ? 'Busy Executing...' : 'Idle'}
                </div>
              </div>

              {/* Web APIs */}
              <div className="border border-border rounded-xl p-3 bg-slate-50/50 flex flex-col gap-2 justify-center">
                <span className="text-[9px] font-bold text-text-faint uppercase text-center mb-1">Web APIs Dept</span>
                
                {/* Timer dept */}
                <div className={`p-1.5 border rounded text-[10px] font-bold text-center transition-all ${
                  activeDept === 'timer' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-800 scale-[1.02]' : 'border-border bg-slate-900 text-text-faint line-through'
                }`}>
                  🕒 Timer API {activeDept === 'timer' && `(${timerVal}s)`}
                </div>

                {/* Fetch dept */}
                <div className={`p-1.5 border rounded text-[10px] font-bold text-center transition-all ${
                  activeDept === 'network' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-800 scale-[1.02] animate-pulse' : 'border-border bg-slate-900 text-text-faint line-through'
                }`}>
                  🌐 Fetch API
                </div>
              </div>
            </div>

            {/* Outputs list */}
            <div className="border border-border rounded-xl p-3 bg-slate-900 font-mono text-xs">
              <span className="text-[8px] text-text-faint font-bold block mb-1">Console Output</span>
              {outputs.length > 0 ? (
                <div className="space-y-1 text-text-main">
                  {outputs.map((o, idx) => (
                    <div key={idx} className="flex gap-2">
                      <span className="text-primary font-bold">&gt;</span>
                      <span>{o}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <span className="text-text-faint italic text-[10px]">No outputs printed yet.</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Output Console Log */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>Web APIs activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{apiLog}</span>
        </div>
      </div>
    </div>
  );
}

// 37. Event Loop Demo (Episode 37)
function EventLoopDemo() {
  const [step, setStep] = useState(0); // 0: start, 1: log start, 2: settimeout call, 3: log end, 4: timer done queue, 5: loop transfer, 6: done
  const [callStack, setCallStack] = useState([]);
  const [callbackQueue, setCallbackQueue] = useState([]);
  const [consoleLogs, setConsoleLogs] = useState([]);
  const [eventLoopLog, setEventLoopLog] = useState('Click "Step Event Loop" to run line 1 of the script.');

  const handleNextStep = () => {
    switch (step) {
      case 0:
        setStep(1);
        setCallStack(['log("Start")']);
        setConsoleLogs((prev) => [...prev, 'Start']);
        setEventLoopLog('V8 pushes log("Start") onto Call Stack. Prints "Start".');
        break;
      case 1:
        setStep(2);
        setCallStack(['setTimeout()']);
        setEventLoopLog('setTimeout() called. JS Engine delegates 0ms timer task to Browser Web API and pops setTimeout off stack.');
        break;
      case 2:
        setStep(3);
        setCallStack(['log("End")']);
        setCallbackQueue(['Timer() Callback']);
        setConsoleLogs((prev) => [...prev, 'End']);
        setEventLoopLog('V8 pushes log("End") onto Call Stack, prints "End". Meanwhile, 0ms Timer finishes, placing Timer() callback into Callback Queue.');
        break;
      case 3:
        setStep(4);
        setCallStack([]);
        setEventLoopLog('Call Stack is now empty. Event Loop manager starts monitoring Stack and Callback Queue.');
        break;
      case 4:
        setStep(5);
        setCallStack(['Timer() Callback']);
        setCallbackQueue([]);
        setEventLoopLog('Call Stack is empty! Event Loop transfers Timer() callback from Callback Queue to Call Stack.');
        break;
      case 5:
        setStep(6);
        setCallStack([]);
        setConsoleLogs((prev) => [...prev, 'Timer']);
        setEventLoopLog('V8 executes Timer() callback. Prints "Timer" to Console. Lifecycle complete.');
        break;
      default:
        break;
    }
  };

  const handleReset = () => {
    setStep(0);
    setCallStack([]);
    setCallbackQueue([]);
    setConsoleLogs([]);
    setEventLoopLog('Workspace reset. Ready to run.');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Code & controls */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. Asynchronous Script Sandbox</label>
          <div className="bg-slate-900 border border-border rounded-xl p-5 space-y-4 min-h-[260px] flex flex-col justify-between">
            <div className="font-mono text-xs space-y-1.5 text-text-muted">
              <div className={`${step === 1 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>
                console.log("Start");
              </div>
              <div className={`${step === 2 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>
                setTimeout(() =&gt; &#123;
              </div>
              <div className={`${step === 5 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2 pl-6'}`}>
                console.log("Timer");
              </div>
              <div className="px-2">&#125;, 0);</div>
              <div className={`${step === 3 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>
                console.log("End");
              </div>
            </div>

            <div className="flex gap-2 border-t border-border/40 pt-4">
              <button
                onClick={handleNextStep}
                disabled={step >= 6}
                className="px-4 py-1.5 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white text-xs font-bold rounded-lg transition"
              >
                {step === 0 ? 'Start Script' : step >= 6 ? 'Completed' : 'Step Event Loop'}
              </button>
              {step > 0 && (
                <button
                  onClick={handleReset}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-text-muted text-xs font-bold rounded-lg transition"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Event Loop Flow visualization */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. V8 Runtime & Event Loop</label>
          <div className="bg-card border border-border rounded-xl p-5 min-h-[260px] flex flex-col justify-between shadow-sm overflow-hidden">
            <div className="grid grid-cols-3 gap-2 items-center h-28 relative">
              {/* Call Stack */}
              <div className="border border-border rounded-xl p-2 bg-slate-50/50 flex flex-col items-center justify-between h-full">
                <span className="text-[8px] font-bold text-text-faint uppercase">Call Stack</span>
                <div className="w-full space-y-1">
                  {callStack.length > 0 ? (
                    callStack.map((c) => (
                      <div key={c} className="bg-blue-100 border border-blue-200 text-blue-800 rounded p-1 text-[8px] font-bold text-center">
                        {c}
                      </div>
                    ))
                  ) : (
                    <div className="text-[8px] text-text-faint text-center py-2 italic">Empty</div>
                  )}
                </div>
              </div>

              {/* Event Loop Manager */}
              <div className="flex flex-col items-center justify-center h-full">
                <span className="text-[8px] font-bold text-text-faint uppercase mb-1">Event Loop</span>
                <motion.div
                  animate={step === 4 ? { rotate: 360 } : { rotate: 0 }}
                  transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                  className={`w-8 h-8 rounded-full border-2 border-dashed flex items-center justify-center text-xs ${
                    step === 4 ? 'border-emerald-500 text-emerald-600 bg-emerald-500/10' : 'border-border text-text-faint'
                  }`}
                >
                  🔄
                </motion.div>
              </div>

              {/* Callback Queue */}
              <div className="border border-border rounded-xl p-2 bg-slate-50/50 flex flex-col items-center justify-between h-full">
                <span className="text-[8px] font-bold text-text-faint uppercase">Callback Queue</span>
                <div className="w-full space-y-1">
                  {callbackQueue.length > 0 ? (
                    callbackQueue.map((c) => (
                      <div key={c} className="bg-amber-100 border border-amber-200 text-amber-800 rounded p-1 text-[8px] font-bold text-center">
                        {c}
                      </div>
                    ))
                  ) : (
                    <div className="text-[8px] text-text-faint text-center py-2 italic">Empty</div>
                  )}
                </div>
              </div>
            </div>

            {/* Console Output */}
            <div className="border border-border rounded-xl p-3 bg-slate-900 font-mono text-xs">
              <span className="text-[8px] text-text-faint font-bold block mb-1">Console Output</span>
              {consoleLogs.length > 0 ? (
                <div className="flex gap-2 text-text-main">
                  {consoleLogs.map((c, idx) => (
                    <span key={idx} className="bg-slate-800 px-1.5 py-0.5 rounded text-[10px]">
                      {c}
                    </span>
                  ))}
                </div>
              ) : (
                <span className="text-text-faint italic text-[10px]">No logs printed yet.</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Output Console Log */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>Event Loop activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{eventLoopLog}</span>
        </div>
      </div>
    </div>
  );
}

// 37. Callback Queue Demo (Episode 37)
function CallbackQueueDemo() {
  const [isRunning, setIsRunning] = useState(false);
  const [timers, setTimers] = useState({ A: 0, B: 0, C: 0 });
  const [queue, setQueue] = useState([]);
  const [queueLog, setQueueLog] = useState('Click "Start Timers" to run A, B, and C timeouts.');

  const runDemo = () => {
    setIsRunning(true);
    setQueue([]);
    setQueueLog('Registering setTimeout A (1s), B (2s), C (3s) to Timer Dept...');
    
    // Set initial countdowns
    setTimers({ A: 1, B: 2, C: 3 });

    let count = 0;
    const interval = setInterval(() => {
      count += 1;
      setTimers((prev) => ({
        A: Math.max(0, 1 - count),
        B: Math.max(0, 2 - count),
        C: Math.max(0, 3 - count)
      }));

      if (count === 1) {
        setQueue((prev) => [...prev, 'Callback A']);
        setQueueLog('Timer A finished! Callback A pushed to Callback Queue.');
      } else if (count === 2) {
        setQueue((prev) => [...prev, 'Callback B']);
        setQueueLog('Timer B finished! Callback B pushed to Callback Queue.');
      } else if (count === 3) {
        setQueue((prev) => [...prev, 'Callback C']);
        setQueueLog('Timer C finished! Callback C pushed to Callback Queue. Notice FIFO order: A ➔ B ➔ C.');
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 1000);
  };

  const handleReset = () => {
    setQueue([]);
    setTimers({ A: 0, B: 0, C: 0 });
    setIsRunning(false);
    setQueueLog('Queue reset. Ready to run.');
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Controls & code */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">1. Asynchronous Script Sandbox</label>
          <div className="bg-slate-900 border border-border rounded-xl p-5 space-y-4 min-h-[250px] flex flex-col justify-between">
            <div className="font-mono text-xs text-text-muted space-y-1">
              <div>setTimeout(A, 1000); // 1s delay</div>
              <div>setTimeout(B, 2000); // 2s delay</div>
              <div>setTimeout(C, 3000); // 3s delay</div>
            </div>

            <div className="flex gap-2 border-t border-border/40 pt-4">
              <button
                onClick={runDemo}
                disabled={isRunning}
                className="px-4 py-1.5 bg-primary hover:bg-primary-dark disabled:opacity-40 text-white text-xs font-bold rounded-lg transition cursor-pointer"
              >
                Start Timers
              </button>
              {(queue.length > 0 || isRunning) && (
                <button
                  onClick={handleReset}
                  disabled={isRunning}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-text-muted text-xs font-bold rounded-lg transition cursor-pointer"
                >
                  Reset
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Browser Architecture Queue */}
        <div className="space-y-3">
          <label className="block text-xs font-bold text-text-muted uppercase">2. Timer Dept & Waiting Room (Queue)</label>
          <div className="bg-card border border-border rounded-xl p-5 min-h-[250px] flex flex-col justify-between shadow-sm">
            <div className="grid grid-cols-2 gap-4">
              {/* Timer Dept */}
              <div className="border border-border rounded-xl p-3 bg-slate-50/50 flex flex-col gap-1.5 justify-start">
                <span className="text-[8px] font-bold text-text-faint uppercase text-center block mb-1">Timer API Dept</span>
                <div className={`p-1 border rounded text-[9px] font-mono text-center ${timers.A > 0 ? 'border-amber-400 bg-amber-50 text-amber-700 font-bold' : 'border-border bg-slate-900 text-text-faint line-through'}`}>
                  Timer A: {timers.A}s
                </div>
                <div className={`p-1 border rounded text-[9px] font-mono text-center ${timers.B > 0 ? 'border-amber-400 bg-amber-50 text-amber-700 font-bold' : 'border-border bg-slate-900 text-text-faint line-through'}`}>
                  Timer B: {timers.B}s
                </div>
                <div className={`p-1 border rounded text-[9px] font-mono text-center ${timers.C > 0 ? 'border-amber-400 bg-amber-50 text-amber-700 font-bold' : 'border-border bg-slate-900 text-text-faint line-through'}`}>
                  Timer C: {timers.C}s
                </div>
              </div>

              {/* Waiting Room Queue */}
              <div className="border border-border rounded-xl p-3 bg-slate-50/50 flex flex-col justify-start">
                <span className="text-[8px] font-bold text-text-faint uppercase text-center block mb-2">Waiting Room (Queue)</span>
                <div className="flex flex-col gap-1.5 w-full">
                  <AnimatePresence>
                    {queue.length > 0 ? (
                      queue.map((item, idx) => (
                        <motion.div
                          key={item}
                          initial={{ x: 20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          exit={{ x: -20, opacity: 0 }}
                          className="bg-slate-900 border border-border text-text-main font-mono text-[9px] p-1.5 rounded-lg text-center font-bold flex justify-between items-center"
                        >
                          <span>{item}</span>
                          <span className="text-[7px] text-primary bg-primary/10 px-1 rounded font-bold uppercase">
                            #{idx + 1}
                          </span>
                        </motion.div>
                      ))
                    ) : (
                      <div className="text-[9px] text-text-faint italic text-center py-4 select-none">
                        Waiting Room is empty.
                      </div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* FIFO rule text */}
            <div className="text-[9px] font-mono text-center text-text-faint border-t border-border/40 pt-2">
              Queue rule: FIFO (First In, First Out) scheduling.
            </div>
          </div>
        </div>
      </div>

      {/* Output Console Log */}
      <div className="p-4 bg-slate-900 border border-border rounded-xl">
        <div className="flex items-center gap-1.5 text-text-faint font-bold text-[9px] uppercase mb-2">
          <span>Callback Queue activity log</span>
        </div>
        <div className="font-mono text-xs text-text-main leading-relaxed min-h-[40px] flex items-center">
          <span className="text-primary mr-2">&gt;</span>
          <span className="cursor-blink">{queueLog}</span>
        </div>
      </div>
    </div>
  );
}

export default LiveDemo;

