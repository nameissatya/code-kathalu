import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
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
    case 'microtasks-macrotasks-demo':
      return <MicrotasksMacrotasksDemo />;
    case 'memory-heap-demo':
      return <MemoryHeapDemo />;
    case 'garbage-collection-demo':
      return <GarbageCollectionDemo />;
    case 'closures-demo':
      return <ClosuresDemo />;
    case 'prototype-chain-demo':
      return <PrototypeChainDemo />;
    case 'this-keyword-demo':
      return <ThisKeywordDemo />;
    case 'clr-demo':
      return <ClrDemo />;
    case 'il-demo':
      return <IlDemo />;
    case 'jit-demo':
      return <JitDemo />;
    case 'cts-cls-demo':
      return <CtsClsDemo />;
    case 'assembly-metadata-demo':
      return <AssemblyMetadataDemo />;
    case 'stack-heap-demo':
      return <StackHeapDemo />;
    case 'gc-generations-demo':
      return <GcGenerationsDemo />;
    case 'delegates-demo':
      return <DelegatesDemo />;
    case 'events-demo':
      return <EventsDemo />;
    case 'async-await-demo':
      return <AsyncAwaitDemo />;
    case 'threadpool-demo':
      return <ThreadPoolDemo />;
    case 'dependency-injection-demo':
      return <DependencyInjectionDemo />;
    case 'aspnet-request-lifecycle-demo':
      return <AspNetRequestLifecycleDemo />;
    case 'aspnet-kestrel-demo':
      return <AspNetKestrelDemo />;
    case 'aspnet-middleware-demo':
      return <AspNetMiddlewareDemo />;
    case 'aspnet-routing-demo':
      return <AspNetRoutingDemo />;
    case 'aspnet-model-binding-demo':
      return <AspNetModelBindingDemo />;
    case 'aspnet-controller-demo':
      return <AspNetControllerDemo />;
    case 'aspnet-service-demo':
      return <AspNetServiceDemo />;
    case 'aspnet-repository-demo':
      return <AspNetRepositoryDemo />;
    case 'aspnet-efcore-demo':
      return <AspNetEfCoreDemo />;
    case 'aspnet-filters-demo':
      return <AspNetFiltersDemo />;
    case 'aspnet-auth-demo':
      return <AspNetAuthDemo />;
    case 'aspnet-lifecycle-demo':
      return <AspNetLifecycleDemo />;
    case 'aspnet-project-structure-demo':
      return <AspNetProjectStructureDemo />;
    case 'aspnet-dependency-injection-demo':
      return <AspNetDependencyInjectionDemo />;
    case 'aspnet-service-lifetimes-demo':
      return <AspNetServiceLifetimesDemo />;
    case 'aspnet-appsettings-config-demo':
      return <AspNetAppSettingsConfigDemo />;
    case 'aspnet-program-cs-demo':
      return <AspNetProgramCsDemo />;
    case 'aspnet-exception-handling-demo':
      return <AspNetExceptionHandlingDemo />;
    case 'aspnet-logging-demo':
      return <AspNetLoggingDemo />;
    case 'aspnet-health-checks-demo':
      return <AspNetHealthChecksDemo />;
    case 'nextjs-why-next-demo':
      return <NextJsWhyNextDemo />;
    case 'nextjs-routing-demo':
      return <NextJsRoutingDemo />;
    case 'nextjs-layouts-demo':
      return <NextJsLayoutsDemo />;
    case 'nextjs-loading-demo':
      return <NextJsLoadingDemo />;
    case 'nextjs-error-demo':
      return <NextJsErrorDemo />;
    case 'nextjs-notfound-demo':
      return <NextJsNotFoundDemo />;
    case 'nextjs-serverclient-demo':
      return <NextJsServerClientDemo />;
    case 'nextjs-hydration-demo':
      return <NextJsHydrationDemo />;
    case 'nextjs-useclient-demo':
      return <NextJsUseClientDemo />;
    case 'nextjs-composition-demo':
      return <NextJsCompositionDemo />;
    case 'nextjs-fetchcache-demo':
      return <NextJsFetchCacheDemo />;
    case 'nextjs-revalidation-demo':
      return <NextJsRevalidationDemo />;
    case 'nextjs-route-handlers-demo':
      return <NextJsRouteHandlersDemo />;
    case 'nextjs-lifecycle-demo':
      return <NextJsLifecycleDemo />;
    case 'nextjs-server-actions-demo':
      return <NextJsServerActionsDemo />;
    case 'nextjs-form-status-demo':
      return <NextJsFormStatusDemo />;
    case 'nextjs-build-deploy-demo':
      return <NextJsBuildDeployDemo />;
    case 'ts-why-typescript-demo':
      return <TsWhyTypeScriptDemo />;
    case 'ts-inference-primitives-demo':
      return <TsInferencePrimitivesDemo />;
    case 'ts-union-literal-demo':
      return <TsUnionLiteralDemo />;
    case 'ts-aliases-interfaces-demo':
      return <TsAliasesInterfacesDemo />;
    case 'ts-functions-demo':
      return <TsFunctionsDemo />;
    case 'ts-classes-modifiers-demo':
      return <TsClassesModifiersDemo />;
    case 'ts-inheritance-demo':
      return <TsInheritanceDemo />;
    case 'ts-any-unknown-never-demo':
      return <TsAnyUnknownNeverDemo />;
    case 'ts-generics-demo':
      return <TsGenericsDemo />;
    case 'ts-utility-types-demo':
      return <TsUtilityTypesDemo />;
    case 'ts-keyof-typeof-demo':
      return <TsKeyofTypeofDemo />;
    case 'ts-conditional-mapped-demo':
      return <TsConditionalMappedDemo />;
    case 'ai-intro-demo':
      return <AiIntroDemo />;
    case 'ai-hierarchy-demo':
      return <AiHierarchyDemo />;
    case 'ai-tokens-demo':
      return <AiTokensDemo />;
    case 'ai-context-demo':
      return <AiContextDemo />;
    case 'ai-embeddings-demo':
      return <AiEmbeddingsDemo />;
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
        if (nextCount >= 10) {
          setIsAnimating(false);
          setStackLog('🚨 STACK OVERFLOW! Maximum Call Stack Size Exceeded. Loop crashed.');
        } else {
          setStackLog(`loop() #${nextCount} pushed. Stack size growing...`);
        }
      }, 500);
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
      setTimers({
        A: Math.max(0, 1 - count),
        B: Math.max(0, 2 - count),
        C: Math.max(0, 3 - count)
      });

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

// 38. Microtasks vs Macrotasks Demo (Episode 39)
function MicrotasksMacrotasksDemo() {
  const [step, setStep] = useState(0); // 0: start, 1: log start, 2: register setTimeout, 3: register Promise, 4: log end, 5: microtasks check, 6: run promise, 7: macrotasks check, 8: run setTimeout, 9: done
  const [callStack, setCallStack] = useState([]);
  const [microtasks, setMicrotasks] = useState([]);
  const [macrotasks, setMacrotasks] = useState([]);
  const [logs, setLogs] = useState([]);
  const [status, setStatus] = useState('Click "Start Script" to trace the execution step-by-step.');

  const handleNextStep = () => {
    switch (step) {
      case 0:
        setStep(1);
        setCallStack(['log("Start")']);
        setLogs(['Start']);
        setStatus('Call Stack: console.log("Start") runs. Output "Start" printed.');
        break;
      case 1:
        setStep(2);
        setCallStack(['setTimeout(...)']);
        setMacrotasks(['Callback (setTimeout)']);
        setStatus('Call Stack: setTimeout registers callback with Timer Web API (Macrotask Queue). Pushed off stack.');
        break;
      case 2:
        setStep(3);
        setCallStack(['Promise.then(...)']);
        setMicrotasks(['Callback (Promise)']);
        setStatus('Call Stack: Promise.resolve() resolves, registering then() callback in VIP Microtask Queue. Pushed off stack.');
        break;
      case 3:
        setStep(4);
        setCallStack(['log("End")']);
        setLogs(prev => [...prev, 'End']);
        setStatus('Call Stack: console.log("End") runs. Output "End" printed.');
        break;
      case 4:
        setStep(5);
        setCallStack([]);
        setStatus('Synchronous script execution finishes. Call Stack is empty. Event Loop checks VIP Microtask Queue.');
        break;
      case 5:
        setStep(6);
        setCallStack(['Callback (Promise)']);
        setMicrotasks([]);
        setStatus('Event Loop finds a VIP callback! Transfers Promise callback from Microtask Queue to Call Stack.');
        break;
      case 6:
        setStep(7);
        setCallStack([]);
        setLogs(prev => [...prev, 'Promise']);
        setStatus('Promise callback runs. Output "Promise" printed. Call Stack is empty. Event Loop checks Microtask Queue again (Empty).');
        break;
      case 7:
        setStep(8);
        setCallStack(['Callback (setTimeout)']);
        setMacrotasks([]);
        setStatus('No microtasks left. Event Loop dequeues the oldest Macrotask (setTimeout callback) and pushes it onto the Call Stack.');
        break;
      case 8:
        setStep(9);
        setCallStack([]);
        setLogs(prev => [...prev, 'Timer']);
        setStatus('setTimeout callback runs. Output "Timer" printed. Execution complete!');
        break;
      default:
        break;
    }
  };

  const handleReset = () => {
    setStep(0);
    setCallStack([]);
    setMicrotasks([]);
    setMacrotasks([]);
    setLogs([]);
    setStatus('Sandbox reset. Click "Start Script".');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Code Block */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Script Sandbox</h4>
            <div className="font-mono text-xs space-y-1.5 text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed">
              <div className={`${step === 1 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>console.log("Start");</div>
              <div className={`${step === 2 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>setTimeout(() =&gt; console.log("Timer"), 0);</div>
              <div className={`${step === 3 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>Promise.resolve().then(() =&gt; console.log("Promise"));</div>
              <div className={`${step === 4 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>console.log("End");</div>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={handleNextStep} disabled={step >= 9} className="px-4 py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition disabled:opacity-40">
              {step === 0 ? 'Start Script' : step >= 9 ? 'Completed' : 'Step Event Loop'}
            </button>
            {step > 0 && (
              <button onClick={handleReset} className="px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition">
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Runtime Visualization */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">V8 Runtime & Queues</h4>
            <div className="grid grid-cols-3 gap-3">
              {/* Call Stack */}
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg flex flex-col items-center min-h-[100px]">
                <span className="text-[9px] text-slate-400 font-bold uppercase mb-2">Call Stack</span>
                <div className="w-full space-y-1">
                  {callStack.map((item, idx) => (
                    <div key={idx} className="bg-sky-500/20 border border-sky-500/30 text-sky-400 font-mono text-[9px] p-1 rounded text-center font-bold">
                      {item}
                    </div>
                  ))}
                  {callStack.length === 0 && <span className="text-[9px] text-slate-600 italic">Empty</span>}
                </div>
              </div>

              {/* VIP Microtask Queue */}
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg flex flex-col items-center min-h-[100px]">
                <span className="text-[9px] text-amber-400 font-bold uppercase mb-2">⭐ VIP Queue</span>
                <div className="w-full space-y-1">
                  {microtasks.map((item, idx) => (
                    <div key={idx} className="bg-amber-500/20 border border-amber-500/30 text-amber-400 font-mono text-[9px] p-1 rounded text-center font-bold">
                      {item}
                    </div>
                  ))}
                  {microtasks.length === 0 && <span className="text-[9px] text-slate-600 italic">Empty</span>}
                </div>
              </div>

              {/* Macrotask Queue */}
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg flex flex-col items-center min-h-[100px]">
                <span className="text-[9px] text-purple-400 font-bold uppercase mb-2">🚪 Normal Queue</span>
                <div className="w-full space-y-1">
                  {macrotasks.map((item, idx) => (
                    <div key={idx} className="bg-purple-500/20 border border-purple-500/30 text-purple-400 font-mono text-[9px] p-1 rounded text-center font-bold">
                      {item}
                    </div>
                  ))}
                  {macrotasks.length === 0 && <span className="text-[9px] text-slate-600 italic">Empty</span>}
                </div>
              </div>
            </div>

            {/* Console Output */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-xs">
              <span className="text-[9px] text-slate-400 font-bold block mb-1">Console Output</span>
              <div className="flex flex-wrap gap-1.5 min-h-[20px]">
                {logs.map((logStr, idx) => (
                  <span key={idx} className="bg-slate-900 px-2 py-0.5 border border-slate-800 rounded text-slate-300">{logStr}</span>
                ))}
                {logs.length === 0 && <span className="text-slate-600 italic text-[10px]">No outputs yet</span>}
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{status}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 39. Memory Heap Demo (Episode 40)
function MemoryHeapDemo() {
  const [stack, setStack] = useState([]);
  const [heap, setHeap] = useState([]);
  const [log, setLog] = useState('Click buttons below to declare variables and see memory allocation.');

  const declarePrimitive = () => {
    setStack(prev => {
      if (prev.some(s => s.name === 'age')) return prev;
      return [...prev, { name: 'age', type: 'Primitive', val: '25' }];
    });
    setLog('Primitive age = 25 is stored directly on the Call Stack (Employee Desk) inside the Execution Context.');
  };

  const declareObject = () => {
    setStack(prev => {
      if (prev.some(s => s.name === 'user')) return prev;
      return [...prev, { name: 'user', type: 'Reference', val: 'Ref: #x108' }];
    });
    setHeap(prev => {
      if (prev.some(h => h.id === '#x108')) return prev;
      return [...prev, { id: '#x108', content: '{ name: "Venkat", age: 25 }' }];
    });
    setLog('Object user is allocated in the Memory Heap (Warehouse). Only its address tag (#x108) is stored on the Call Stack.');
  };

  const declareReference = () => {
    setStack(prev => {
      if (prev.some(s => s.name === 'user2')) return prev;
      return [...prev, { name: 'user2', type: 'Reference', val: 'Ref: #x108' }];
    });
    setLog('Variable user2 copies the reference value of user (#x108). No new object is created in the Memory Heap!');
  };

  const handleReset = () => {
    setStack([]);
    setHeap([]);
    setLog('Memory space reset.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Sandbox controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Memory Sandbox</h4>
            <div className="space-y-2 font-mono text-xs text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900">
              <div>let age = 25;</div>
              <div>let user = &#123; name: "Venkat", age: 25 &#125;;</div>
              <div>let user2 = user; // copy pointer</div>
            </div>
            <div className="flex flex-col gap-2 mt-4">
              <button onClick={declarePrimitive} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                1. Declare Primitive (age = 25)
              </button>
              <button onClick={declareObject} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                2. Declare Object (user = &#123;...&#125;)
              </button>
              <button onClick={declareReference} disabled={stack.filter(s => s.name === 'user').length === 0} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 disabled:opacity-40 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                3. Reference Copy (user2 = user)
              </button>
            </div>
          </div>
          {stack.length > 0 && (
            <button onClick={handleReset} className="mt-4 px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition">
              Reset Memory
            </button>
          )}
        </div>

        {/* Memory visualization */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Memory Allocation Layout</h4>
            <div className="grid grid-cols-2 gap-4">
              {/* Stack Desk */}
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg min-h-[140px] flex flex-col justify-between">
                <span className="text-[9px] text-slate-400 font-bold uppercase mb-2 text-center block">Call Stack (Desk)</span>
                <div className="space-y-1.5 flex-1">
                  {stack.map((s, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 p-1.5 rounded text-[9px] font-mono text-slate-300 flex justify-between">
                      <span className="text-sky-400">{s.name}</span>
                      <span className="text-slate-400">➜</span>
                      <span className="text-amber-400 font-bold">{s.val}</span>
                    </div>
                  ))}
                  {stack.length === 0 && <div className="text-[9px] text-slate-700 text-center italic py-6">Desk is empty</div>}
                </div>
              </div>

              {/* Heap Warehouse */}
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg min-h-[140px] flex flex-col justify-between">
                <span className="text-[9px] text-slate-400 font-bold uppercase mb-2 text-center block">Memory Heap (Warehouse)</span>
                <div className="space-y-1.5 flex-1">
                  {heap.map((h, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-850 p-2 rounded text-[9px] font-mono text-slate-300 space-y-1 relative">
                      <span className="absolute top-1 right-1 bg-amber-500/10 text-amber-500 px-1 rounded text-[7px] font-bold">{h.id}</span>
                      <div className="text-purple-400 font-bold">Object Box</div>
                      <div className="text-[8px] text-slate-400">{h.content}</div>
                    </div>
                  ))}
                  {heap.length === 0 && <div className="text-[9px] text-slate-700 text-center italic py-6">Warehouse is empty</div>}
                </div>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 40. Garbage Collection Demo (Episode 41)
function GarbageCollectionDemo() {
  const [refs, setRefs] = useState({ user1: 'Ref: #x102', user2: 'Ref: #x102' });
  const [heapObjects, setHeapObjects] = useState([{ id: '#x102', value: '{ name: "Venkat" }', refCount: 2 }]);
  const [log, setLog] = useState('Both user1 and user2 point to Object #x102. Ref count is 2.');

  const nullifyUser1 = () => {
    setRefs(prev => ({ ...prev, user1: 'null' }));
    setHeapObjects(prev => prev.map(obj => obj.id === '#x102' ? { ...obj, refCount: obj.refCount - 1 } : obj));
    setLog('user1 set to null. Ref count to Object #x102 is now 1 (user2 still references it).');
  };

  const nullifyUser2 = () => {
    setRefs(prev => ({ ...prev, user2: 'null' }));
    setHeapObjects(prev => prev.map(obj => obj.id === '#x102' ? { ...obj, refCount: obj.refCount - 1 } : obj));
    setLog('user2 set to null. Ref count to Object #x102 is 0! Object becomes unreachable.');
  };

  const runGarbageCollector = () => {
    const isUnreachable = heapObjects.some(obj => obj.refCount <= 0);
    if (isUnreachable) {
      setHeapObjects([]);
      setLog('Garbage Collector sweeped! Unreachable Object #x102 has been successfully cleared from memory heap.');
    } else {
      setLog('Garbage Collector executed: All objects are reachable. No heap memory cleared.');
    }
  };

  const handleReset = () => {
    setRefs({ user1: 'Ref: #x102', user2: 'Ref: #x102' });
    setHeapObjects([{ id: '#x102', value: '{ name: "Venkat" }', refCount: 2 }]);
    setLog('Memory reset.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Actions panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Memory Operations</h4>
            <div className="space-y-2 font-mono text-xs text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 mb-4">
              <div>let user1 = &#123; name: "Venkat" &#125;;</div>
              <div>let user2 = user1;</div>
            </div>
            <div className="space-y-2">
              <button onClick={nullifyUser1} disabled={refs.user1 === 'null'} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 disabled:opacity-40 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                Run: user1 = null;
              </button>
              <button onClick={nullifyUser2} disabled={refs.user2 === 'null'} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 disabled:opacity-40 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                Run: user2 = null;
              </button>
              <button onClick={runGarbageCollector} className="w-full text-left px-3 py-2 bg-primary border-none text-slate-950 text-xs font-bold rounded-lg hover:bg-sky-400 cursor-pointer transition">
                Trigger Garbage Collector (Sweep)
              </button>
            </div>
          </div>
          {(refs.user1 === 'null' || refs.user2 === 'null') && (
            <button onClick={handleReset} className="mt-4 px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition">
              Reset Memory
            </button>
          )}
        </div>

        {/* Layout */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Garbage Collector Radar</h4>
            <div className="grid grid-cols-2 gap-4">
              {/* Active references */}
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg min-h-[140px]">
                <span className="text-[9px] text-slate-400 font-bold uppercase mb-2 text-center block">Execution Scope Refs</span>
                <div className="space-y-2">
                  <div className="bg-slate-900 border border-slate-800 p-2 rounded text-[9px] font-mono text-slate-300 flex justify-between">
                    <span className="text-sky-400">user1</span>
                    <span className={`${refs.user1 === 'null' ? 'text-red-400' : 'text-emerald-400 font-bold'}`}>{refs.user1}</span>
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-2 rounded text-[9px] font-mono text-slate-300 flex justify-between">
                    <span className="text-sky-400">user2</span>
                    <span className={`${refs.user2 === 'null' ? 'text-red-400' : 'text-emerald-400 font-bold'}`}>{refs.user2}</span>
                  </div>
                </div>
              </div>

              {/* Memory Heap */}
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg min-h-[140px] flex flex-col justify-between">
                <span className="text-[9px] text-slate-400 font-bold uppercase mb-2 text-center block">Memory Heap</span>
                <div className="space-y-1.5 flex-1 flex flex-col justify-center">
                  <AnimatePresence>
                    {heapObjects.map((obj, idx) => (
                      <motion.div key={idx} exit={{ scale: 0.5, opacity: 0 }} transition={{ duration: 0.5 }} className={`bg-slate-900 border p-2.5 rounded text-[9px] font-mono text-slate-300 space-y-1 relative ${obj.refCount > 0 ? 'border-slate-850' : 'border-red-500/50 bg-red-950/10'}`}>
                        <span className="absolute top-1 right-1 bg-amber-500/10 text-amber-500 px-1 rounded text-[7px] font-bold">{obj.id}</span>
                        <div className="text-purple-400 font-bold">Object Block</div>
                        <div className="text-[8px] text-slate-400">{obj.value}</div>
                        <div className="text-[8px] text-amber-400 font-bold">Active Links: {obj.refCount}</div>
                      </motion.div>
                    ))}
                    {heapObjects.length === 0 && (
                      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[9px] text-slate-700 text-center italic py-6">
                        Heap Cleared!
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 41. Closures Demo (Episode 42)
function ClosuresDemo() {
  const [outerActive, setOuterActive] = useState(false);
  const [lockerContent, setLockerContent] = useState(null);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Click "Call outer()" to declare a counter function.');

  const runOuter = () => {
    setOuterActive(true);
    setLockerContent(0);
    setLog('outer() executes, declares count = 0. Upon exit, count is preserved inside a glowing "Secret Locker (Closure)".');
  };

  const runCounter = () => {
    if (lockerContent === null) return;
    setLockerContent(prev => {
      const nextVal = prev + 1;
      setLogs(l => [...l, `counter() ➜ prints: ${nextVal}`]);
      return nextVal;
    });
    setLog('counter() (inner function) executes, increments and prints the count preserved in the Secret Locker closure!');
  };

  const handleReset = () => {
    setOuterActive(false);
    setLockerContent(null);
    setLogs([]);
    setLog('Workspace reset.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Code operations */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Closure Sandbox</h4>
            <div className="font-mono text-[10px] text-slate-400 bg-slate-950 p-3.5 rounded-lg border border-slate-900 leading-relaxed mb-4">
              <div>function outer() &#123;</div>
              <div className="pl-4">let count = 0;</div>
              <div className="pl-4">return () =&gt; &#123; count++; console.log(count); &#125;;</div>
              <div>&#125;</div>
              <div>const counter = outer();</div>
            </div>
            <div className="space-y-2">
              <button onClick={runOuter} disabled={outerActive} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 disabled:opacity-40 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                1. Call outer() (Returns counter)
              </button>
              <button onClick={runCounter} disabled={lockerContent === null} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 disabled:opacity-40 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                2. Call counter() (Execute inner)
              </button>
            </div>
          </div>
          {outerActive && (
            <button onClick={handleReset} className="mt-4 px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition">
              Reset Sandbox
            </button>
          )}
        </div>

        {/* Visual elements */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Closure Secret Locker</h4>
            <div className="grid grid-cols-2 gap-4">
              {/* Execution Stack */}
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg min-h-[120px] flex flex-col justify-between">
                <span className="text-[9px] text-slate-400 font-bold uppercase mb-2 text-center block">Call Stack</span>
                <div className="w-full flex-1 flex flex-col justify-center items-center text-center">
                  {outerActive ? (
                    <div className="bg-slate-900 border border-slate-800 text-slate-400 p-1.5 rounded text-[8px] font-mono line-through">
                      outer() [Popped]
                    </div>
                  ) : (
                    <span className="text-[9px] text-slate-700 italic">Stack empty</span>
                  )}
                </div>
              </div>

              {/* Closure Locker */}
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg min-h-[120px] flex flex-col justify-between">
                <span className="text-[9px] text-slate-400 font-bold uppercase mb-2 text-center block">Secret Locker (Closure)</span>
                <div className="w-full flex-1 flex flex-col justify-center items-center">
                  {lockerContent !== null ? (
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-amber-500/10 border-2 border-dashed border-amber-500/40 p-3 rounded-xl text-center space-y-1 shadow-lg shadow-amber-500/5 animate-pulse">
                      <span className="text-[8px] font-bold text-amber-500 uppercase tracking-widest block">Closure Scope</span>
                      <span className="font-mono text-xl font-extrabold text-amber-400 block">count: {lockerContent}</span>
                    </motion.div>
                  ) : (
                    <span className="text-[9px] text-slate-700 italic">No closure created yet</span>
                  )}
                </div>
              </div>
            </div>

            {/* Console Log */}
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 font-mono text-[10px]">
              <span className="text-[8px] text-slate-400 font-bold block mb-1">Console logs</span>
              <div className="space-y-0.5">
                {logs.map((logStr, idx) => (
                  <div key={idx} className="text-slate-300">{logStr}</div>
                ))}
                {logs.length === 0 && <span className="text-slate-700 italic">No output yet</span>}
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 42. Prototype Chain Demo (Episode 43)
function PrototypeChainDemo() {
  const [searchStep, setSearchStep] = useState(null); // 'employee', 'person', 'objectProto', 'null'
  const [log, setLog] = useState('Select a property lookup to search the Prototype Chain family tree.');

  const runLookup = (prop) => {
    setSearchStep('employee');
    setLog(`Starting lookup for "${prop}" on the employee object...`);

    setTimeout(() => {
      if (prop === 'name') {
        setSearchStep('found-employee');
        setLog(`Success! Property "${prop}" was found directly on the employee object.`);
      } else {
        setSearchStep('person');
        setLog(`Property "${prop}" was NOT found on employee. Delegating search to prototype person...`);

        setTimeout(() => {
          if (prop === 'greet') {
            setSearchStep('found-person');
            setLog(`Success! Method "${prop}" was found on the person prototype object.`);
          } else {
            setSearchStep('objectProto');
            setLog(`Method "${prop}" was NOT found on person. Delegating search to grandparent Object.prototype...`);

            setTimeout(() => {
              if (prop === 'toString') {
                setSearchStep('found-objectProto');
                setLog(`Success! Method "${prop}" was found on Object.prototype.`);
              } else {
                setSearchStep('null');
                setLog(`Property "${prop}" was NOT found on Object.prototype. Prototype search reached null. Return: undefined.`);
              }
            }, 1000);
          }
        }, 1000);
      }
    }, 1000);
  };

  const handleReset = () => {
    setSearchStep(null);
    setLog('Workspace reset. Select a lookup.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* lookup trigger buttons */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Object Setup</h4>
            <div className="font-mono text-[9px] text-slate-400 bg-slate-950 p-3 rounded-lg border border-slate-900 leading-relaxed mb-4">
              <div>const person = &#123; greet() &#123; console.log("Hi") &#125; &#125;;</div>
              <div>const employee = Object.create(person);</div>
              <div>employee.name = "Venkat";</div>
            </div>
            <div className="space-y-2">
              <button onClick={() => runLookup('name')} disabled={searchStep !== null && !searchStep.startsWith('found-') && searchStep !== 'null'} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                Lookup: employee.name
              </button>
              <button onClick={() => runLookup('greet')} disabled={searchStep !== null && !searchStep.startsWith('found-') && searchStep !== 'null'} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                Lookup: employee.greet()
              </button>
              <button onClick={() => runLookup('toString')} disabled={searchStep !== null && !searchStep.startsWith('found-') && searchStep !== 'null'} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                Lookup: employee.toString()
              </button>
              <button onClick={() => runLookup('salary')} disabled={searchStep !== null && !searchStep.startsWith('found-') && searchStep !== 'null'} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                Lookup: employee.salary
              </button>
            </div>
          </div>
          {searchStep !== null && (
            <button onClick={handleReset} className="mt-4 px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition">
              Reset Chain
            </button>
          )}
        </div>

        {/* Chain visualization */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Prototype Ladder Search</h4>
            <div className="space-y-2">
              {/* employee */}
              <div className={`p-2 border rounded-lg text-[10px] flex justify-between items-center transition ${searchStep === 'employee' ? 'border-primary bg-primary/10 font-bold text-primary animate-pulse scale-[1.02]' : searchStep === 'found-employee' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-bold' : 'border-slate-850 bg-slate-950 text-slate-400'}`}>
                <span>employee</span>
                <span className="font-mono text-[8px] bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 text-slate-500">&#123; name: "Venkat" &#125;</span>
              </div>
              <div className="text-center text-[10px] text-slate-600 font-bold">↓ [[Prototype]] link</div>

              {/* person */}
              <div className={`p-2 border rounded-lg text-[10px] flex justify-between items-center transition ${searchStep === 'person' ? 'border-primary bg-primary/10 font-bold text-primary animate-pulse scale-[1.02]' : searchStep === 'found-person' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-bold' : 'border-slate-850 bg-slate-950 text-slate-400'}`}>
                <span>person Prototype</span>
                <span className="font-mono text-[8px] bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 text-slate-500">&#123; greet() &#125;</span>
              </div>
              <div className="text-center text-[10px] text-slate-600 font-bold">↓ [[Prototype]] link</div>

              {/* Object.prototype */}
              <div className={`p-2 border rounded-lg text-[10px] flex justify-between items-center transition ${searchStep === 'objectProto' ? 'border-primary bg-primary/10 font-bold text-primary animate-pulse scale-[1.02]' : searchStep === 'found-objectProto' ? 'border-emerald-500 bg-emerald-500/10 text-emerald-400 font-bold' : 'border-slate-850 bg-slate-950 text-slate-400'}`}>
                <span>Object.prototype (CEO)</span>
                <span className="font-mono text-[8px] bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 text-slate-500">&#123; toString, ... &#125;</span>
              </div>
              <div className="text-center text-[10px] text-slate-600 font-bold">↓ [[Prototype]] link</div>

              {/* null */}
              <div className={`p-2 border rounded-lg text-[10px] flex justify-between items-center transition ${searchStep === 'null' ? 'border-red-500 bg-red-950/20 text-red-400 font-bold scale-[1.02]' : 'border-slate-850 bg-slate-950 text-slate-600'}`}>
                <span>null</span>
                <span className="font-mono text-[8px] text-slate-600 italic">Terminator</span>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 43. this Keyword Demo (Episode 44)
function ThisKeywordDemo() {
  const [callerType, setCallerType] = useState('');
  const [thisOutput, setThisOutput] = useState('Not called');
  const [log, setLog] = useState('Click invocation styles below to see how the this pointer binds dynamically.');

  const runMethodCall = () => {
    setCallerType('method');
    setThisOutput('user (Object)');
    setLog('Called via user.greet(). The function context before the dot (.) implicitly binds this to the user object.');
  };

  const runStandaloneCall = () => {
    setCallerType('standalone');
    setThisOutput('undefined (strict mode) or window');
    setLog('Called stand-alone as greet(). Strict mode forbids default global binding, evaluating this to undefined.');
  };

  const runExplicitCall = () => {
    setCallerType('explicit');
    setThisOutput('customUser2 (Object)');
    setLog('Called using greet.call(customUser2). call() explicitly overrides and binds this to the customUser2 object.');
  };

  const runArrowCall = () => {
    setCallerType('arrow');
    setThisOutput('window (Global)');
    setLog('Arrow functions do not bind their own this. They inherit it lexically from their outer scope (here, the window/module).');
  };

  const handleReset = () => {
    setCallerType('');
    setThisOutput('Not called');
    setLog('Workspace reset. Ready to invoke.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Invocation Buttons */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Caller Patterns</h4>
            <div className="font-mono text-[9px] text-slate-400 bg-slate-950 p-3 rounded-lg border border-slate-900 leading-relaxed mb-4">
              <div>const user = &#123; name: "Venkat", greet() &#123; console.log(this.name) &#125; &#125;;</div>
              <div>const arrowGreet = () =&gt; console.log(this);</div>
            </div>
            <div className="space-y-2">
              <button onClick={runMethodCall} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                1. Implicit Method (user.greet())
              </button>
              <button onClick={runStandaloneCall} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                2. Standalone Function (greet())
              </button>
              <button onClick={runExplicitCall} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                3. Explicit Call (greet.call(customUser2))
              </button>
              <button onClick={runArrowCall} className="w-full text-left px-3 py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-lg text-slate-300 hover:border-slate-700 cursor-pointer transition">
                4. Arrow Function (arrowGreet())
              </button>
            </div>
          </div>
          {callerType && (
            <button onClick={handleReset} className="mt-4 px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition">
              Reset Sandbox
            </button>
          )}
        </div>

        {/* Card View */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Dynamic "this" Identity Card</h4>
            <div className="flex justify-center items-center min-h-[140px]">
              <AnimatePresence mode="wait">
                <motion.div key={callerType} initial={{ rotateY: 90, opacity: 0 }} animate={{ rotateY: 0, opacity: 1 }} exit={{ rotateY: -90, opacity: 0 }} transition={{ duration: 0.4 }} className={`w-full max-w-[240px] border rounded-2xl p-4 text-center space-y-2 shadow-xl ${callerType ? 'bg-gradient-to-b from-slate-900 to-slate-950 border-primary/40 shadow-primary/5' : 'bg-slate-950 border-slate-900'}`}>
                  <span className="text-[8px] font-bold text-text-muted uppercase tracking-widest block">this Context Token</span>
                  <div className="w-12 h-12 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-lg mx-auto">
                    🪪
                  </div>
                  <div className="text-xs font-mono font-bold text-primary truncate px-2">{thisOutput}</div>
                  <div className="text-[7px] text-slate-500 uppercase font-bold">Caller: {callerType || 'None'}</div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 44. .NET CLR Internals Demo (Episode 45)
function ClrDemo() {
  const [selectedExample, setSelectedExample] = useState('hello'); // 'hello', 'exception', 'gc'
  const [pipelineStep, setPipelineStep] = useState(0); // 0: Idle, 1: Compiling (Roslyn), 2: IL Generated, 3: CLR verification/allocation, 4: JIT Translating, 5: CPU Running/Done
  const [managerSpeech, setManagerSpeech] = useState('Waiting for your command, developer. Click "Compile & Run"!');
  const [logs, setLogs] = useState([]);
  const [isAutoRunning, setIsAutoRunning] = useState(false);
  const [gcObjects, setGcObjects] = useState([]);
  const [gcSweeps, setGcSweeps] = useState(0);

  const codeSnippets = {
    hello: `using System;\n\nConsole.WriteLine("Hello Code Kathalu");`,
    exception: `using System;\n\n// Trigger exception handler\nthrow new Exception("Database failed!");`,
    gc: `using System;\n\n// Allocate objects in loop\nfor(int i=0; i<5; i++) {\n  var obj = new User();\n}`
  };

  const handleExampleChange = (type) => {
    setSelectedExample(type);
    handleReset();
  };

  const handleReset = () => {
    setPipelineStep(0);
    setIsAutoRunning(false);
    setLogs([]);
    setGcObjects([]);
    setGcSweeps(0);
    setManagerSpeech('Workspace reset. Ready to compile.');
  };

  const runPipelineStep = (currentStep) => {
    switch (currentStep) {
      case 0: // Roslyn compile
        setPipelineStep(1);
        setManagerSpeech('Roslyn compiler building C# source code...');
        setLogs(['[Roslyn] Compiling Program.cs...', '[Roslyn] Source code parsed successfully.']);
        break;
      case 1: // IL generation
        setPipelineStep(2);
        setManagerSpeech('C# compiled successfully into MSIL (Microsoft Intermediate Language) stored in Program.dll!');
        setLogs(prev => [...prev, '[Roslyn] Assemblies generated: Program.dll (IL Code)', '[IL] IL instructions ready in assembly metadata.']);
        break;
      case 2: // CLR verification & Memory allocation
        setPipelineStep(3);
        setManagerSpeech('CLR Smart Manager starts. Performing metadata verification, security checks, and allocating memory.');
        setLogs(prev => [...prev, '[CLR] Starting Common Language Runtime...', '[CLR] Performing security code verification (Type Safety)...', '[CLR] Allocating memory spaces in the Managed Heap.']);
        break;
      case 3: // JIT Translation
        setPipelineStep(4);
        setManagerSpeech('CLR invokes JIT (Just-In-Time) compiler to translate IL byte-code to CPU-specific native machine instructions.');
        setLogs(prev => [...prev, '[CLR] Invoking JIT Compiler...', '[JIT] Translating IL instructions to Native Machine Code...']);
        break;
      case 4: // Execution on CPU & final output
        setPipelineStep(5);
        if (selectedExample === 'hello') {
          setManagerSpeech('CPU executes the machine code! Program output printed safely.');
          setLogs(prev => [...prev, '[CPU] Executing machine instructions...', '>>> Hello Code Kathalu', '[CLR] Process finished with exit code 0.']);
        } else if (selectedExample === 'exception') {
          setManagerSpeech('Exception thrown! CLR intercepts execution, halts the flow, and processes the exception handler.');
          setLogs(prev => [...prev, '[CPU] Executing machine instructions...', '🚨 CRITICAL SYSTEM ERROR: System.Exception: Database failed!', '   at Program.Main() in Program.cs:line 4', '[CLR] Exception handled safely. Stack unwound.']);
        } else if (selectedExample === 'gc') {
          setManagerSpeech('Managed heap is filling up with User objects! CLR automatically triggers Garbage Collector to sweep unused pointers.');
          setGcObjects(['User #1', 'User #2', 'User #3', 'User #4', 'User #5']);
          setLogs(prev => [...prev, '[CPU] Allocating User objects in loop...', '[CLR] Memory warning! Managed Heap usage threshold reached.', '[GC] Starting garbage collection sweep...']);
          
          setTimeout(() => {
            setGcObjects([]);
            setGcSweeps(prev => prev + 1);
            setLogs(prev => [...prev, '[GC] Reclaimed 5 unreachable User objects.', '[CLR] Memory stabilized. Execution completed successfully.']);
          }, 1200);
        }
        setIsAutoRunning(false);
        break;
      default:
        break;
    }
  };

  const handleNextStep = () => {
    runPipelineStep(pipelineStep);
  };

  const handleRunFull = () => {
    handleReset();
    setIsAutoRunning(true);
    let current = 0;
    
    // Recursive state update helper
    const nextInterval = () => {
      if (current >= 5) return;
      runPipelineStep(current);
      current++;
      setTimeout(nextInterval, 1500);
    };
    nextInterval();
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      {/* Examples switcher */}
      <div className="flex gap-2 bg-[#0B0F19] p-1.5 rounded-lg border border-border inline-flex">
        <button onClick={() => handleExampleChange('hello')} className={`px-3 py-1.5 rounded text-[10px] font-bold cursor-pointer transition ${selectedExample === 'hello' ? 'bg-primary text-slate-950' : 'text-slate-400 hover:text-slate-300'}`}>
          Standard Output
        </button>
        <button onClick={() => handleExampleChange('exception')} className={`px-3 py-1.5 rounded text-[10px] font-bold cursor-pointer transition ${selectedExample === 'exception' ? 'bg-primary text-slate-950' : 'text-slate-400 hover:text-slate-300'}`}>
          Exception Handling Demo
        </button>
        <button onClick={() => handleExampleChange('gc')} className={`px-3 py-1.5 rounded text-[10px] font-bold cursor-pointer transition ${selectedExample === 'gc' ? 'bg-primary text-slate-950' : 'text-slate-400 hover:text-slate-300'}`}>
          GC Memory allocation Demo
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Source Code Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">C# Editor (Program.cs)</h4>
              <span className="text-[9px] text-slate-500 font-mono">Managed Code</span>
            </div>
            <div className="font-mono text-xs text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed select-none min-h-[140px]">
              {codeSnippets[selectedExample].split('\n').map((line, idx) => (
                <div key={idx} className="flex">
                  <span className="w-6 text-slate-700 text-right pr-2 select-none">{idx + 1}</span>
                  <span className={line.startsWith('//') ? 'text-slate-600 italic' : line.startsWith('throw') || line.startsWith('for') ? 'text-red-400 font-bold' : 'text-slate-300'}>
                    {line}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-2 mt-4">
            <button onClick={handleRunFull} disabled={isAutoRunning || pipelineStep > 0} className="px-4 py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition disabled:opacity-40 flex items-center gap-1.5 hover:bg-sky-400">
              <Play className="h-3 w-3" />
              Compile & Run
            </button>
            <button onClick={handleNextStep} disabled={isAutoRunning || pipelineStep >= 5} className="px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition">
              {pipelineStep === 0 ? 'Step Build' : pipelineStep >= 5 ? 'Done' : 'Next Step'}
            </button>
            {pipelineStep > 0 && (
              <button onClick={handleReset} disabled={isAutoRunning} className="px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition disabled:opacity-40">
                Reset
              </button>
            )}
          </div>
        </div>

        {/* CLR Processing Pipeline */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">CLR Internals Pipeline</h4>
              <span className="text-[8px] bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded font-mono font-bold">CLR Active</span>
            </div>

            {/* Smart Manager Bubble */}
            <div className="bg-slate-950 border border-slate-900 p-2.5 rounded-lg flex items-start gap-2.5">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary border border-primary/30 flex items-center justify-center text-sm shrink-0">
                👨💼
              </div>
              <div className="space-y-1">
                <span className="text-[9px] text-primary font-bold uppercase tracking-wider block">Office Manager (CLR)</span>
                <p className="text-[10px] text-slate-300 leading-snug">{managerSpeech}</p>
              </div>
            </div>

            {/* Pipeline Steps Layout */}
            <div className="grid grid-cols-5 gap-2 relative">
              {[
                { title: 'C# Code', stepNum: 0, label: 'Source' },
                { title: 'Roslyn', stepNum: 1, label: 'Build' },
                { title: 'MSIL DLL', stepNum: 2, label: 'IL Assembly' },
                { title: 'CLR JIT', stepNum: 4, label: 'Translate' },
                { title: 'CPU Run', stepNum: 5, label: 'Execute' }
              ].map((s, index) => {
                const isActive = pipelineStep === s.stepNum || (s.stepNum === 2 && pipelineStep === 3);
                const isCompleted = pipelineStep > s.stepNum;
                return (
                  <div key={index} className="flex flex-col items-center text-center relative z-10">
                    <div className={`w-8 h-8 rounded-full border flex items-center justify-center font-bold text-[10px] transition ${isActive ? 'bg-primary text-slate-950 border-primary animate-pulse scale-[1.08]' : isCompleted ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400' : 'bg-slate-950 border-slate-900 text-slate-500'}`}>
                      {index + 1}
                    </div>
                    <span className="text-[8px] text-slate-400 mt-1 font-bold">{s.title}</span>
                    <span className="text-[6px] text-slate-500 uppercase tracking-widest mt-0.5">{s.label}</span>
                  </div>
                );
              })}
              {/* Connecting line */}
              <div className="absolute top-4 left-4 right-4 h-0.5 bg-slate-900 -z-1"></div>
            </div>

            {/* GC Visualizer */}
            {selectedExample === 'gc' && gcObjects.length > 0 && (
              <div className="bg-slate-950 p-2.5 rounded-lg border border-red-500/20 font-mono text-[9px] space-y-1">
                <span className="text-red-400 font-bold block">Managed Heap Allocations:</span>
                <div className="flex flex-wrap gap-1">
                  {gcObjects.map((obj, index) => (
                    <span key={index} className="bg-red-950/20 border border-red-500/30 text-red-400 px-1 rounded animate-bounce">
                      {obj}
                    </span>
                  ))}
                </div>
                <span className="text-slate-500 block">GC Active Sweeps: {gcSweeps}</span>
              </div>
            )}

            {/* Simulated Console Output */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[10px] space-y-1">
              <span className="text-[8px] text-slate-500 font-bold uppercase tracking-wider block">Output Console</span>
              <div className="space-y-0.5 max-h-[80px] overflow-y-auto min-h-[50px] leading-relaxed">
                {logs.map((logStr, idx) => (
                  <div key={idx} className={logStr.startsWith('>>>') ? 'text-primary font-bold' : logStr.startsWith('🚨') ? 'text-red-400' : logStr.includes('[GC]') ? 'text-amber-400' : 'text-slate-400'}>
                    {logStr}
                  </div>
                ))}
                {logs.length === 0 && <span className="text-slate-700 italic">Console is empty</span>}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// 45. .NET IL Demo (Episode 46)
function IlDemo() {
  const [selectedLang, setSelectedLang] = useState('C#'); // 'C#', 'VB.NET', 'F#'
  const [isCompiled, setIsCompiled] = useState(false);
  const [log, setLog] = useState('Select a language and click "Compile to IL" to witness the Universal Translator.');

  const sourceCodes = {
    'C#': 'using System;\n\nint a = 10;\nint b = 20;\nConsole.WriteLine(a + b);',
    'VB.NET': 'Imports System\n\nModule Program\n    Sub Main()\n        Dim a As Integer = 10\n        Dim b As Integer = 20\n        Console.WriteLine(a + b)\n    End Sub\nEnd Module',
    'F#': 'open System\n\nlet a = 10\nlet b = 20\nprintfn "%d" (a + b)'
  };

  const ilCode = `.assembly Program {}\n.class public auto ansi beforefieldinit Program\n       extends [System.Runtime]System.Object\n{\n  .method public hidebysig static void  Main() cil managed\n  {\n    .entrypoint\n    .maxstack  2\n    .locals init (int32 V_0, int32 V_1)\n    ldc.i4.s   10   // Load 10 onto stack\n    stloc.0         // Store in a (V_0)\n    ldc.i4.s   20   // Load 20 onto stack\n    stloc.1         // Store in b (V_1)\n    ldloc.0         // Load a\n    ldloc.1         // Load b\n    add             // Add values\n    call       void [System.Console]System.Console::WriteLine(int32)\n    ret\n  }\n}`;

  const handleCompile = () => {
    setIsCompiled(true);
    setLog(`Universal Compiler processed ${selectedLang} code and generated the standard MSIL instruction metadata.`);
  };

  const handleReset = () => {
    setIsCompiled(false);
    setLog('Ready to compile. Change source language or compile.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Editor panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Source Code (Roslyn Input)</h4>
              <div className="flex gap-1.5 bg-slate-950 p-1 rounded border border-slate-900">
                {['C#', 'VB.NET', 'F#'].map(lang => (
                  <button key={lang} onClick={() => { setSelectedLang(lang); setIsCompiled(false); }} className={`px-2 py-0.5 rounded text-[9px] font-bold cursor-pointer transition ${selectedLang === lang ? 'bg-primary text-slate-950' : 'text-slate-500 hover:text-slate-400'}`}>
                    {lang}
                  </button>
                ))}
              </div>
            </div>
            <div className="font-mono text-xs text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 leading-relaxed min-h-[180px]">
              {sourceCodes[selectedLang].split('\n').map((line, idx) => (
                <div key={idx} className="flex">
                  <span className="w-5 text-slate-700 text-right pr-2 select-none">{idx + 1}</span>
                  <span className="text-slate-300">{line}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={handleCompile} disabled={isCompiled} className="px-4 py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition disabled:opacity-40">
              Compile to IL
            </button>
            {isCompiled && (
              <button onClick={handleReset} className="px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition">
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Translation Output */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider mb-3">MSIL Assembly Output (Program.dll)</h4>
            <div className="font-mono text-[9px] leading-relaxed text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 min-h-[180px] overflow-y-auto max-h-[220px]">
              {isCompiled ? (
                ilCode.split('\n').map((line, idx) => (
                  <div key={idx} className={line.includes('//') ? 'text-slate-500 italic' : line.includes('ldc') || line.includes('add') || line.includes('call') ? 'text-primary font-bold' : 'text-slate-300'}>
                    {line}
                  </div>
                ))
              ) : (
                <div className="text-slate-700 italic text-center py-12">Click "Compile to IL" to view unified bytecode.</div>
              )}
            </div>
          </div>
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 46. .NET JIT Compiler Demo (Episode 47)
function JitDemo() {
  const [methods, setMethods] = useState({
    'MethodA()': { status: 'IL', compileTime: null },
    'MethodB()': { status: 'IL', compileTime: null },
    'MethodC()': { status: 'IL', compileTime: null }
  });
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Click any method to invoke it and witness JIT Compilation.');

  const invokeMethod = (name) => {
    const method = methods[name];
    if (method.status === 'IL') {
      setLogs(prev => [...prev, `[Call] Calling ${name} for the first time...`, `[JIT] Translating ${name} IL to CPU native instructions...`, `[JIT] Finished. Cached native address in memory. (Latency: 28ms)`]);
      setMethods(prev => ({
        ...prev,
        [name]: { status: 'Native', compileTime: '28ms' }
      }));
      setLog(`Method ${name} JIT compiled. Future calls will execute instantly from cache.`);
    } else {
      setLogs(prev => [...prev, `[Call] Calling ${name} again...`, `[CPU] Reused cached Native code instructions. (Latency: 0ms)`]);
      setLog(`Instantly reused cached native code for ${name}. Compilation bypassed!`);
    }
  };

  const handleReset = () => {
    setMethods({
      'MethodA()': { status: 'IL', compileTime: null },
      'MethodB()': { status: 'IL', compileTime: null },
      'MethodC()': { status: 'IL', compileTime: null }
    });
    setLogs([]);
    setLog('Simulator reset. Click a method to invoke.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Method controllers */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Method Caller Panel</h4>
            <div className="space-y-3">
              {Object.keys(methods).map(name => {
                const state = methods[name];
                return (
                  <div key={name} className="flex items-center justify-between bg-slate-950 p-3 rounded-lg border border-slate-900">
                    <div>
                      <span className="font-mono text-xs text-slate-300 font-bold block">{name}</span>
                      <span className="text-[9px] text-slate-500">Status: {state.status === 'IL' ? 'IL Code (Not Compiled)' : 'Native Machine Instructions'}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      {state.status === 'Native' && (
                        <span className="text-[9px] bg-emerald-500/10 text-emerald-500 px-1.5 py-0.5 rounded font-bold font-mono">
                          Cached ({state.compileTime})
                        </span>
                      )}
                      <button onClick={() => invokeMethod(name)} className="px-2.5 py-1.5 bg-primary text-slate-950 font-bold text-[10px] rounded hover:bg-sky-400 cursor-pointer transition">
                        Invoke Method
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          {logs.length > 0 && (
            <button onClick={handleReset} className="mt-4 px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition">
              Reset Simulator
            </button>
          )}
        </div>

        {/* Runtime log */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[300px]">
          <div>
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider mb-3">Live Translation & Execution Console</h4>
            <div className="font-mono text-[10px] text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 min-h-[160px] max-h-[180px] overflow-y-auto space-y-1.5">
              {logs.map((logStr, idx) => (
                <div key={idx} className={logStr.startsWith('[JIT]') ? 'text-amber-400' : logStr.includes('0ms') ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                  {logStr}
                </div>
              ))}
              {logs.length === 0 && <span className="text-slate-700 italic">No method invocations yet.</span>}
            </div>
          </div>
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 47. .NET CTS & CLS Demo (Episode 48)
function CtsClsDemo() {
  const [selectedType, setSelectedType] = useState('int'); // 'int', 'String', 'Boolean'
  const [complianceType, setComplianceType] = useState('compliant'); // 'compliant', 'non-compliant'
  const [complianceResult, setComplianceResult] = useState(null);
  const [log, setLog] = useState('Toggle configurations to verify CTS mapping and CLS compliance.');

  const typeMapping = {
    int: { cs: 'int x = 10;', vb: 'Dim x As Integer = 10', cts: 'System.Int32' },
    String: { cs: 'string s = "Hi";', vb: 'Dim s As String = "Hi"', cts: 'System.String' },
    Boolean: { cs: 'bool flag = true;', vb: 'Dim flag As Boolean = True', cts: 'System.Boolean' }
  };

  const handleVerifyCompliance = () => {
    if (complianceType === 'compliant') {
      setComplianceResult({
        status: 'Pass',
        message: 'CLS Compliance Check Successful! This API returns "System.Int32" which is supported in C#, VB.NET, and F#.'
      });
      setLog('API conforms to standard Common Language Specification guidelines.');
    } else {
      setComplianceResult({
        status: 'Fail',
        message: 'CLS Compliance Check Failed! The method returns "System.UInt32" (uint). VB.NET does not support unsigned integers natively.'
      });
      setLog('Warning: Non-compliant signatures break cross-language interoperability.');
    }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* CTS section */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[320px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">CTS Type Dictionary</h4>
            <div className="flex gap-2 mb-4">
              {['int', 'String', 'Boolean'].map(type => (
                <button key={type} onClick={() => setSelectedType(type)} className={`px-3 py-1.5 rounded text-[10px] font-bold cursor-pointer transition ${selectedType === type ? 'bg-primary text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-400'}`}>
                  {type} Type
                </button>
              ))}
            </div>
            <div className="space-y-2 font-mono text-[10px] text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900">
              <div className="flex justify-between"><span className="text-slate-500">C# Declaration:</span> <span className="text-sky-400">{typeMapping[selectedType].cs}</span></div>
              <div className="flex justify-between"><span className="text-slate-500">VB.NET Declaration:</span> <span className="text-purple-400">{typeMapping[selectedType].vb}</span></div>
              <div className="border-t border-slate-900 pt-2 flex justify-between font-bold"><span className="text-slate-400">CTS Base Class:</span> <span className="text-amber-400">{typeMapping[selectedType].cts}</span></div>
            </div>
          </div>
          <div className="text-[9px] text-slate-500 italic mt-2">
            No matter the syntax, both languages compile down to the same Common Type System base object definition!
          </div>
        </div>

        {/* CLS compliance check */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[320px]">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">CLS Interoperability Test</h4>
            <div className="flex gap-2">
              <button onClick={() => { setComplianceType('compliant'); setComplianceResult(null); }} className={`px-2.5 py-1.5 rounded text-[10px] font-bold cursor-pointer transition ${complianceType === 'compliant' ? 'bg-slate-900 border border-emerald-500/40 text-emerald-400' : 'bg-slate-950 border border-slate-900 text-slate-500'}`}>
                CLS Compliant (int)
              </button>
              <button onClick={() => { setComplianceType('non-compliant'); setComplianceResult(null); }} className={`px-2.5 py-1.5 rounded text-[10px] font-bold cursor-pointer transition ${complianceType === 'non-compliant' ? 'bg-slate-900 border border-red-500/40 text-red-400' : 'bg-slate-950 border border-slate-900 text-slate-500'}`}>
                Non-Compliant (uint)
              </button>
            </div>
            <button onClick={handleVerifyCompliance} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer">
              Run Interoperability Verification
            </button>

            {complianceResult && (
              <div className={`p-3 rounded-lg border text-[10px] leading-relaxed ${complianceResult.status === 'Pass' ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400' : 'bg-red-500/10 border-red-500/20 text-red-400'}`}>
                <div className="font-bold mb-1">Result: {complianceResult.status}</div>
                <div>{complianceResult.message}</div>
              </div>
            )}
          </div>
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 48. .NET Assemblies & Metadata Demo (Episode 49)
function AssemblyMetadataDemo() {
  const [activeTab, setActiveTab] = useState('manifest'); // 'manifest', 'metadata', 'il'
  const [reflectionLogs, setReflectionLogs] = useState([]);
  const [log, setLog] = useState('Inspect UserService.dll files. Click "Trigger Reflection Scan" to see metadata runtime parsing.');

  const handleReflectionScan = () => {
    setReflectionLogs([
      'Loading UserService.dll assembly...',
      'Accessing metadata tables...',
      'Found Class: UserService',
      '   - Method: Save (Access: public, ReturnType: System.Void)',
      'Scanning completed. 1 class, 1 method registered dynamically in system containers.'
    ]);
    setLog('Reflection reads assembly metadata at runtime to register classes automatically.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* DLL Package Inspector */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">DLL Package File Explorer</h4>
              <span className="text-[9px] bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800 text-slate-500 font-mono">UserService.dll</span>
            </div>
            <div className="flex border-b border-slate-900 mb-3 text-[10px] font-bold">
              {['manifest', 'metadata', 'il'].map(tab => (
                <button key={tab} onClick={() => setActiveTab(tab)} className={`px-3 py-2 cursor-pointer border-b-2 transition ${activeTab === tab ? 'border-primary text-primary' : 'border-transparent text-slate-500 hover:text-slate-400'}`}>
                  {tab.toUpperCase()}
                </button>
              ))}
            </div>
            <div className="font-mono text-[9px] leading-relaxed text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 min-h-[150px]">
              {activeTab === 'manifest' && (
                <div className="space-y-1">
                  <div className="text-amber-400 font-bold">// Assembly Manifest Header</div>
                  <div>.assembly extern System.Runtime {}</div>
                  <div>.assembly UserService</div>
                  <div>{`{`}</div>
                  <div className="pl-4">.custom instance void [System.Runtime]System.Reflection.AssemblyVersionAttribute::.ctor(string) = ( "1.0.0.0" )</div>
                  <div className="pl-4">.hash algorithm 0x00008004</div>
                  <div>{`}`}</div>
                </div>
              )}
              {activeTab === 'metadata' && (
                <div className="space-y-1">
                  <div className="text-purple-400 font-bold">// Type Definition Metadata Table</div>
                  <div>TypeDef #1: Token: 0x02000002</div>
                  <div>  Name: UserService (extends System.Object)</div>
                  <div>  Flags: public, auto, ansi, beforefieldinit</div>
                  <div>  Method #1: Token: 0x06000001</div>
                  <div>    Name: Save (void, no parameters)</div>
                  <div>    Flags: public, hidebysig</div>
                </div>
              )}
              {activeTab === 'il' && (
                <div className="space-y-1">
                  <div className="text-sky-400 font-bold">// Intermediate Language Code</div>
                  <div>.method public hidebysig instance void Save() cil managed</div>
                  <div>{`{`}</div>
                  <div className="pl-4">.maxstack 8</div>
                  <div className="pl-4">IL_0000: nop</div>
                  <div className="pl-4">IL_0001: ret</div>
                  <div>{`}`}</div>
                </div>
              )}
            </div>
          </div>
          <button onClick={handleReflectionScan} className="w-full mt-4 py-2 bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 font-bold text-xs rounded-lg transition cursor-pointer">
            Trigger Reflection Scan
          </button>
        </div>

        {/* Reflection output */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider mb-3">Reflection Discovery logs</h4>
            <div className="font-mono text-[9px] leading-relaxed text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 min-h-[180px]">
              {reflectionLogs.length > 0 ? (
                reflectionLogs.map((logStr, idx) => (
                  <div key={idx} className={logStr.includes('Found Class') ? 'text-primary font-bold' : logStr.startsWith('Scan') ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                    {logStr}
                  </div>
                ))
              ) : (
                <div className="text-slate-700 italic text-center py-12">Click "Trigger Reflection Scan" to see metadata discovery.</div>
              )}
            </div>
          </div>
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 49. .NET Stack vs Heap Demo (Episode 50)
function StackHeapDemo() {
  const [step, setStep] = useState(0); // 0: Start, 1: age declared, 2: user1 declared, 3: user2 = user1 reference copy, 4: method exits, 5: GC clean
  const [stack, setStack] = useState([]);
  const [heap, setHeap] = useState([]);
  const [log, setLog] = useState('Click "Next Variable" to execute C# declarations and witness memory allocation.');

  const handleNextStep = () => {
    switch (step) {
      case 0:
        setStep(1);
        setStack([{ name: 'age (int)', type: 'Value Type', val: '25' }]);
        setLog('Value Type: int age = 25 is allocated directly inside the stack frame (Employee Desk).');
        break;
      case 1:
        setStep(2);
        setStack(prev => [...prev, { name: 'user1 (User)', type: 'Reference Type', val: 'Ref: #x204' }]);
        setHeap([{ id: '#x204', content: '{ Name: "Venkat" }', refCount: 1 }]);
        setLog('Reference Type: user1 object data is allocated on the Heap (Warehouse). Only the address pointer (#x204) is stored on the Stack.');
        break;
      case 2:
        setStep(3);
        setStack(prev => [...prev, { name: 'user2 (User)', type: 'Reference Type', val: 'Ref: #x204' }]);
        setHeap(prev => prev.map(obj => obj.id === '#x204' ? { ...obj, refCount: 2 } : obj));
        setLog('Reference Copy: user2 = user1 copies the reference address (#x204) on the Stack. Both point to the SAME object on the Heap!');
        break;
      case 3:
        setStep(4);
        setStack([]);
        setHeap(prev => prev.map(obj => obj.id === '#x204' ? { ...obj, refCount: 0 } : obj));
        setLog('Method Exits: The Stack frame is popped instantly! Local variables are destroyed, leaving the Heap object with 0 reference links.');
        break;
      case 4:
        setStep(5);
        setHeap([]);
        setLog('Garbage Collection Sweep: The unreferenced Heap object is detected and cleaned from the Heap memory.');
        break;
      default:
        break;
    }
  };

  const handleReset = () => {
    setStep(0);
    setStack([]);
    setHeap([]);
    setLog('Memory space reset. Click Next Variable.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Memory Allocator Control</h4>
            <div className="font-mono text-xs text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 mb-4 leading-relaxed">
              <div className={`${step === 1 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>int age = 25;</div>
              <div className={`${step === 2 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>User user1 = new User() {`{ Name = "Venkat" };`}</div>
              <div className={`${step === 3 ? 'text-primary font-bold bg-primary/10 px-2 py-0.5 rounded border-l-2 border-primary' : 'px-2'}`}>User user2 = user1;</div>
              <div className={`${step === 4 ? 'text-red-400 font-bold bg-red-950/10 px-2 py-0.5 rounded border-l-2 border-red-500' : 'px-2'}`}>{`// Method Execution Finished (Scope Popped)`}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={handleNextStep} disabled={step >= 5} className="px-4 py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg cursor-pointer transition disabled:opacity-40">
                {step === 0 ? 'Start Allocation' : step >= 5 ? 'Finished' : 'Next Variable'}
              </button>
              {step > 0 && (
                <button onClick={handleReset} className="px-3 py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg cursor-pointer hover:border-slate-700 transition">
                  Reset Memory
                </button>
              )}
            </div>
          </div>
          <div className="text-[10px] text-slate-500 leading-snug bg-slate-950 p-3 rounded-lg border border-slate-900 mt-4">
            Value types directly sit inside Stack memory frames. Reference types reside in Heap space while their access token is tracked on the Stack frame.
          </div>
        </div>

        {/* stack heap visualize */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Local Stack & Global Heap Layout</h4>
            <div className="grid grid-cols-2 gap-4">
              {/* Stack */}
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg min-h-[150px] flex flex-col justify-between">
                <span className="text-[9px] text-slate-400 font-bold uppercase mb-2 text-center block">Stack Memory Desk</span>
                <div className="space-y-1.5 flex-1">
                  {stack.map((item, idx) => (
                    <div key={idx} className="bg-slate-900 border border-slate-800 p-1.5 rounded text-[8px] font-mono text-slate-300 flex justify-between">
                      <span className="text-sky-400">{item.name}</span>
                      <span className="text-amber-400 font-bold">{item.val}</span>
                    </div>
                  ))}
                  {stack.length === 0 && <div className="text-[9px] text-slate-700 text-center italic py-6">Stack frame is empty</div>}
                </div>
              </div>

              {/* Heap */}
              <div className="bg-slate-950 border border-slate-900 p-3 rounded-lg min-h-[150px] flex flex-col justify-between">
                <span className="text-[9px] text-slate-400 font-bold uppercase mb-2 text-center block">Heap Memory Warehouse</span>
                <div className="space-y-1.5 flex-1 flex flex-col justify-center">
                  {heap.map((obj, idx) => (
                    <div key={idx} className={`bg-slate-900 border p-2 rounded text-[8px] font-mono text-slate-300 space-y-1 relative ${obj.refCount > 0 ? 'border-slate-850' : 'border-red-500/30 bg-red-950/10'}`}>
                      <span className="absolute top-1 right-1 bg-amber-500/10 text-amber-500 px-1 rounded text-[6px] font-bold">{obj.id}</span>
                      <div className="text-purple-400 font-bold">User Object</div>
                      <div className="text-[7px] text-slate-400">{obj.content}</div>
                      <div className="text-[7px] text-amber-400 font-bold">References: {obj.refCount}</div>
                    </div>
                  ))}
                  {heap.length === 0 && <div className="text-[9px] text-slate-700 text-center italic py-6">Heap is empty</div>}
                </div>
              </div>
            </div>
          </div>

          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 50. .NET Garbage Collection Generations Demo (Episode 51)
function GcGenerationsDemo() {
  const [gen0, setGen0] = useState([]);
  const [gen1, setGen1] = useState([]);
  const [gen2, setGen2] = useState([]);
  const [log, setLog] = useState('Create objects in Gen 0, mark them active/dead, and run GC Sweeps.');

  const allocateObjects = () => {
    if (gen0.length >= 4) {
      setLog('Generation 0 space threshold full! Please trigger Garbage Collection to reclaim memory.');
      return;
    }
    const newId = `#obj_${Math.floor(Math.random() * 900) + 100}`;
    setGen0(prev => [...prev, { id: newId, active: true }]);
    setLog(`Allocated object ${newId} in Generation 0 (Fresh zone).`);
  };

  const toggleObjectStatus = (id) => {
    setGen0(prev => prev.map(o => o.id === id ? { ...o, active: !o.active } : o));
    setGen1(prev => prev.map(o => o.id === id ? { ...o, active: !o.active } : o));
    setGen2(prev => prev.map(o => o.id === id ? { ...o, active: !o.active } : o));
    setLog(`Toggled status of ${id}. Unchecked objects are considered "Dead" and eligible for sweeping.`);
  };

  const triggerGcSweep = () => {
    // Gen 0 sweep -> survivors promote to Gen 1
    const gen0Survivors = gen0.filter(o => o.active);
    const gen0DeadCount = gen0.length - gen0Survivors.length;

    // Gen 1 sweep -> survivors promote to Gen 2
    const gen1Survivors = gen1.filter(o => o.active);
    const gen1DeadCount = gen1.length - gen1Survivors.length;

    // Gen 2 sweep -> dead removed, survivors stay in Gen 2
    const gen2Survivors = gen2.filter(o => o.active);
    const gen2DeadCount = gen2.length - gen2Survivors.length;

    setGen2(prev => [...prev, ...gen1Survivors]);
    setGen1(gen0Survivors);
    setGen0([]);

    setLog(`GC Sweep completed! Reclaimed: ${gen0DeadCount + gen1DeadCount + gen2DeadCount} dead objects. Promoted survivors to older Generations.`);
  };

  const handleReset = () => {
    setGen0([]);
    setGen1([]);
    setGen2([]);
    setLog('Simulator reset.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">GC Operations</h4>
            <div className="space-y-2">
              <button onClick={allocateObjects} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer transition">
                Allocate Object (Gen 0)
              </button>
              <button onClick={triggerGcSweep} className="w-full py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-emerald-400 cursor-pointer transition">
                Trigger GC Sweep
              </button>
              <button onClick={handleReset} className="w-full py-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-300 font-bold text-xs rounded-lg cursor-pointer transition">
                Reset Layout
              </button>
            </div>
            <div className="text-[9px] text-slate-500 leading-normal bg-slate-950 p-3 rounded-lg border border-slate-900">
              💡 **Tip:** Click on any object box in the zones on the right to toggle its status from **Active (Green)** to **Dead (Red)**. Then click "Trigger GC Sweep" to see memory promotion.
            </div>
          </div>
        </div>

        {/* Zones */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] md:col-span-2">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Garbage Collection Generations</h4>
            
            <div className="space-y-2.5">
              {/* Gen 0 */}
              <div className="bg-slate-950/80 border border-emerald-500/10 p-2.5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold text-emerald-400 uppercase">🟢 Generation 0 (Fresh Allocations)</span>
                  <span className="text-[8px] text-slate-500">Fastest Collection</span>
                </div>
                <div className="flex gap-1.5 min-h-[40px] items-center">
                  {gen0.map(o => (
                    <button key={o.id} onClick={() => toggleObjectStatus(o.id)} className={`px-2 py-1.5 rounded text-[8px] font-mono border cursor-pointer font-bold transition ${o.active ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-400' : 'bg-red-950/30 border-red-500/40 text-red-400'}`}>
                      {o.id}
                    </button>
                  ))}
                  {gen0.length === 0 && <span className="text-[8px] text-slate-700 italic">No temporary objects</span>}
                </div>
              </div>

              {/* Gen 1 */}
              <div className="bg-slate-950/80 border border-amber-500/10 p-2.5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold text-amber-400 uppercase">🟡 Generation 1 (Buffer Zone)</span>
                  <span className="text-[8px] text-slate-500">Medium Collection</span>
                </div>
                <div className="flex gap-1.5 min-h-[40px] items-center">
                  {gen1.map(o => (
                    <button key={o.id} onClick={() => toggleObjectStatus(o.id)} className={`px-2 py-1.5 rounded text-[8px] font-mono border cursor-pointer font-bold transition ${o.active ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-400' : 'bg-red-950/30 border-red-500/40 text-red-400'}`}>
                      {o.id}
                    </button>
                  ))}
                  {gen1.length === 0 && <span className="text-[8px] text-slate-700 italic">Empty (No Gen 0 survivors)</span>}
                </div>
              </div>

              {/* Gen 2 */}
              <div className="bg-slate-950/80 border border-red-500/10 p-2.5 rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-[9px] font-bold text-red-400 uppercase">🔴 Generation 2 (Long-Living Area)</span>
                  <span className="text-[8px] text-slate-500">Infrequent Sweeps</span>
                </div>
                <div className="flex gap-1.5 min-h-[40px] items-center">
                  {gen2.map(o => (
                    <button key={o.id} onClick={() => toggleObjectStatus(o.id)} className={`px-2 py-1.5 rounded text-[8px] font-mono border cursor-pointer font-bold transition ${o.active ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-400' : 'bg-red-950/30 border-red-500/40 text-red-400'}`}>
                      {o.id}
                    </button>
                  ))}
                  {gen2.length === 0 && <span className="text-[8px] text-slate-700 italic">Empty (No long-living objects)</span>}
                </div>
              </div>
            </div>
          </div>
          
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 51. C# Delegates Demo (Episode 52)
function DelegatesDemo() {
  const [targetMethod, setTargetMethod] = useState(null); // 'Success', 'Failed'
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Pair the Remote Control (Delegate) to a method to invoke it.');

  const handlePair = (method) => {
    setTargetMethod(method);
    setLogs(prev => [...prev, `[Remote Pair] Assigned target reference to ${method}() method.`]);
    setLog(`Delegate paired to ${method}() pointer address.`);
  };

  const handleInvoke = () => {
    if (!targetMethod) {
      setLog('🚨 Error: No method reference bound to delegate remote!');
      return;
    }
    setLogs(prev => [...prev, `[Invoke] Remote button pressed. Resolving address and executing...`, `>>> Output: Payment ${targetMethod === 'Success' ? 'Successful! ✅' : 'Failed! ❌'}`]);
    setLog(`Invoked ${targetMethod}() dynamically via pointer reference.`);
  };

  const handleReset = () => {
    setTargetMethod(null);
    setLogs([]);
    setLog('Simulator reset.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Remote Control Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[320px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">TV Remote Control (Delegate)</h4>
            <div className="space-y-3">
              <div className="flex gap-2">
                <button onClick={() => handlePair('Success')} className={`flex-1 py-2 rounded text-[10px] font-bold cursor-pointer transition ${targetMethod === 'Success' ? 'bg-emerald-500 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-400'}`}>
                  Pair to Success()
                </button>
                <button onClick={() => handlePair('Failed')} className={`flex-1 py-2 rounded text-[10px] font-bold cursor-pointer transition ${targetMethod === 'Failed' ? 'bg-red-500 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-400'}`}>
                  Pair to Failed()
                </button>
              </div>
              <div className="bg-slate-950 p-4 rounded-lg border border-slate-900 space-y-2 font-mono text-[10px]">
                <div className="flex justify-between"><span className="text-slate-500">Delegate Variable:</span> <span className="text-sky-400">PaymentHandler handler</span></div>
                <div className="flex justify-between"><span className="text-slate-500">Target Address:</span> <span className="text-amber-400 font-bold">{targetMethod ? `${targetMethod}()` : 'null (Unassigned)'}</span></div>
              </div>
              <button onClick={handleInvoke} className="w-full py-2.5 bg-primary hover:bg-sky-400 text-slate-950 font-bold text-xs rounded-lg transition cursor-pointer">
                Press Remote Button (Invoke)
              </button>
            </div>
          </div>
          {targetMethod && (
            <button onClick={handleReset} className="mt-4 py-2 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-350 text-[10px] font-bold rounded-lg transition cursor-pointer">
              Reset Remote
            </button>
          )}
        </div>

        {/* Console Log */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[320px]">
          <div>
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider mb-3">Delegate Execution Console</h4>
            <div className="font-mono text-[9px] leading-relaxed text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 min-h-[160px] max-h-[180px] overflow-y-auto space-y-1.5">
              {logs.map((logStr, idx) => (
                <div key={idx} className={logStr.startsWith('>>>') ? 'text-primary font-bold' : logStr.startsWith('[Invoke]') ? 'text-amber-400' : 'text-slate-400'}>
                  {logStr}
                </div>
              ))}
              {logs.length === 0 && <span className="text-slate-700 italic">Remote is idle. Pair a method and press invoke.</span>}
            </div>
          </div>
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 52. C# Events Demo (Episode 53)
function EventsDemo() {
  const [subscribers, setSubscribers] = useState({
    EmailTeam: true,
    SmsTeam: false,
    LoggerTeam: true
  });
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Subscribe/unsubscribe teams to the bell event, then trigger Ring.');

  const toggleSubscription = (team) => {
    setSubscribers(prev => ({ ...prev, [team]: !prev[team] }));
    setLog(`${subscribers[team] ? 'Unsubscribed' : 'Subscribed'} ${team} to EmergencyBell event.`);
  };

  const handleRing = () => {
    setLogs(prev => [...prev, '[Publisher] Emergency Bell rung! Raising Click event...']);
    let triggered = 0;
    if (subscribers.EmailTeam) {
      setLogs(prev => [...prev, '>>> [EmailTeam] Received event -> Sent alert email.']);
      triggered++;
    }
    if (subscribers.SmsTeam) {
      setLogs(prev => [...prev, '>>> [SmsTeam] Received event -> Sent alert SMS.']);
      triggered++;
    }
    if (subscribers.LoggerTeam) {
      setLogs(prev => [...prev, '>>> [LoggerTeam] Received event -> Saved log event.']);
      triggered++;
    }
    if (triggered === 0) {
      setLogs(prev => [...prev, '[System] Event broadcasted. No active subscribers to receive it.']);
    }
    setLog(`Event broadcasted to ${triggered} active subscribers.`);
  };

  const handleReset = () => {
    setSubscribers({ EmailTeam: true, SmsTeam: false, LoggerTeam: true });
    setLogs([]);
    setLog('Reset complete.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* subscriber controller */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[320px]">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Emergency Broadcast System</h4>
            <div className="space-y-2">
              {Object.keys(subscribers).map(team => (
                <div key={team} className="flex justify-between items-center bg-slate-950 p-2.5 rounded-lg border border-slate-900 text-xs">
                  <span className="font-mono text-slate-300 font-bold">{team}</span>
                  <button onClick={() => toggleSubscription(team)} className={`px-2 py-1 text-[9px] font-bold rounded cursor-pointer transition ${subscribers[team] ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : 'bg-slate-900 border border-slate-800 text-slate-500'}`}>
                    {subscribers[team] ? 'Subscribed (+=' + ')' : 'Unsubscribed (-=' + ')'}
                  </button>
                </div>
              ))}
            </div>
            <button onClick={handleRing} className="w-full py-2.5 bg-red-500 hover:bg-red-400 text-slate-950 font-bold text-xs rounded-lg transition cursor-pointer">
              Ring Emergency Bell (Publish)
            </button>
          </div>
          {logs.length > 0 && (
            <button onClick={handleReset} className="mt-4 py-1.5 bg-slate-900 border border-slate-800 text-slate-400 text-[10px] rounded hover:text-slate-300 transition cursor-pointer">
              Reset Subscribers
            </button>
          )}
        </div>

        {/* Logs */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[320px]">
          <div>
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider mb-3">Event Broadcast Log</h4>
            <div className="font-mono text-[9px] leading-relaxed text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 min-h-[160px] max-h-[180px] overflow-y-auto space-y-1.5">
              {logs.map((logStr, idx) => (
                <div key={idx} className={logStr.startsWith('>>>') ? 'text-emerald-400' : logStr.startsWith('[Publisher]') ? 'text-red-400 font-bold' : 'text-slate-400'}>
                  {logStr}
                </div>
              ))}
              {logs.length === 0 && <span className="text-slate-700 italic">No events broadcasted yet. Click Ring Emergency Bell.</span>}
            </div>
          </div>
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 53. C# async/await Demo (Episode 54)
function AsyncAwaitDemo() {
  const [status, setStatus] = useState('Idle'); // 'Idle', 'Paused', 'Finished'
  const [counterWorker, setCounterWorker] = useState('Idle'); // 'Idle', 'Processing', 'Free'
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Start Request A to see async/await dynamic non-blocking execution.');

  const handleStartRequest = () => {
    setStatus('Paused');
    setCounterWorker('Free');
    setLogs([
      '[Counter] Thread starts processing Request A...',
      '[await] Encountered await Task.Delay(3s) -> releases Thread back to pool.',
      '[Counter] Thread status: FREE. Awaiting callback signal on the side...'
    ]);
    setLog('Awaited: Counter Thread is released to pool and can take new requests.');

    setTimeout(() => {
      setStatus('Finished');
      setCounterWorker('Processing');
      setLogs(prev => [
        ...prev,
        '[Signal] Callback delay complete! Resuming Request A on available Thread.',
        '>>> Output: Request A completed successfully! ✅'
      ]);
      setCounterWorker('Idle');
      setLog('Request completed. Execution resumed.');
    }, 3000);
  };

  const handleExtraRequest = () => {
    setLogs(prev => [...prev, '[Counter] Thread processed concurrent background Request B instantly (0ms).']);
    setLog('Concurrent: Thread served Request B because it was NOT blocked by Request A.');
  };

  const handleReset = () => {
    setStatus('Idle');
    setCounterWorker('Idle');
    setLogs([]);
    setLog('Simulator reset.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Ticket Counter Thread Controller</h4>
            <div className="space-y-3">
              <button onClick={handleStartRequest} disabled={status !== 'Idle'} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 disabled:opacity-40 transition cursor-pointer">
                Start Request A (Takes 3 seconds)
              </button>
              <button onClick={handleExtraRequest} disabled={status !== 'Paused'} className="w-full py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-emerald-400 disabled:opacity-40 transition cursor-pointer">
                Send Request B (Concurrent check)
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 mt-4 text-[10px] font-mono">
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900">
                <span className="text-slate-500 block">Request A State</span>
                <span className={`font-bold ${status === 'Paused' ? 'text-amber-400' : status === 'Finished' ? 'text-emerald-400' : 'text-slate-400'}`}>{status}</span>
              </div>
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900">
                <span className="text-slate-500 block">Counter Worker Thread</span>
                <span className={`font-bold ${counterWorker === 'Free' ? 'text-emerald-400' : 'text-slate-400'}`}>{counterWorker}</span>
              </div>
            </div>
          </div>
          {status !== 'Idle' && (
            <button onClick={handleReset} className="mt-4 py-2 bg-slate-900 border border-slate-800 text-slate-400 text-[10px] rounded hover:text-slate-350 transition cursor-pointer">
              Reset Counter
            </button>
          )}
        </div>

        {/* Logs */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px]">
          <div>
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider mb-3">Non-blocking Thread Logs</h4>
            <div className="font-mono text-[9px] leading-relaxed text-slate-400 bg-slate-950 p-4 rounded-lg border border-slate-900 min-h-[185px] max-h-[200px] overflow-y-auto space-y-1.5">
              {logs.map((logStr, idx) => (
                <div key={idx} className={logStr.startsWith('>>>') ? 'text-primary font-bold' : logStr.includes('FREE') ? 'text-emerald-400 font-bold' : 'text-slate-400'}>
                  {logStr}
                </div>
              ))}
              {logs.length === 0 && <span className="text-slate-700 italic">Idle. Click Start Request A.</span>}
            </div>
          </div>
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 54. ThreadPool Background Scheduler Demo (Episode 55)
function ThreadPoolDemo() {
  const [threads, setThreads] = useState([
    { id: 'Thread 1', task: 'Idle', completed: 0 },
    { id: 'Thread 2', task: 'Idle', completed: 0 },
    { id: 'Thread 3', task: 'Idle', completed: 0 },
    { id: 'Thread 4', task: 'Idle', completed: 0 }
  ]);
  const [queueLength, setQueueLength] = useState(0);
  const [totalCompleted, setTotalCompleted] = useState(0);
  const [log, setLog] = useState('Click "Queue Background Task" to schedule background workloads.');

  const taskQueueRef = useRef([]);

  const scheduleTaskCompletion = (threadIdx, taskId) => {
    setTimeout(() => {
      // Complete task
      setTotalCompleted(c => c + 1);
      
      setThreads(prevThreads => {
        // Check queue using latest state reference
        if (taskQueueRef.current.length > 0) {
          const nextTask = taskQueueRef.current.shift();
          setQueueLength(taskQueueRef.current.length);
          setLog(`ThreadPool ${prevThreads[threadIdx].id} completed ${taskId} and picked up ${nextTask} from queue.`);
          scheduleTaskCompletion(threadIdx, nextTask);
          return prevThreads.map((t, idx) => idx === threadIdx ? { ...t, task: nextTask, completed: t.completed + 1 } : t);
        } else {
          setLog(`ThreadPool ${prevThreads[threadIdx].id} completed execution of ${taskId} and returned to pool.`);
          return prevThreads.map((t, idx) => idx === threadIdx ? { ...t, task: 'Idle', completed: t.completed + 1 } : t);
        }
      });
    }, 1500);
  };

  const handleQueueTask = () => {
    const taskId = `Task_${Math.floor(Math.random() * 900) + 100}`;
    
    setThreads(prevThreads => {
      // Check if any thread is Idle using latest state reference
      const idleIdx = prevThreads.findIndex(t => t.task === 'Idle');
      if (idleIdx !== -1) {
        setLog(`ThreadPool assigned ${taskId} to ${prevThreads[idleIdx].id}.`);
        scheduleTaskCompletion(idleIdx, taskId);
        return prevThreads.map((t, idx) => idx === idleIdx ? { ...t, task: taskId } : t);
      } else {
        // Add to queue ref
        taskQueueRef.current.push(taskId);
        setQueueLength(taskQueueRef.current.length);
        setLog(`All threads busy. Queued ${taskId} in ThreadPool scheduler.`);
        return prevThreads;
      }
    });
  };

  const handleReset = () => {
    taskQueueRef.current = [];
    setQueueLength(0);
    setThreads([
      { id: 'Thread 1', task: 'Idle', completed: 0 },
      { id: 'Thread 2', task: 'Idle', completed: 0 },
      { id: 'Thread 3', task: 'Idle', completed: 0 },
      { id: 'Thread 4', task: 'Idle', completed: 0 }
    ]);
    setTotalCompleted(0);
    setLog('Simulator reset.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Scheduler Control</h4>
            <button onClick={handleQueueTask} className="w-full py-2.5 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer">
              Queue Background Task (Task.Run)
            </button>
            <div className="space-y-1.5 font-mono text-[9px] bg-slate-950 p-3 rounded-lg border border-slate-900 text-slate-400">
              <div>Total Tasks Completed: <span className="text-emerald-400 font-bold">{totalCompleted}</span></div>
              <div>Currently in Queue: <span className="text-amber-400 font-bold">{queueLength}</span></div>
            </div>
            <button onClick={handleReset} className="w-full py-1.5 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-355 text-[10px] rounded transition cursor-pointer">
              Reset Statistics
            </button>
          </div>
        </div>

        {/* Worker Threads Display */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] md:col-span-2">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">ThreadPool Worker Threads</h4>
            <div className="grid grid-cols-2 gap-3">
              {threads.map(t => (
                <div key={t.id} className={`p-3 rounded-lg border transition font-mono text-[10px] ${t.task !== 'Idle' ? 'bg-primary/5 border-primary/20 text-sky-400' : 'bg-slate-950 border-slate-900 text-slate-400'}`}>
                  <div className="font-bold border-b border-slate-900 pb-1.5 mb-1.5 flex justify-between">
                    <span>{t.id}</span>
                    <span className={`text-[8px] px-1 rounded ${t.task !== 'Idle' ? 'bg-primary/10 text-primary' : 'bg-slate-900 text-slate-500'}`}>{t.task !== 'Idle' ? 'Working' : 'Idle'}</span>
                  </div>
                  <div>Task: <span className="font-bold">{t.task}</span></div>
                  <div>Jobs Completed: <span className="text-slate-300 font-bold">{t.completed}</span></div>
                </div>
              ))}
            </div>
          </div>
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 55. Dependency Injection Lifetime Inspector (Episode 56)
function DependencyInjectionDemo() {
  const [requests, setRequests] = useState([]);
  const [log, setLog] = useState('Click "Send HTTP Request" to allocate DI scopes and observe instance IDs.');

  // Create unique random address ids
  const generateAddress = () => `#${Math.floor(Math.random() * 90000000 + 10000000).toString(16).toUpperCase()}`;

  // Maintain singleton address across request cycles
  const singletonAddressRef = useRef(null);

  useEffect(() => {
    singletonAddressRef.current = generateAddress();
  }, []);

  const handleSendRequest = () => {
    const scopedAddress = generateAddress();
    const reqIndex = requests.length + 1;
    const newRequest = {
      id: `HTTP Request ${reqIndex}`,
      transient1: generateAddress(),
      transient2: generateAddress(),
      scoped1: scopedAddress,
      scoped2: scopedAddress,
      singleton: singletonAddressRef.current || '#WAITING'
    };
    setRequests(prev => [newRequest, ...prev].slice(0, 2)); // keep last 2 requests
    setLog(`HTTP Request ${reqIndex} initialized a new request Scope. Singleton remains identical.`);
  };

  const handleReset = () => {
    singletonAddressRef.current = generateAddress();
    setRequests([]);
    setLog('Simulator reset.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* controller */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">DI Controller</h4>
            <button onClick={handleSendRequest} className="w-full py-2.5 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer">
              Send HTTP Request
            </button>
            <div className="text-[8px] text-slate-500 leading-relaxed bg-slate-950 p-2.5 rounded-lg border border-slate-900">
              🟢 **Transient:** Always yields unique addresses.<br/>
              🔵 **Scoped:** Same address within one request scope, but different across scopes.<br/>
              🟣 **Singleton:** Shares one global address forever.
            </div>
            <button onClick={handleReset} className="w-full py-1.5 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-350 text-[10px] rounded transition cursor-pointer">
              Reset Container
            </button>
          </div>
        </div>

        {/* Addresses visual layout */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] md:col-span-2">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">DI Scope Instantiation Inspector</h4>
            <div className="space-y-2 max-h-[220px] overflow-y-auto">
              {requests.map((req, idx) => (
                <div key={idx} className="bg-slate-950 border border-slate-900 p-2.5 rounded-lg space-y-1.5 text-[9px] font-mono">
                  <div className="font-bold text-slate-400 border-b border-slate-900 pb-1 flex justify-between">
                    <span>{req.id} Scope</span>
                    <span className="text-sky-400 text-[8px]">Resolved</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-slate-900 p-1.5 rounded text-center">
                      <span className="text-slate-500 block uppercase text-[7px]">Transient (x2)</span>
                      <span className="text-emerald-400 font-bold block">{req.transient1}</span>
                      <span className="text-emerald-400 font-bold block">{req.transient2}</span>
                    </div>
                    <div className="bg-slate-900 p-1.5 rounded text-center">
                      <span className="text-slate-500 block uppercase text-[7px]">Scoped (x2)</span>
                      <span className="text-sky-400 font-bold block">{req.scoped1}</span>
                      <span className="text-sky-400 font-bold block">{req.scoped2}</span>
                    </div>
                    <div className="bg-slate-900 p-1.5 rounded text-center flex flex-col justify-center">
                      <span className="text-slate-500 block uppercase text-[7px]">Singleton</span>
                      <span className="text-purple-400 font-bold block">{req.singleton}</span>
                    </div>
                  </div>
                </div>
              ))}
              {requests.length === 0 && <div className="text-[10px] text-slate-700 italic text-center py-12">No requests triggered yet. Click Send HTTP Request.</div>}
            </div>
          </div>
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

const REQUEST_LIFECYCLE_STAGES = [
  { name: 'Browser', role: 'Customer', descTe: 'Customer ordering website lo click chesadu.', descEn: 'Client initiates a GET request in browser.' },
  { name: 'Kestrel Server', role: 'Reception', descTe: 'Receptionist order process chesi line up chesadu.', descEn: 'Kestrel web server receives raw connection.' },
  { name: 'Middleware', role: 'Security', descTe: 'Security gate daggara safety check/authentication run avthundi.', descEn: 'Middleware filters auth/logs/https redirection.' },
  { name: 'Routing', role: 'Waiter', descTe: 'Waiter request address read chesi route identify chesadu.', descEn: 'Routing parses URL and maps it to controller action.' },
  { name: 'Controller', role: 'Chef', descTe: 'Chef recipe/order detail validation process starts.', descEn: 'Controller Action accepts request parameters.' },
  { name: 'Service Layer', role: 'Kitchen', descTe: 'Kitchen lo actual process recipe execution runs.', descEn: 'Service component executes business logic.' },
  { name: 'Database', role: 'Pantry', descTe: 'Pantry room storage daggara ingredients items fetch chesaru.', descEn: 'Repository fetches final data from Database.' }
];

const getStageIndex = (step) => {
  if (step === -1) return -1;
  if (step <= 6) return step; // forward journey
  return 12 - step; // backward journey: 7->5, 8->4, 9->3, 10->2, 11->1, 12->0
};

// 56. ASP.NET Core Request Lifecycle Demo (Episode 57)
function AspNetRequestLifecycleDemo() {
  const [activeStep, setActiveStep] = useState(-1); // -1 = idle, 0-6 forward journey, 7-13 backward journey
  const [isPlaying, setIsPlaying] = useState(false);
  const [log, setLog] = useState('Click "Place HTTP Request" to watch the restaurant order journey start.');

  const handleNext = useCallback(() => {
    setActiveStep(prev => {
      const nextStep = prev + 1;
      if (nextStep > 12) {
        setIsPlaying(false);
        setLog('Response received by Browser. Journey completed!');
        return -1;
      }
      
      // Update logs based on step
      const isResponse = nextStep > 6;
      const stageIdx = getStageIndex(nextStep);
      const stage = REQUEST_LIFECYCLE_STAGES[stageIdx];
      if (isResponse) {
        setLog(`Response returning: Passing through ${stage.name} (${stage.role}) back to client.`);
      } else {
        setLog(`Request flowing: Reached ${stage.name} (${stage.role}) stage.`);
      }
      return nextStep;
    });
  }, []);

  useEffect(() => {
    let timer;
    if (isPlaying) {
      timer = setInterval(() => {
        handleNext();
      }, 1200);
    }
    return () => clearInterval(timer);
  }, [isPlaying, handleNext]);

  const handleStart = () => {
    setActiveStep(0);
    setIsPlaying(true);
    setLog('Request initiated at Browser.');
  };

  const handleReset = () => {
    setActiveStep(-1);
    setIsPlaying(false);
    setLog('Simulator reset.');
  };

  const currentStageIdx = getStageIndex(activeStep);
  const isReturning = activeStep > 6;

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* controller */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[360px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Restaurant / HTTP Pipeline Control</h4>
            <div className="space-y-2">
              <button onClick={handleStart} disabled={activeStep !== -1} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 disabled:opacity-40 transition cursor-pointer">
                Place HTTP GET /users Request
              </button>
              <div className="flex gap-2">
                <button onClick={handleNext} disabled={activeStep === -1 || isPlaying} className="flex-grow py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg hover:border-slate-700 disabled:opacity-40 transition cursor-pointer">
                  Step Forward ➔
                </button>
                <button onClick={() => setIsPlaying(!isPlaying)} disabled={activeStep === -1} className={`px-4 py-2 text-xs font-bold rounded-lg cursor-pointer transition ${isPlaying ? 'bg-amber-500 text-slate-950' : 'bg-slate-900 border border-slate-800 text-slate-400 disabled:opacity-40'}`}>
                  {isPlaying ? 'Pause' : 'Auto Play'}
                </button>
              </div>
            </div>

            {/* active description card */}
            <div className="bg-slate-950 p-4 rounded-lg border border-slate-900 space-y-2 text-xs min-h-[140px] flex flex-col justify-center">
              {currentStageIdx !== -1 ? (
                <>
                  <div className="flex justify-between items-center border-b border-slate-900 pb-1.5 mb-1.5">
                    <span className="font-bold text-primary uppercase text-[10px]">
                      {isReturning ? 'Returning Response 🠔' : 'Incoming Request ➔'}
                    </span>
                    <span className="text-[9px] text-slate-500 font-bold font-mono">Step {activeStep + 1}/13</span>
                  </div>
                  <div className="font-bold text-slate-350 text-[11px] mb-1">
                    {REQUEST_LIFECYCLE_STAGES[currentStageIdx].name} ({REQUEST_LIFECYCLE_STAGES[currentStageIdx].role})
                  </div>
                  <p className="text-emerald-400 text-[10px] italic leading-snug">
                    {REQUEST_LIFECYCLE_STAGES[currentStageIdx].descTe}
                  </p>
                  <p className="text-slate-400 text-[9px] leading-relaxed">
                    {REQUEST_LIFECYCLE_STAGES[currentStageIdx].descEn}
                  </p>
                </>
              ) : (
                <div className="text-center italic text-slate-650 text-[10px]">
                  No active request. Click Send Request to run.
                </div>
              )}
            </div>
          </div>
          {activeStep !== -1 && (
            <button onClick={handleReset} className="mt-4 py-1.5 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-355 text-[10px] font-bold rounded transition cursor-pointer">
              Reset Lifecycle
            </button>
          )}
        </div>

        {/* pipeline animation */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[360px] md:col-span-2">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">ASP.NET HTTP Pipeline Journey</h4>
            <div className="relative flex flex-col gap-2 font-mono text-[9px]">
              {REQUEST_LIFECYCLE_STAGES.map((stage, idx) => {
                const isActive = idx === currentStageIdx;
                return (
                  <div key={stage.name} className={`flex items-center justify-between p-2 rounded-lg border transition-all duration-350 ${isActive ? 'bg-primary/10 border-primary text-sky-400 font-bold scale-[1.01]' : 'bg-slate-950/80 border-slate-900 text-slate-500'}`}>
                    <div className="flex items-center gap-2">
                      <span className={`w-1.5 h-1.5 rounded-full ${isActive ? (isReturning ? 'bg-amber-400 animate-pulse' : 'bg-sky-400 animate-pulse') : 'bg-slate-800'}`} />
                      <span>{stage.name}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-[8px] uppercase px-1 rounded ${isActive ? 'bg-primary/20 text-primary' : 'bg-slate-900 text-slate-600'}`}>{stage.role}</span>
                      <span className="text-[8px] text-slate-700">{idx < 6 ? '↓' : ''}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// 57. ASP.NET Core Kestrel Server Demo (Episode 58)
function AspNetKestrelDemo() {
  const [status, setStatus] = useState('stopped'); // 'stopped', 'starting', 'running'
  const [port, setPort] = useState(5000);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Click "Start Server (app.Run())" to activate Kestrel.');

  const handleStart = () => {
    setStatus('starting');
    setLog('Initializing Kestrel server host configuration...');
    setLogs([
      `[${new Date().toLocaleTimeString()}] info: Microsoft.Hosting.Lifetime[0] Application starting...`,
      `[${new Date().toLocaleTimeString()}] info: Microsoft.Hosting.Lifetime[0] Content root path: C:\\Projects\\code-kathalu`
    ]);

    setTimeout(() => {
      setStatus('running');
      setLogs(prev => [
        ...prev,
        `[${new Date().toLocaleTimeString()}] info: Microsoft.Hosting.Lifetime[14] Now listening on: http://localhost:${port}`,
        `[${new Date().toLocaleTimeString()}] info: Microsoft.Hosting.Lifetime[14] Now listening on: https://localhost:${Number(port) + 1}`,
        `[${new Date().toLocaleTimeString()}] info: Microsoft.Hosting.Lifetime[0] Application started. Press Ctrl+C to shut down.`
      ]);
      setLog(`Kestrel is listening at http://localhost:${port} and https://localhost:${Number(port) + 1}`);
    }, 1200);
  };

  const handleSendRequest = () => {
    if (status !== 'running') return;
    
    const time = new Date().toLocaleTimeString();
    setLogs(prev => [
      ...prev,
      `[${time}] info: Microsoft.AspNetCore.Hosting.Diagnostics[1] Connection id "0HN0012AB" established.`,
      `[${time}] info: Microsoft.AspNetCore.Hosting.Diagnostics[2] Request starting HTTP/1.1 GET /products - - -`
    ]);
    setLog('Kestrel parsed HTTP headers and forwarded request to Middleware pipeline.');

    setTimeout(() => {
      const endTime = new Date().toLocaleTimeString();
      setLogs(prev => [
        ...prev,
        `[${endTime}] info: Microsoft.AspNetCore.Hosting.Diagnostics[3] Request finished HTTP/1.1 GET /products - 200 OK - 15.42ms`
      ]);
      setLog('Response compiled by application and sent back to browser by Kestrel.');
    }, 1000);
  };

  const handleStop = () => {
    setStatus('stopped');
    setLogs(prev => [
      ...prev,
      `[${new Date().toLocaleTimeString()}] info: Microsoft.Hosting.Lifetime[0] Application is shutting down...`,
      `[${new Date().toLocaleTimeString()}] info: Microsoft.Hosting.Lifetime[0] Kestrel server stopped.`
    ]);
    setLog('Kestrel server stopped.');
  };

  const handleClearLogs = () => {
    setLogs([]);
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Kestrel Server Manager</h4>
            
            {/* Port input */}
            <div className="space-y-1.5">
              <label className="text-[10px] text-slate-500 font-bold uppercase block">Port Configuration</label>
              <input
                type="number"
                value={port}
                disabled={status !== 'stopped'}
                onChange={(e) => setPort(e.target.value)}
                className="w-full px-2.5 py-1.5 bg-slate-950 border border-slate-900 rounded text-xs text-slate-300 outline-none focus:border-primary/50 disabled:opacity-40"
              />
            </div>

            <div className="space-y-2">
              {status === 'stopped' ? (
                <button onClick={handleStart} className="w-full py-2 bg-emerald-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-emerald-400 transition cursor-pointer">
                  Start Server (app.Run())
                </button>
              ) : (
                <button onClick={handleStop} className="w-full py-2 bg-red-500 text-slate-950 font-bold text-xs rounded-lg hover:bg-red-400 transition cursor-pointer">
                  Stop Server (Ctrl+C)
                </button>
              )}

              <button
                onClick={handleSendRequest}
                disabled={status !== 'running'}
                className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 disabled:opacity-40 transition cursor-pointer"
              >
                Send GET /products Request
              </button>
            </div>

            {/* status pill */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 flex justify-between items-center text-xs">
              <span className="text-slate-500 uppercase text-[9px] font-bold">Kestrel Status</span>
              <span className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase font-mono ${status === 'running' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' : status === 'starting' ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-slate-900 border border-slate-800 text-slate-500'}`}>
                {status}
              </span>
            </div>
          </div>

          {logs.length > 0 && (
            <button onClick={handleClearLogs} className="mt-4 py-1.5 bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-350 text-[10px] rounded transition cursor-pointer">
              Clear Console Logs
            </button>
          )}
        </div>

        {/* Mock Terminal Console */}
        <div className="bg-[#0F172A] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[350px] md:col-span-2">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-accent font-heading uppercase tracking-wider">Kestrel Server Console Output</h4>
            <div className="font-mono text-[9px] leading-relaxed text-slate-300 bg-slate-950 p-4 rounded-lg border border-slate-900 min-h-[200px] max-h-[220px] overflow-y-auto space-y-1.5">
              {logs.map((logStr, idx) => {
                const isError = logStr.includes('fail') || logStr.includes('Error');
                const isRequest = logStr.includes('Request starting') || logStr.includes('Request finished');
                return (
                  <div key={idx} className={isError ? 'text-red-400' : isRequest ? 'text-sky-400' : logStr.includes('Now listening') ? 'text-emerald-450 font-bold' : 'text-slate-400'}>
                    {logStr}
                  </div>
                );
              })}
              {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Start the server to see logs.</span>}
            </div>
          </div>
          <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>{log}</span>
          </div>
        </div>
      </div>
    </div>
  );
}


// 59. ASP.NET Core Middleware Pipeline Demo (Episode 59)
const MIDDLEWARE_STAGES = [
  { id: 'browser', name: '📱 Browser', role: 'Client', emoji: '📱', color: 'text-purple-400', borderColor: 'border-purple-500/30', bgColor: 'bg-purple-950/20', descTe: 'Customer mobile nundi order place chesadu.', descEn: 'Customer places order from mobile.' },
  { id: 'kestrel', name: '🚪 Kestrel', role: 'Gate', emoji: '🚪', color: 'text-sky-400', borderColor: 'border-sky-500/30', bgColor: 'bg-sky-950/20', descTe: 'Gate security customer ni welcome chesi lopalaki pampistundi.', descEn: 'Gate security welcomes and lets the customer in.' },
  { id: 'auth', name: '🛡️ Authentication', role: 'Security Check', emoji: '🛡️', color: 'text-amber-400', borderColor: 'border-amber-500/30', bgColor: 'bg-amber-950/20', descTe: 'Customer identity verify chesthundi - evaru?', descEn: 'Verifies customer identity - who are you?', canBlock: true },
  { id: 'authz', name: '🎟️ Authorization', role: 'VIP Verification', emoji: '🎟️', color: 'text-emerald-400', borderColor: 'border-emerald-500/30', bgColor: 'bg-emerald-950/20', descTe: 'Customer ki ee area access unda - permission check.', descEn: 'Checks if customer has access permission.', canBlock: true },
  { id: 'logging', name: '🧾 Logging', role: 'Billing Check', emoji: '🧾', color: 'text-pink-400', borderColor: 'border-pink-500/30', bgColor: 'bg-pink-950/20', descTe: 'Order details ni log chesthundi - record maintain.', descEn: 'Logs order details - maintains records.' },
  { id: 'routing', name: '🔀 Routing', role: 'Waiter', emoji: '🔀', color: 'text-orange-400', borderColor: 'border-orange-500/30', bgColor: 'bg-orange-950/20', descTe: 'Table number batti correct chef daggaraki pampisthundi.', descEn: 'Routes order to correct chef based on table number.' },
  { id: 'controller', name: '👨‍🍳 Controller', role: 'Chef', emoji: '👨‍🍳', color: 'text-red-400', borderColor: 'border-red-500/30', bgColor: 'bg-red-950/20', descTe: 'Chef food prepare chesthadu - business logic execute.', descEn: 'Chef prepares food - executes business logic.' },
];

function AspNetMiddlewareDemo() {
  const [activeStep, setActiveStep] = useState(-1);
  const [isPlaying, setIsPlaying] = useState(false);
  const [blockedMiddlewares, setBlockedMiddlewares] = useState({});
  const [blockedAt, setBlockedAt] = useState(null);
  const [log, setLog] = useState('Toggle middleware checkpoints and click "Send HTTP Request" to watch the pipeline in action.');
  const [logs, setLogs] = useState([]);

  const totalForward = MIDDLEWARE_STAGES.length; // 0..6 forward
  const totalSteps = totalForward * 2 - 1; // 0..12 forward + backward

  const getStageIndex = useCallback((step) => {
    if (step === -1) return -1;
    if (step < totalForward) return step;
    return totalSteps - step;
  }, [totalForward, totalSteps]);

  const handleNext = useCallback(() => {
    if (blockedAt !== null) return;

    setActiveStep(prev => {
      const nextStep = prev + 1;
      if (nextStep > totalSteps) {
        setIsPlaying(false);
        setLog('✅ Response delivered to Browser. Full pipeline journey completed!');
        setLogs(l => [...l, '✅ 200 OK - Response delivered to client.']);
        return -1;
      }

      const isResponse = nextStep >= totalForward;
      const stageIdx = isResponse ? (totalSteps - nextStep) : nextStep;
      const stage = MIDDLEWARE_STAGES[stageIdx];

      // Check if this forward middleware is blocked
      if (!isResponse && stage.canBlock && blockedMiddlewares[stage.id]) {
        setBlockedAt(stageIdx);
        setIsPlaying(false);
        setLog(`🛑 ${stage.name} blocked the request! Short-circuit: 401 Unauthorized.`);
        setLogs(l => [...l, `🛑 ${stage.role}: BLOCKED - 401 Unauthorized returned.`]);
        return nextStep;
      }

      if (isResponse) {
        setLog(`⬅️ Response returning through ${stage.name} (${stage.role}).`);
        setLogs(l => [...l, `⬅️ ${stage.role}: Response passing back...`]);
      } else {
        setLog(`➡️ Request reached ${stage.name} (${stage.role}).`);
        setLogs(l => [...l, `➡️ ${stage.role}: ${stage.descEn}`]);
      }
      return nextStep;
    });
  }, [blockedAt, blockedMiddlewares, totalForward, totalSteps]);

  useEffect(() => {
    let timer;
    if (isPlaying && blockedAt === null) {
      timer = setInterval(() => {
        handleNext();
      }, 1000);
    }
    return () => clearInterval(timer);
  }, [isPlaying, handleNext, blockedAt]);

  const handleStart = () => {
    setActiveStep(0);
    setIsPlaying(true);
    setBlockedAt(null);
    setLog('📱 Browser: GET /users request sent...');
    setLogs(['📱 Browser: GET /users request initiated.']);
  };

  const handleReset = () => {
    setActiveStep(-1);
    setIsPlaying(false);
    setBlockedAt(null);
    setLog('Simulator reset. Toggle checkpoints and try again.');
    setLogs([]);
  };

  const toggleMiddleware = (id) => {
    if (activeStep !== -1) return;
    setBlockedMiddlewares(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const currentStageIdx = getStageIndex(activeStep);
  const isReturning = activeStep >= totalForward;

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Control Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[360px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Middleware Pipeline Control</h4>

            {/* Checkpoint toggles */}
            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Toggle Checkpoints</span>
              {MIDDLEWARE_STAGES.filter(s => s.canBlock).map(stage => (
                <button
                  key={stage.id}
                  onClick={() => toggleMiddleware(stage.id)}
                  disabled={activeStep !== -1}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-semibold transition border cursor-pointer ${
                    blockedMiddlewares[stage.id]
                      ? 'bg-red-950/30 border-red-500/40 text-red-400'
                      : 'bg-emerald-950/20 border-emerald-500/30 text-emerald-400'
                  } disabled:opacity-50`}
                >
                  <span>{stage.emoji} {stage.role}</span>
                  <span className="text-[10px]">{blockedMiddlewares[stage.id] ? '🛑 BLOCKED' : '✅ PASS'}</span>
                </button>
              ))}
            </div>

            <div className="space-y-2 pt-2">
              <button onClick={handleStart} disabled={activeStep !== -1} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 disabled:opacity-40 transition cursor-pointer">
                Send HTTP GET /users Request
              </button>
              <div className="flex gap-2">
                <button onClick={handleNext} disabled={activeStep === -1 || isPlaying || blockedAt !== null} className="flex-grow py-2 bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs rounded-lg hover:border-slate-700 disabled:opacity-40 transition cursor-pointer">
                  Step Forward ➔
                </button>
                <button onClick={handleReset} className="px-4 py-2 bg-slate-900 border border-slate-800 text-slate-400 font-bold text-xs rounded-lg hover:border-slate-700 transition cursor-pointer">
                  Reset
                </button>
              </div>
            </div>
          </div>

          {/* Info card */}
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-900 space-y-2 text-xs min-h-[100px] flex flex-col justify-center mt-4">
            {currentStageIdx !== -1 && currentStageIdx < MIDDLEWARE_STAGES.length ? (
              <>
                <div className="flex justify-between items-center border-b border-slate-900 pb-1.5 mb-1.5">
                  <span className="font-bold text-primary uppercase text-[10px]">
                    {blockedAt !== null ? '🛑 Short-Circuited!' : isReturning ? '⬅️ Response Returning' : '➡️ Request Flowing'}
                  </span>
                  <span className="text-[9px] text-slate-500 font-bold font-mono">Step {activeStep + 1}/{totalSteps + 1}</span>
                </div>
                <div className={`font-bold text-[11px] mb-1 ${blockedAt !== null ? 'text-red-400' : 'text-slate-350'}`}>
                  {MIDDLEWARE_STAGES[currentStageIdx].name} ({MIDDLEWARE_STAGES[currentStageIdx].role})
                </div>
                <p className="text-emerald-400 text-[10px] italic leading-snug">
                  {MIDDLEWARE_STAGES[currentStageIdx].descTe}
                </p>
              </>
            ) : (
              <p className="text-slate-500 text-[10px] italic text-center">Waiting for request...</p>
            )}
          </div>
        </div>

        {/* Pipeline Visualization */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2">
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Middleware Pipeline Flow</h4>
          <div className="space-y-1">
            {MIDDLEWARE_STAGES.map((stage, idx) => {
              const isActive = currentStageIdx === idx;
              const isPassed = activeStep !== -1 && (
                (activeStep < totalForward && idx < activeStep) ||
                (activeStep >= totalForward && idx > (totalSteps - activeStep))
              );
              const isBlocked = blockedAt === idx;
              const isBlockedCheckpoint = stage.canBlock && blockedMiddlewares[stage.id];

              return (
                <div key={stage.id}>
                  {/* Stage card */}
                  <div className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-500 ${
                    isBlocked
                      ? 'border-red-500/60 bg-red-950/30 shadow-lg shadow-red-500/10'
                      : isActive
                        ? `${stage.borderColor} ${stage.bgColor} shadow-lg ring-1 ring-${stage.color.replace('text-', '')}/30`
                        : isPassed
                          ? 'border-slate-800 bg-slate-900/40 opacity-60'
                          : 'border-slate-900 bg-slate-950/40'
                  }`}>
                    <span className="text-xl">{stage.emoji}</span>
                    <div className="flex-grow">
                      <div className={`text-xs font-bold ${isActive ? stage.color : isBlocked ? 'text-red-400' : 'text-slate-400'}`}>
                        {stage.name}
                      </div>
                      <div className="text-[10px] text-slate-500">{stage.role}</div>
                    </div>
                    <div className="flex items-center gap-2">
                      {isBlockedCheckpoint && !isActive && activeStep === -1 && (
                        <span className="text-[9px] font-bold text-red-400 bg-red-950/40 px-2 py-0.5 rounded">WILL BLOCK</span>
                      )}
                      {isBlocked && (
                        <span className="text-[9px] font-bold text-red-400 bg-red-950/40 px-2 py-0.5 rounded animate-pulse">🛑 BLOCKED</span>
                      )}
                      {isActive && !isBlocked && (
                        <span className={`text-[9px] font-bold ${stage.color} animate-pulse`}>
                          {isReturning ? '⬅️' : '➡️'} ACTIVE
                        </span>
                      )}
                      {isPassed && !isActive && (
                        <span className="text-[9px] text-slate-600">✓</span>
                      )}
                    </div>
                  </div>

                  {/* Connector arrow */}
                  {idx < MIDDLEWARE_STAGES.length - 1 && (
                    <div className="flex justify-center py-0.5">
                      <div className={`text-[10px] transition-all duration-300 ${
                        isActive ? (isReturning ? 'text-amber-400' : 'text-primary') : 'text-slate-800'
                      }`}>
                        {isReturning && isActive ? '▲' : '▼'}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Console Logs */}
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5">
        <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-3">Pipeline Console</h4>
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[11px] max-h-[200px] overflow-y-auto space-y-0.5">
          {logs.map((logStr, idx) => {
            const isError = logStr.includes('BLOCKED') || logStr.includes('🛑');
            const isSuccess = logStr.includes('✅');
            const isForward = logStr.includes('➡️');
            return (
              <div key={idx} className={isError ? 'text-red-400' : isSuccess ? 'text-emerald-400' : isForward ? 'text-sky-400' : 'text-amber-400'}>
                {logStr}
              </div>
            );
          })}
          {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Send a request to see pipeline logs.</span>}
        </div>
        <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
          <Info className="h-3.5 w-3.5 text-accent shrink-0" />
          <span>{log}</span>
        </div>
      </div>
    </div>
  );
}


// 60. ASP.NET Core Routing Demo (Episode 60)
const ROUTE_TABLE = [
  { path: '/users', controller: 'UserController', action: 'Get()', emoji: '👤', kitchen: '👤 Users Kitchen', color: 'text-sky-400', borderColor: 'border-sky-500/30', bgColor: 'bg-sky-950/20' },
  { path: '/orders', controller: 'OrderController', action: 'GetOrders()', emoji: '📦', kitchen: '📦 Orders Kitchen', color: 'text-amber-400', borderColor: 'border-amber-500/30', bgColor: 'bg-amber-950/20' },
  { path: '/products', controller: 'ProductController', action: 'GetProducts()', emoji: '🛍️', kitchen: '🛍️ Products Kitchen', color: 'text-emerald-400', borderColor: 'border-emerald-500/30', bgColor: 'bg-emerald-950/20' },
];

const QUICK_URLS = ['/users', '/orders', '/products', '/unknown', '/ice-cream'];

function AspNetRoutingDemo() {
  const [urlInput, setUrlInput] = useState('');
  const [routeResult, setRouteResult] = useState(null); // { match, controller, action, kitchen, emoji, color } or { match: false }
  const [isRouting, setIsRouting] = useState(false);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Type a URL path (e.g., /users) and press "Send Request" to watch the Smart Waiter route it.');

  const handleRoute = useCallback(() => {
    const path = urlInput.trim().toLowerCase();
    if (!path) return;

    setIsRouting(true);
    setRouteResult(null);
    setLog(`🧑‍🍽️ Smart Waiter analyzing: GET ${path} ...`);
    setLogs(prev => [...prev, `➡️ Browser: GET ${path}`]);

    // Simulate routing delay
    setTimeout(() => {
      setLogs(prev => [...prev, `🔀 Routing: Scanning route table for "${path}"...`]);

      setTimeout(() => {
        const match = ROUTE_TABLE.find(r => r.path === path);
        if (match) {
          setRouteResult({ match: true, ...match });
          setLog(`✅ Route matched! ${path} → ${match.controller}.${match.action}`);
          setLogs(prev => [...prev, `✅ Match found: ${match.controller}.${match.action}`, `👨‍🍳 ${match.kitchen}: Preparing response...`]);
        } else {
          setRouteResult({ match: false, path });
          setLog(`❌ No route found for "${path}" — 404 Not Found!`);
          setLogs(prev => [...prev, `❌ No matching route for "${path}"`, `🛑 Smart Waiter: "Sorry sir... Menu lo ee item ledu." → 404 Not Found`]);
        }
        setIsRouting(false);
      }, 800);
    }, 600);
  }, [urlInput]);

  const handleReset = () => {
    setUrlInput('');
    setRouteResult(null);
    setIsRouting(false);
    setLogs([]);
    setLog('Simulator reset. Try a new URL path.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Browser & URL Input */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[360px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Browser Request</h4>

            {/* URL bar */}
            <div className="bg-slate-950 rounded-lg border border-slate-800 p-3 space-y-3">
              <div className="flex items-center gap-2">
                <span className="text-[10px] text-emerald-400 font-bold font-mono bg-emerald-950/30 px-2 py-0.5 rounded">GET</span>
                <div className="flex-grow flex items-center bg-slate-900 border border-slate-800 rounded-md px-2">
                  <span className="text-[10px] text-slate-500 font-mono">https://localhost:5001</span>
                  <input
                    type="text"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleRoute()}
                    placeholder="/users"
                    className="bg-transparent text-xs text-white font-mono py-1.5 px-1 outline-none flex-grow w-16"
                    disabled={isRouting}
                  />
                </div>
              </div>
              <button onClick={handleRoute} disabled={isRouting || !urlInput.trim()} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 disabled:opacity-40 transition cursor-pointer">
                {isRouting ? '🔀 Routing...' : 'Send Request'}
              </button>
            </div>

            {/* Quick URL buttons */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Quick URLs</span>
              <div className="flex flex-wrap gap-1.5">
                {QUICK_URLS.map(url => (
                  <button
                    key={url}
                    onClick={() => { setUrlInput(url); setRouteResult(null); }}
                    disabled={isRouting}
                    className="px-2.5 py-1 text-[10px] font-mono font-bold bg-slate-900 border border-slate-800 text-slate-400 rounded-md hover:border-slate-700 hover:text-white transition cursor-pointer disabled:opacity-40"
                  >
                    {url}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleReset} className="w-full py-1.5 bg-slate-900 border border-slate-800 text-slate-400 font-bold text-[10px] rounded-lg hover:border-slate-700 transition cursor-pointer">
              Reset Simulator
            </button>
          </div>

          {/* Result card */}
          <div className="bg-slate-950 p-4 rounded-lg border border-slate-900 space-y-2 text-xs min-h-[100px] flex flex-col justify-center mt-4">
            {routeResult ? (
              routeResult.match ? (
                <>
                  <div className="flex items-center gap-2 border-b border-slate-900 pb-1.5 mb-1.5">
                    <span className="text-lg">{routeResult.emoji}</span>
                    <span className="font-bold text-emerald-400 uppercase text-[10px]">✅ Route Matched</span>
                  </div>
                  <div className={`font-bold text-[11px] ${routeResult.color}`}>{routeResult.controller}</div>
                  <div className="text-slate-400 text-[10px] font-mono">{routeResult.action}</div>
                  <div className="text-[10px] text-slate-500 italic">{routeResult.kitchen}</div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-2 border-b border-slate-900 pb-1.5 mb-1.5">
                    <span className="text-lg">❌</span>
                    <span className="font-bold text-red-400 uppercase text-[10px]">404 Not Found</span>
                  </div>
                  <div className="text-red-400 font-bold text-[11px]">No Controller Found</div>
                  <div className="text-slate-500 text-[10px] italic">"Sorry sir... Menu lo ee item ledu."</div>
                </>
              )
            ) : (
              <p className="text-slate-500 text-[10px] italic text-center">
                {isRouting ? '🧑‍🍽️ Smart Waiter scanning route table...' : 'Waiting for request...'}
              </p>
            )}
          </div>
        </div>

        {/* Route Table & Kitchen Visualization */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2">
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">🧑‍🍽️ Smart Waiter Route Table</h4>

          {/* Route Table */}
          <div className="space-y-2 mb-6">
            {ROUTE_TABLE.map(route => {
              const isMatched = routeResult?.match && routeResult.path === route.path;
              return (
                <div key={route.path} className={`flex items-center gap-3 p-3 rounded-lg border transition-all duration-500 ${
                  isMatched
                    ? `${route.borderColor} ${route.bgColor} shadow-lg ring-1 ring-opacity-30`
                    : 'border-slate-900 bg-slate-950/40'
                }`}>
                  <span className="text-xl">{route.emoji}</span>
                  <div className="flex-grow">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono font-bold text-emerald-400 bg-emerald-950/30 px-1.5 py-0.5 rounded">GET</span>
                      <span className={`text-xs font-bold font-mono ${isMatched ? route.color : 'text-slate-400'}`}>{route.path}</span>
                    </div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{route.controller}.{route.action}</div>
                  </div>
                  <div className="text-right">
                    <div className={`text-[10px] font-bold ${isMatched ? route.color : 'text-slate-600'}`}>{route.kitchen}</div>
                    {isMatched && (
                      <span className={`text-[9px] font-bold ${route.color} animate-pulse`}>✅ MATCHED</span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* 404 zone */}
          {routeResult && !routeResult.match && (
            <div className="border border-red-500/40 bg-red-950/20 rounded-lg p-4 text-center space-y-2">
              <div className="text-2xl">🚫</div>
              <div className="text-red-400 font-bold text-sm">404 Not Found</div>
              <div className="text-[10px] text-slate-400">
                GET {routeResult.path} → No matching route in table
              </div>
              <div className="text-[10px] text-red-400/70 italic">
                🧑‍🍽️ "Sorry sir... Menu lo ee item ledu."
              </div>
            </div>
          )}

          {/* Visual Flow Diagram */}
          <div className="mt-4 bg-slate-950/60 rounded-lg border border-slate-900 p-4">
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider mb-3">Routing Flow</div>
            <div className="flex items-center justify-center gap-2 flex-wrap text-[10px] font-bold">
              <span className={`px-2 py-1 rounded border ${routeResult ? 'border-purple-500/30 bg-purple-950/20 text-purple-400' : 'border-slate-800 text-slate-600'}`}>📱 Browser</span>
              <span className="text-slate-700">→</span>
              <span className={`px-2 py-1 rounded border ${routeResult ? 'border-sky-500/30 bg-sky-950/20 text-sky-400' : 'border-slate-800 text-slate-600'}`}>🚪 Kestrel</span>
              <span className="text-slate-700">→</span>
              <span className={`px-2 py-1 rounded border ${routeResult ? 'border-amber-500/30 bg-amber-950/20 text-amber-400' : 'border-slate-800 text-slate-600'}`}>🛡️ Middleware</span>
              <span className="text-slate-700">→</span>
              <span className={`px-2 py-1 rounded border ${isRouting ? 'border-orange-500/40 bg-orange-950/30 text-orange-400 animate-pulse' : routeResult ? 'border-orange-500/30 bg-orange-950/20 text-orange-400' : 'border-slate-800 text-slate-600'}`}>🔥 Routing</span>
              <span className="text-slate-700">→</span>
              {routeResult?.match ? (
                <span className={`px-2 py-1 rounded border ${routeResult.borderColor} ${routeResult.bgColor} ${routeResult.color}`}>{routeResult.emoji} {routeResult.controller}</span>
              ) : routeResult && !routeResult.match ? (
                <span className="px-2 py-1 rounded border border-red-500/30 bg-red-950/20 text-red-400">❌ 404</span>
              ) : (
                <span className="px-2 py-1 rounded border border-slate-800 text-slate-600">❓ Controller</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Console Logs */}
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5">
        <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-3">Routing Console</h4>
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[11px] max-h-[200px] overflow-y-auto space-y-0.5">
          {logs.map((logStr, idx) => {
            const isError = logStr.includes('❌') || logStr.includes('🛑');
            const isSuccess = logStr.includes('✅') || logStr.includes('👨‍🍳');
            const isForward = logStr.includes('➡️');
            return (
              <div key={idx} className={isError ? 'text-red-400' : isSuccess ? 'text-emerald-400' : isForward ? 'text-sky-400' : 'text-amber-400'}>
                {logStr}
              </div>
            );
          })}
          {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Send a request to see routing logs.</span>}
        </div>
        <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
          <Info className="h-3.5 w-3.5 text-accent shrink-0" />
          <span>{log}</span>
        </div>
      </div>
    </div>
  );
}

// 61. ASP.NET Core Model Binding Demo (Episode 61)
const BINDING_MODES = [
  { id: 'json', label: 'JSON Body', method: 'POST', path: '/users', icon: '📦', color: 'text-purple-400', borderColor: 'border-purple-500/30', bgColor: 'bg-purple-950/20' },
  { id: 'query', label: 'Query String', method: 'GET', path: '/users?id=10', icon: '🔍', color: 'text-sky-400', borderColor: 'border-sky-500/30', bgColor: 'bg-sky-950/20' },
  { id: 'route', label: 'Route Param', method: 'GET', path: '/users/15', icon: '🛤️', color: 'text-amber-400', borderColor: 'border-amber-500/30', bgColor: 'bg-amber-950/20' },
];

function AspNetModelBindingDemo() {
  const [activeMode, setActiveMode] = useState('json');
  const [jsonName, setJsonName] = useState('Venkat');
  const [jsonAge, setJsonAge] = useState('25');
  const [queryId, setQueryId] = useState('10');
  const [routeId, setRouteId] = useState('15');
  const [bindingResult, setBindingResult] = useState(null);
  const [isBinding, setIsBinding] = useState(false);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Choose a binding mode, edit the data, and click "Send Request" to watch the Order Translator work.');

  const handleBind = useCallback(() => {
    setIsBinding(true);
    setBindingResult(null);
    const mode = BINDING_MODES.find(m => m.id === activeMode);
    setLog(`📝 Order Translator processing ${mode.label}...`);
    setLogs(prev => [...prev, `➡️ Browser: ${mode.method} ${mode.path}`]);

    setTimeout(() => {
      setLogs(prev => [...prev, `📝 Model Binder: Reading ${mode.label} data...`]);

      setTimeout(() => {
        if (activeMode === 'json') {
          const errors = [];
          if (!jsonName.trim()) errors.push('Name is required');
          if (!jsonAge.trim()) errors.push('Age is required');
          else if (isNaN(Number(jsonAge))) errors.push('Age must be a number');

          if (errors.length > 0) {
            setBindingResult({ success: false, errors, source: 'JSON Body' });
            setLog(`⚠️ Validation errors detected! ModelState.IsValid = false`);
            setLogs(prev => [...prev, `⚠️ Model Binder: Missing/invalid fields detected`, ...errors.map(e => `   ❌ ${e}`), `📋 ModelState.IsValid = false`]);
          } else {
            const obj = { Name: jsonName, Age: parseInt(jsonAge) };
            setBindingResult({ success: true, csharpObj: obj, source: 'JSON Body', type: 'User', raw: `{ "name":"${jsonName}", "age":${jsonAge} }` });
            setLog(`✅ Model Binder created User object from JSON!`);
            setLogs(prev => [...prev, `✅ JSON → User { Name = "${jsonName}", Age = ${jsonAge} }`, `👨‍🍳 Controller: Received ready-made User object.`]);
          }
        } else if (activeMode === 'query') {
          const val = queryId.trim();
          if (!val || isNaN(Number(val))) {
            setBindingResult({ success: false, errors: ['id must be a valid integer'], source: 'Query String' });
            setLog(`⚠️ Query string binding failed!`);
            setLogs(prev => [...prev, `❌ ?id=${val} → Cannot convert to int`]);
          } else {
            setBindingResult({ success: true, csharpObj: { id: parseInt(val) }, source: 'Query String', type: 'int', raw: `?id=${val}` });
            setLog(`✅ Model Binder extracted id=${val} from query string!`);
            setLogs(prev => [...prev, `✅ ?id=${val} → int id = ${val}`, `👨‍🍳 Controller: Get(int id) called with id=${val}`]);
          }
        } else if (activeMode === 'route') {
          const val = routeId.trim();
          if (!val || isNaN(Number(val))) {
            setBindingResult({ success: false, errors: ['id must be a valid integer'], source: 'Route Parameter' });
            setLog(`⚠️ Route parameter binding failed!`);
            setLogs(prev => [...prev, `❌ /users/${val} → Cannot extract int from route`]);
          } else {
            setBindingResult({ success: true, csharpObj: { id: parseInt(val) }, source: 'Route Parameter', type: 'int', raw: `/users/${val}` });
            setLog(`✅ Model Binder extracted id=${val} from route!`);
            setLogs(prev => [...prev, `✅ /users/${val} → int id = ${val}`, `👨‍🍳 Controller: GetById(int id) called with id=${val}`]);
          }
        }
        setIsBinding(false);
      }, 800);
    }, 600);
  }, [activeMode, jsonName, jsonAge, queryId, routeId]);

  const handleReset = () => {
    setBindingResult(null);
    setIsBinding(false);
    setLogs([]);
    setLog('Simulator reset. Try a different binding mode.');
  };

  const currentMode = BINDING_MODES.find(m => m.id === activeMode);

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Input Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[400px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Customer Order (HTTP Request)</h4>

            {/* Binding mode tabs */}
            <div className="flex gap-1.5">
              {BINDING_MODES.map(mode => (
                <button
                  key={mode.id}
                  onClick={() => { setActiveMode(mode.id); setBindingResult(null); }}
                  disabled={isBinding}
                  className={`flex-grow px-2 py-1.5 text-[10px] font-bold rounded-lg border transition cursor-pointer ${
                    activeMode === mode.id
                      ? `${mode.borderColor} ${mode.bgColor} ${mode.color}`
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  } disabled:opacity-40`}
                >
                  {mode.icon} {mode.label}
                </button>
              ))}
            </div>

            {/* Data input area */}
            <div className="bg-slate-950 rounded-lg border border-slate-800 p-3 space-y-3">
              <div className="flex items-center gap-2 mb-2">
                <span className={`text-[10px] font-bold font-mono px-2 py-0.5 rounded ${activeMode === 'json' ? 'text-purple-400 bg-purple-950/30' : 'text-emerald-400 bg-emerald-950/30'}`}>
                  {currentMode.method}
                </span>
                <span className="text-[10px] text-slate-500 font-mono">{currentMode.path}</span>
              </div>

              {activeMode === 'json' && (
                <div className="space-y-2">
                  <div className="text-[10px] text-slate-500 font-mono">{'{'}</div>
                  <div className="flex items-center gap-2 pl-4">
                    <span className="text-[10px] text-purple-400 font-mono">"name":</span>
                    <input type="text" value={jsonName} onChange={e => setJsonName(e.target.value)} className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-white font-mono flex-grow outline-none focus:border-slate-700" disabled={isBinding} />
                  </div>
                  <div className="flex items-center gap-2 pl-4">
                    <span className="text-[10px] text-purple-400 font-mono">"age":</span>
                    <input type="text" value={jsonAge} onChange={e => setJsonAge(e.target.value)} className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-white font-mono flex-grow outline-none focus:border-slate-700" disabled={isBinding} />
                  </div>
                  <div className="text-[10px] text-slate-500 font-mono">{'}'}</div>
                </div>
              )}
              {activeMode === 'query' && (
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-sky-400 font-mono">?id=</span>
                  <input type="text" value={queryId} onChange={e => setQueryId(e.target.value)} className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-white font-mono flex-grow outline-none focus:border-slate-700" disabled={isBinding} />
                </div>
              )}
              {activeMode === 'route' && (
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-amber-400 font-mono">/users/</span>
                  <input type="text" value={routeId} onChange={e => setRouteId(e.target.value)} className="bg-slate-900 border border-slate-800 rounded px-2 py-1 text-xs text-white font-mono flex-grow outline-none focus:border-slate-700" disabled={isBinding} />
                </div>
              )}
            </div>

            <button onClick={handleBind} disabled={isBinding} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 disabled:opacity-40 transition cursor-pointer">
              {isBinding ? '📝 Translating...' : 'Send Request'}
            </button>
            <button onClick={handleReset} className="w-full py-1.5 bg-slate-900 border border-slate-800 text-slate-400 font-bold text-[10px] rounded-lg hover:border-slate-700 transition cursor-pointer">
              Reset
            </button>
          </div>
        </div>

        {/* Translation Visualization */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2">
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">📝 Order Translator (Model Binder)</h4>

          {/* Translation Flow */}
          <div className="space-y-4">
            {/* Customer Language */}
            <div className={`p-4 rounded-lg border transition-all duration-500 ${
              bindingResult || isBinding ? `${currentMode.borderColor} ${currentMode.bgColor}` : 'border-slate-900 bg-slate-950/40'
            }`}>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">📋 Customer Order (Raw HTTP Data)</div>
              {bindingResult ? (
                <div className="font-mono text-xs text-slate-300">
                  <span className={`font-bold ${currentMode.color}`}>{currentMode.method}</span>{' '}
                  <span className="text-slate-400">{currentMode.path}</span>
                  {activeMode === 'json' && (
                    <pre className="text-[11px] text-slate-400 mt-2 whitespace-pre-wrap">{bindingResult.success ? bindingResult.raw : `{ "name":"${jsonName}"${jsonAge ? `, "age":${jsonAge}` : ''} }`}</pre>
                  )}
                </div>
              ) : (
                <div className="text-[10px] text-slate-600 italic">Waiting for request...</div>
              )}
            </div>

            {/* Arrow */}
            <div className="flex justify-center">
              <div className={`text-lg transition-all duration-300 ${isBinding ? 'text-amber-400 animate-bounce' : bindingResult ? 'text-emerald-400' : 'text-slate-800'}`}>
                {isBinding ? '⏳' : '▼'}
              </div>
            </div>

            {/* Model Binder */}
            <div className={`p-4 rounded-lg border transition-all duration-500 ${
              isBinding ? 'border-amber-500/40 bg-amber-950/20 animate-pulse' : bindingResult ? (bindingResult.success ? 'border-emerald-500/30 bg-emerald-950/20' : 'border-red-500/30 bg-red-950/20') : 'border-slate-900 bg-slate-950/40'
            }`}>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">📝 Model Binder</div>
              {isBinding && <div className="text-amber-400 text-xs animate-pulse">Translating customer order to chef language...</div>}
              {bindingResult && !isBinding && (
                bindingResult.success ? (
                  <div className="text-emerald-400 text-xs font-bold">✅ Translation successful! Source: {bindingResult.source}</div>
                ) : (
                  <div className="space-y-1">
                    <div className="text-red-400 text-xs font-bold">⚠️ Validation Errors (ModelState.IsValid = false)</div>
                    {bindingResult.errors.map((err, i) => (
                      <div key={i} className="text-red-400/80 text-[10px] pl-2">❌ {err}</div>
                    ))}
                    <div className="text-[10px] text-slate-500 italic mt-1">No crash! Controller handles validation gracefully.</div>
                  </div>
                )
              )}
              {!isBinding && !bindingResult && <div className="text-slate-600 text-[10px] italic">Idle — waiting for data to translate.</div>}
            </div>

            {/* Arrow */}
            <div className="flex justify-center">
              <div className={`text-lg transition-all duration-300 ${bindingResult?.success ? 'text-emerald-400' : 'text-slate-800'}`}>▼</div>
            </div>

            {/* Chef Language */}
            <div className={`p-4 rounded-lg border transition-all duration-500 ${
              bindingResult?.success ? 'border-emerald-500/30 bg-emerald-950/20' : 'border-slate-900 bg-slate-950/40'
            }`}>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2">👨‍🍳 Chef Friendly Slip (C# Object)</div>
              {bindingResult?.success ? (
                <div className="font-mono text-xs space-y-1">
                  <div className="text-emerald-400 font-bold">{bindingResult.type} object</div>
                  {Object.entries(bindingResult.csharpObj).map(([key, val]) => (
                    <div key={key} className="text-slate-300 pl-2">
                      <span className="text-sky-400">{key}</span> = <span className="text-amber-400">{typeof val === 'string' ? `"${val}"` : val}</span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-slate-600 text-[10px] italic">
                  {bindingResult && !bindingResult.success ? 'Object not created due to validation errors.' : 'Waiting for translation...'}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Console Logs */}
      <div className="bg-[#0B0F19] border border-border rounded-xl p-5">
        <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-3">Model Binding Console</h4>
        <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[11px] max-h-[200px] overflow-y-auto space-y-0.5">
          {logs.map((logStr, idx) => {
            const isError = logStr.includes('❌') || logStr.includes('⚠️');
            const isSuccess = logStr.includes('✅') || logStr.includes('👨‍🍳');
            const isForward = logStr.includes('➡️');
            return (
              <div key={idx} className={isError ? 'text-red-400' : isSuccess ? 'text-emerald-400' : isForward ? 'text-sky-400' : 'text-amber-400'}>
                {logStr}
              </div>
            );
          })}
          {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Send a request to see model binding in action.</span>}
        </div>
        <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
          <Info className="h-3.5 w-3.5 text-accent shrink-0" />
          <span>{log}</span>
        </div>
      </div>
    </div>
  );
}

// 62. ASP.NET Core Controllers Demo (Episode 62)
function AspNetControllerDemo() {
  const [architecture, setArchitecture] = useState('thin'); // 'fat' or 'thin'
  const [activeStep, setActiveStep] = useState(-1); // -1 = idle
  const [isSimulating, setIsSimulating] = useState(false);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Select an architecture style and click "Simulate Request" to analyze Controller behaviour.');

  const stepsFat = [
    { name: '📱 Browser Request', desc: 'POST /users request sent with JSON payload.' },
    { name: '👨‍🍳 Fat Controller (All-in-one)', desc: 'Controller opens SQL connection, writes INSERT query, parses JSON, and handles calculations.' },
    { name: '💾 Database', desc: 'SQL command runs directly from Controller. Return response.' }
  ];

  const stepsThin = [
    { name: '📱 Browser Request', desc: 'POST /users request sent.' },
    { name: '👨‍🍳 Thin Controller', desc: 'Receives request, delegates instantly to UserService.' },
    { name: '🥘 UserService', desc: 'Executes validations, applies business rules, and computes values.' },
    { name: '📦 UserRepository', desc: 'Retrieves store parameters and runs db operations.' },
    { name: '💾 Database', desc: 'Data persisted successfully.' }
  ];

  const currentSteps = architecture === 'fat' ? stepsFat : stepsThin;

  const handleSimulate = () => {
    setIsSimulating(true);
    setActiveStep(0);
    setLogs([]);
    const firstStep = currentSteps[0];
    setLog(`Simulating: ${firstStep.name}`);
    setLogs([`➡️ Request initiated: ${firstStep.desc}`]);
  };

  useEffect(() => {
    if (activeStep === -1 || !isSimulating) return;

    const timer = setTimeout(() => {
      const nextStep = activeStep + 1;
      if (nextStep >= currentSteps.length) {
        setIsSimulating(false);
        if (architecture === 'fat') {
          setLog('⚠️ Simulation finished. Controller worked but it is bloated and violates Separation of Concerns.');
          setLogs(prev => [...prev, '⚠️ WARNING: SQL queries & business rules inside Controller. Hard to test, maintain, or reuse.']);
        } else {
          setLog('✅ Simulation finished. Controller remained thin and clean by delegating all tasks.');
          setLogs(prev => [...prev, '✅ SUCCESS: Controller only coordinates. Perfect Separation of Concerns!']);
        }
      } else {
        setActiveStep(nextStep);
        const stepDetails = currentSteps[nextStep];
        setLog(`Active: ${stepDetails.name}`);
        setLogs(prev => [...prev, `➡️ ${stepDetails.name}: ${stepDetails.desc}`]);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [activeStep, isSimulating, architecture, currentSteps]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsSimulating(false);
    setLogs([]);
    setLog('Simulator reset. Select architecture and run again.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Settings Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Controller Settings</h4>

            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Choose Architecture</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setArchitecture('fat'); handleReset(); }}
                  disabled={isSimulating}
                  className={`py-2 text-xs font-bold rounded-lg border transition cursor-pointer ${
                    architecture === 'fat'
                      ? 'bg-red-950/30 border-red-500/40 text-red-400'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  🏨 Fat Controller
                </button>
                <button
                  onClick={() => { setArchitecture('thin'); handleReset(); }}
                  disabled={isSimulating}
                  className={`py-2 text-xs font-bold rounded-lg border transition cursor-pointer ${
                    architecture === 'thin'
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-450'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  ⚡ Thin Controller
                </button>
              </div>
            </div>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 space-y-1">
              <span className="text-[10px] text-slate-500 font-bold uppercase">Code Preview</span>
              <pre className="text-[10px] text-slate-400 font-mono overflow-x-auto whitespace-pre">
                {architecture === 'fat' ? (
                  `[HttpPost]\npublic IActionResult Create(UserDto dto)\n{\n    // ❌ Direct DB & Logic\n    using var conn = new SqlConnection(...);\n    conn.Execute("INSERT INTO Users...");\n    CalculateTax(dto);\n    return Ok();\n}`
                ) : (
                  `[HttpPost]\npublic IActionResult Create(UserDto dto)\n{\n    // ✅ Delegates to Service\n    _userService.Create(dto);\n    return Ok();\n}`
                )}
              </pre>
            </div>

            <button
              onClick={handleSimulate}
              disabled={isSimulating}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Simulate Request
            </button>
          </div>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 text-xs min-h-[80px] flex items-center justify-center mt-3">
            <span className="text-slate-400 text-[10px] leading-relaxed text-center">
              {architecture === 'fat'
                ? 'Fat Controller does routing, validation, business calculations, SQL queries, and DB persistence all in one place.'
                : 'Thin Controller coordinates only: receives HTTP Request, calls Service, and returns HTTP Response.'}
            </span>
          </div>
        </div>

        {/* Visualizer */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Request Execution Flow</h4>
            <div className="space-y-3">
              {currentSteps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx;
                return (
                  <div key={idx}>
                    <div className={`p-3 rounded-lg border transition-all duration-350 flex items-center justify-between ${
                      isActive
                        ? 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20'
                        : isPassed
                          ? 'border-slate-800 bg-slate-900/20 opacity-60'
                          : 'border-slate-900 bg-slate-950/20'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isActive ? 'bg-primary text-slate-950' : isPassed ? 'bg-slate-800 text-slate-500' : 'bg-slate-900 text-slate-650'
                        }`}>
                          {idx + 1}
                        </span>
                        <div>
                          <div className={`text-xs font-bold ${isActive ? 'text-primary' : 'text-slate-400'}`}>{step.name}</div>
                          <div className="text-[10px] text-slate-500">{step.desc}</div>
                        </div>
                      </div>
                      {isActive && (
                        <span className="text-[9px] font-mono font-bold text-primary animate-pulse">EXECUTING</span>
                      )}
                    </div>
                    {idx < currentSteps.length - 1 && (
                      <div className="flex justify-center my-0.5">
                        <span className={`text-[10px] ${isActive ? 'text-primary animate-pulse' : 'text-slate-800'}`}>▼</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Console logs */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[11px] max-h-[150px] overflow-y-auto mt-4">
            {logs.map((logStr, i) => (
              <div key={i} className={logStr.includes('WARNING') ? 'text-red-400' : logStr.includes('SUCCESS') ? 'text-emerald-400' : 'text-sky-400'}>
                {logStr}
              </div>
            ))}
            {logs.length === 0 && <span className="text-slate-700 italic">No activity logs. Start the simulator.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 63. ASP.NET Core Service Layer Demo (Episode 63)
function AspNetServiceDemo() {
  const [activeStep, setActiveStep] = useState(-1);
  const [orderItem, setOrderItem] = useState('Chicken Biryani');
  const [quantity, setQuantity] = useState('2');
  const [couponCode, setCouponCode] = useState('CK50');
  const [isProcessing, setIsProcessing] = useState(false);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Fill out order details and click "Submit Order" to route through the Service Layer.');

  const serviceSteps = [
    { title: '📱 Client', role: 'Browser Request', icon: '📱', color: 'text-purple-400', descTe: 'Customer Order request ni initiate chesadu.', descEn: 'Customer initiates the order request.' },
    { title: '👨‍🍳 Controller', role: 'Order Coordinator', icon: '👨‍🍳', color: 'text-sky-400', descTe: 'Head Chef Order object ni validation check chesi Service Layer ki assign chesthadu.', descEn: 'Head Chef validates order object parameters and delegates to Service Layer.' },
    { title: '🥘 Service', role: 'Business Logic Hub', icon: '🥘', color: 'text-amber-400', descTe: 'Stock check, Coupons calculation, and GST calculation parallel ga handle chesthundi.', descEn: 'Performs stock checks, discount code calculations, and GST calculations.' },
    { title: '📦 Repository', role: 'Warehouse Store Room', icon: '📦', color: 'text-pink-400', descTe: 'Ingredients Database records save chesthundi - actual direct SQL queries separation.', descEn: 'Queries repository wrapper to check raw ingredients and save database records.' },
    { title: '💾 Database', descTe: 'Data table update valid schema match record successful.', descEn: 'Successfully inserts order entry record to Database.', icon: '💾', color: 'text-emerald-450' }
  ];

  const handleStartOrder = () => {
    setIsProcessing(true);
    setActiveStep(0);
    setLogs([`📱 Client: Placing order for ${quantity}x ${orderItem} with coupon "${couponCode}"`]);
    setLog('Simulator started: Request flowing through layered design...');
  };

  useEffect(() => {
    if (activeStep === -1 || !isProcessing) return;

    const timer = setTimeout(() => {
      const nextStep = activeStep + 1;
      if (nextStep >= serviceSteps.length) {
        setIsProcessing(false);
        setLog('Order processed successfully by the Service Layer!');
        setLogs(prev => [...prev, '✅ 200 OK - Order Saved. Biryani delivered successfully to customer!']);
      } else {
        setActiveStep(nextStep);
        const step = serviceSteps[nextStep];
        setLog(`Active Layer: ${step.title} (${step.role || 'Storage'})`);

        let stepLog = `➡️ ${step.title}: ${step.descEn}`;
        if (step.title === '🥘 Service') {
          const discountVal = couponCode === 'CK50' ? '50% discount' : 'No discount';
          stepLog = `🥘 OrderService: [Stock Check: OK] -> [Discount Calculation: ${discountVal}] -> [GST 18%: Added]`;
        } else if (step.title === '📦 Repository') {
          stepLog = `📦 OrderRepository: Executing INSERT INTO Orders schema for item "${orderItem}"`;
        }

        setLogs(prev => [...prev, stepLog]);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [activeStep, isProcessing, orderItem, quantity, couponCode]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsProcessing(false);
    setLogs([]);
    setLog('Simulator reset. Modify order parameters to try again.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Order form */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Restaurant Order Input</h4>
            
            <div className="space-y-3 bg-slate-950 p-4 rounded-lg border border-slate-800">
              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 font-bold uppercase">Select Dish</label>
                <select
                  value={orderItem}
                  onChange={(e) => setOrderItem(e.target.value)}
                  disabled={isProcessing}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded p-1.5 outline-none focus:border-slate-700 cursor-pointer"
                >
                  <option value="Chicken Biryani">🍗 Chicken Biryani</option>
                  <option value="Double Cheese Burger">🍔 Cheese Burger</option>
                  <option value="Paneer Noodles">🍜 Paneer Noodles</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 font-bold uppercase">Quantity</label>
                <input
                  type="number"
                  min="1"
                  max="10"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  disabled={isProcessing}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded p-1.5 outline-none focus:border-slate-700 font-mono"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] text-slate-500 font-bold uppercase">Coupon Code</label>
                <input
                  type="text"
                  value={couponCode}
                  onChange={(e) => setCouponCode(e.target.value)}
                  disabled={isProcessing}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded p-1.5 outline-none focus:border-slate-700 font-mono uppercase"
                  placeholder="CK50"
                />
              </div>
            </div>

            <button
              onClick={handleStartOrder}
              disabled={isProcessing || !quantity}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              {isProcessing ? '🍳 Preparing order...' : 'Place Order'}
            </button>
            <button
              onClick={handleReset}
              className="w-full py-1.5 bg-slate-900 border border-slate-800 text-slate-400 font-bold text-[10px] rounded-lg hover:border-slate-700 transition cursor-pointer"
            >
              Reset Simulator
            </button>
          </div>
          
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 text-xs min-h-[85px] mt-4 flex items-center">
            {activeStep !== -1 && activeStep < serviceSteps.length ? (
              <div className="space-y-1 w-full">
                <div className="flex justify-between items-center border-b border-slate-900 pb-1 mb-1">
                  <span className="text-[10px] font-bold text-primary">LAYER INFO</span>
                  <span className="text-[9px] text-slate-500 font-bold font-mono">Step {activeStep+1}/5</span>
                </div>
                <p className="text-emerald-450 text-[10px] italic leading-snug">
                  {serviceSteps[activeStep].descTe}
                </p>
              </div>
            ) : (
              <span className="text-slate-500 text-[10px] italic text-center w-full">Waiting to process order...</span>
            )}
          </div>
        </div>

        {/* Visualizer pipeline */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Master Kitchen Pipeline</h4>
            <div className="space-y-3">
              {serviceSteps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx;
                return (
                  <div key={idx}>
                    <div className={`p-3 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20'
                        : isPassed
                          ? 'border-slate-850 bg-slate-900/20 opacity-60'
                          : 'border-slate-900 bg-slate-950/20'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{step.icon}</span>
                        <div>
                          <div className={`text-xs font-bold ${isActive ? step.color : 'text-slate-400'}`}>{step.title}</div>
                          <div className="text-[10px] text-slate-500">{step.role || 'Persistence Layer'}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {isActive && (
                          <span className={`text-[9px] font-bold ${step.color} animate-pulse`}>🍳 COOKING...</span>
                        )}
                        {isPassed && (
                          <span className="text-[9px] text-slate-650">✓ READY</span>
                        )}
                      </div>
                    </div>
                    {idx < serviceSteps.length - 1 && (
                      <div className="flex justify-center my-0.5">
                        <span className={`text-[10px] ${isActive ? 'text-primary' : 'text-slate-800'}`}>▼</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Console Output */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[11px] max-h-[140px] overflow-y-auto mt-4 space-y-0.5">
            {logs.map((logStr, i) => {
              const isSuccess = logStr.includes('✅') || logStr.includes('OrderService') || logStr.includes('Client');
              return (
                <div key={i} className={isSuccess ? 'text-emerald-450' : 'text-sky-400'}>
                  {logStr}
                </div>
              );
            })}
            {logs.length === 0 && <span className="text-slate-700 italic">No active cooking log. Place an order to start.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 64. ASP.NET Core Repository Pattern Demo (Episode 64)
function AspNetRepositoryDemo() {
  const [dbTech, setDbTech] = useState('sql'); // 'sql' or 'mongo'
  const [activeStep, setActiveStep] = useState(-1); // -1 = idle
  const [isFetching, setIsFetching] = useState(false);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Select a Database technology (SQL vs Mongo) and click "Fetch Data" to watch the Repository handle the translation.');

  const steps = [
    { title: '🥘 Service (Kitchen)', desc: 'Asks Store Manager: "I need User data". Service doesn\'t know SQL or MongoDB.' },
    { title: '📦 Repository (Store Manager)', desc: 'Decides how to fetch based on selected warehouse.' },
    { title: '🏬 Database (Warehouse)', desc: 'Selected warehouse receives matching native query and returns raw data.' },
    { title: '🥬 Data (Ingredients)', desc: 'Repository maps raw DB rows/documents into strongly-typed C# objects and delivers to Service.' }
  ];

  const handleFetch = () => {
    setIsFetching(true);
    setActiveStep(0);
    setLogs([`🥘 Service: Calling _repository.GetAll() to fetch data...`]);
    setLog('Fetching data from the Repository...');
  };

  useEffect(() => {
    if (activeStep === -1 || !isFetching) return;

    const timer = setTimeout(() => {
      const nextStep = activeStep + 1;
      if (nextStep >= steps.length) {
        setIsFetching(false);
        setLog('✅ Data fetched successfully! Service layer code remained 100% unchanged.');
        setLogs(prev => [...prev, '✅ Success: Strongly-typed C# User objects returned to Service layer.']);
      } else {
        setActiveStep(nextStep);
        const step = steps[nextStep];
        setLog(`Active: ${step.title}`);

        let stepLog = `➡️ ${step.title}: ${step.desc}`;
        if (step.title === '📦 Repository (Store Manager)') {
          stepLog = dbTech === 'sql'
            ? `📦 Repository: translating to Entity Framework Context ➔ _context.Users.ToList()`
            : `📦 Repository: translating to MongoDB Driver Context ➔ _mongoCollection.Find().ToList()`;
        } else if (step.title === '🏬 Database (Warehouse)') {
          stepLog = dbTech === 'sql'
            ? `🏬 Database (SQL Server): Executing native SQL query: "SELECT * FROM Users"`
            : `🏬 Database (MongoDB): Executing native BSON query: "{ find: 'users' }"`;
        }

        setLogs(prev => [...prev, stepLog]);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [activeStep, isFetching, dbTech]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsFetching(false);
    setLogs([]);
    setLog('Simulator reset. Switch Database and test again.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Settings Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Repository Settings</h4>

            <div className="space-y-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Select Database Technology</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setDbTech('sql'); handleReset(); }}
                  disabled={isFetching}
                  className={`py-2 text-xs font-bold rounded-lg border transition cursor-pointer ${
                    dbTech === 'sql'
                      ? 'bg-sky-950/30 border-sky-500/40 text-sky-400'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  🌐 SQL Server Database
                </button>
                <button
                  onClick={() => { setDbTech('mongo'); handleReset(); }}
                  disabled={isFetching}
                  className={`py-2 text-xs font-bold rounded-lg border transition cursor-pointer ${
                    dbTech === 'mongo'
                      ? 'bg-amber-950/30 border-amber-500/40 text-amber-400'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  🍃 MongoDB Database
                </button>
              </div>
            </div>

            {/* Code Previews */}
            <div className="space-y-2">
              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 space-y-1">
                <span className="text-[9px] text-slate-550 font-bold uppercase block">Service Code (Always Unchanged)</span>
                <code className="text-[9px] text-emerald-450 font-mono block">
                  return _repository.GetAll();
                </code>
              </div>

              <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 space-y-1">
                <span className="text-[9px] text-slate-550 font-bold uppercase block">Repository Query (Changes Internally)</span>
                <code className="text-[9px] text-slate-400 font-mono block whitespace-pre">
                  {dbTech === 'sql'
                    ? `public IEnumerable<User> GetAll()\n{\n    return _context.Users.ToList();\n}`
                    : `public IEnumerable<User> GetAll()\n{\n    return _collection.Find(_ => true).ToList();\n}`}
                </code>
              </div>
            </div>

            <button
              onClick={handleFetch}
              disabled={isFetching}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Fetch Data
            </button>
          </div>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 text-xs min-h-[85px] mt-4 flex items-center">
            <span className="text-slate-450 text-[10px] leading-relaxed text-center w-full">
              {dbTech === 'sql'
                ? 'SQL Server query fetches data using Entity Framework context. Results mapped from relational SQL rows.'
                : 'MongoDB query fetches data using Mongo Driver. Results mapped from BSON/JSON document models.'}
            </span>
          </div>
        </div>

        {/* Visualizer Flow */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Store Manager Flow Diagram</h4>
            <div className="space-y-3">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx;

                let icon = '🥘';
                let color = 'text-primary';
                if (idx === 1) { icon = '📦'; color = 'text-amber-450'; }
                else if (idx === 2) { icon = '🏬'; color = 'text-sky-400'; }
                else if (idx === 3) { icon = '🥬'; color = 'text-emerald-450'; }

                return (
                  <div key={idx}>
                    <div className={`p-3 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20'
                        : isPassed
                          ? 'border-slate-850 bg-slate-900/20 opacity-60'
                          : 'border-slate-900 bg-slate-950/20'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{icon}</span>
                        <div>
                          <div className={`text-xs font-bold ${isActive ? color : 'text-slate-400'}`}>{step.title}</div>
                          <div className="text-[10px] text-slate-500">
                            {idx === 1 && isActive
                              ? (dbTech === 'sql' ? 'SqlUserRepository matching SqlServer context' : 'MongoUserRepository matching MongoDb collection')
                              : step.desc}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {isActive && (
                          <span className={`text-[9px] font-bold ${color} animate-pulse`}>🔄 RUNNING</span>
                        )}
                        {isPassed && (
                          <span className="text-[9px] text-slate-650 font-bold">✓ DONE</span>
                        )}
                      </div>
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="flex justify-center my-0.5">
                        <span className={`text-[10px] ${isActive ? 'text-primary' : 'text-slate-800'}`}>▼</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Console Output */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[11px] max-h-[140px] overflow-y-auto mt-4 space-y-0.5">
            {logs.map((logStr, i) => (
              <div key={i} className={logStr.includes('✅') || logStr.includes('Service') ? 'text-emerald-450' : 'text-sky-400'}>
                {logStr}
              </div>
            ))}
            {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Click "Fetch Data" to run.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 65. ASP.NET Core Entity Framework Core Demo (Episode 65)
const EF_OPERATIONS = [
  { id: 'find', label: 'Find by ID', code: '_context.Users.Find(1);', sql: 'SELECT * FROM Users WHERE Id = 1;', desc: 'Fetches a single user record by its primary key.' },
  { id: 'query', label: 'Filter Query', code: '_context.Users.Where(u => u.Age > 18).ToList();', sql: 'SELECT * FROM Users WHERE Age > 18;', desc: 'Queries users table filtering by Age column.' },
  { id: 'insert', label: 'Add (Insert)', code: '_context.Users.Add(user);\n_context.SaveChanges();', sql: 'INSERT INTO Users (Name, Age) VALUES (\'Venkat\', 25);', desc: 'Adds a new row to the database table.' },
  { id: 'update', label: 'Update', code: 'user.Name = "Venkat";\n_context.SaveChanges();', sql: 'UPDATE Users SET Name = \'Venkat\' WHERE Id = 1;', desc: 'Change Tracker detects modification and generates UPDATE SQL.' },
  { id: 'delete', label: 'Delete', code: '_context.Users.Remove(user);\n_context.SaveChanges();', sql: 'DELETE FROM Users WHERE Id = 1;', desc: 'Removes the matched entity row from the table.' },
];

function AspNetEfCoreDemo() {
  const [activeOp, setActiveOp] = useState('query');
  const [activeStep, setActiveStep] = useState(-1);
  const [isTranslating, setIsTranslating] = useState(false);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Select an EF Core operation and click "Translate C# to SQL" to watch the ORM translation.');

  const op = EF_OPERATIONS.find(o => o.id === activeOp);

  const steps = [
    { title: '💻 C# LINQ Expression', desc: 'Developer writes clean C# code without SQL.' },
    { title: '🧑‍💼 EF Core ORM Translator', desc: 'Translates expression trees / Change Tracker states into SQL syntax.' },
    { title: '🏬 Database Warehouse', desc: 'Database engine runs the native SQL statement.' },
    { title: '🥬 Mapped C# Entities', desc: 'EF Core maps relational rows back to C# User objects.' }
  ];

  const handleTranslate = () => {
    setIsTranslating(true);
    setActiveStep(0);
    setLogs([`💻 C# Code: Executing EF Core command:\n${op.code}`]);
    setLog('EF Core analyzing LINQ expression tree...');
  };

  useEffect(() => {
    if (activeStep === -1 || !isTranslating) return;

    const timer = setTimeout(() => {
      const nextStep = activeStep + 1;
      if (nextStep >= steps.length) {
        setIsTranslating(false);
        setLog('✅ C# completely translated to native SQL and result mapped back!');
        setLogs(prev => [...prev, '✅ Success: Data successfully converted and returned as C# objects.']);
      } else {
        setActiveStep(nextStep);
        const step = steps[nextStep];
        setLog(`Active: ${step.title}`);

        let stepLog = `➡️ ${step.title}: ${step.desc}`;
        if (step.title === '🧑‍💼 EF Core ORM Translator') {
          stepLog = activeOp === 'update'
            ? `🧑‍💼 EF Core: Change Tracker detected (Name: "Old" ➔ "Venkat"). Generating UPDATE statement.`
            : `🧑‍💼 EF Core: Generated SQL statement:\n   ${op.sql}`;
        } else if (step.title === '🏬 Database Warehouse') {
          stepLog = `🏬 SQL Database: Executed query ➔ ${op.sql}`;
        }

        setLogs(prev => [...prev, stepLog]);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [activeStep, isTranslating, activeOp]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsTranslating(false);
    setLogs([]);
    setLog('Simulator reset. Select an operation to try again.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Operations Selector */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">EF Core Actions</h4>

            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Select Operation</span>
              <div className="flex flex-col gap-1.5">
                {EF_OPERATIONS.map(item => (
                  <button
                    key={item.id}
                    onClick={() => { setActiveOp(item.id); handleReset(); }}
                    disabled={isTranslating}
                    className={`text-left px-3 py-2 text-xs font-bold rounded-lg border transition cursor-pointer ${
                      activeOp === item.id
                        ? 'bg-primary/20 border-primary text-primary'
                        : 'border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleTranslate}
              disabled={isTranslating}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Translate C# to SQL
            </button>
          </div>

          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 text-xs min-h-[75px] mt-4 flex items-center">
            <span className="text-slate-450 text-[10px] leading-relaxed text-center w-full">
              {op.desc}
            </span>
          </div>
        </div>

        {/* Visualizer Flow */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Translator Process Flow</h4>
            <div className="space-y-3">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx;

                let icon = '💻';
                let color = 'text-primary';
                if (idx === 1) { icon = '🧑‍💼'; color = 'text-amber-450'; }
                else if (idx === 2) { icon = '🏬'; color = 'text-sky-400'; }
                else if (idx === 3) { icon = '🥬'; color = 'text-emerald-450'; }

                return (
                  <div key={idx}>
                    <div className={`p-3 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20'
                        : isPassed
                          ? 'border-slate-850 bg-slate-900/20 opacity-60'
                          : 'border-slate-900 bg-slate-950/20'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{icon}</span>
                        <div>
                          <div className={`text-xs font-bold ${isActive ? color : 'text-slate-400'}`}>{step.title}</div>
                          <div className="text-[10px] text-slate-500">
                            {idx === 1 && isActive
                              ? `Translating: ${op.label}`
                              : step.desc}
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        {isActive && (
                          <span className={`text-[9px] font-bold ${color} animate-pulse`}>🔄 TRANSLATING</span>
                        )}
                        {isPassed && (
                          <span className="text-[9px] text-slate-650 font-bold">✓ DONE</span>
                        )}
                      </div>
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="flex justify-center my-0.5">
                        <span className={`text-[10px] ${isActive ? 'text-primary' : 'text-slate-800'}`}>▼</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Console logs */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[10px] max-h-[140px] overflow-y-auto mt-4 whitespace-pre-wrap space-y-0.5">
            {logs.map((logStr, i) => (
              <div key={i} className={logStr.includes('✅') || logStr.includes('C# Code') ? 'text-emerald-450' : 'text-sky-400'}>
                {logStr}
              </div>
            ))}
            {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Click button to translate queries.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 66. ASP.NET Core Filters Demo (Episode 66)
function AspNetFiltersDemo() {
  const [role, setRole] = useState('user'); // 'admin', 'user', 'guest'
  const [dish, setDish] = useState('burger'); // 'burger', 'peanuts'
  const [authFilterEnabled, setAuthFilterEnabled] = useState(true);
  const [actionFilterEnabled, setActionFilterEnabled] = useState(true);
  const [exceptionFilterEnabled, setExceptionFilterEnabled] = useState(true);

  const [activeStep, setActiveStep] = useState(-1); // -1 = idle
  const [isSimulating, setIsSimulating] = useState(false);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Configure filter toggles and click "Order Food" to inspect request filtering.');

  const filterSteps = [
    { id: 'auth', title: '🟢 Authorization Filter', desc: 'Checks user role and access permissions before routing.' },
    { id: 'pre-action', title: '🟡 Action Filter (Before)', desc: 'Inspects raw plate order details and checks allergies.' },
    { id: 'controller', title: '👨‍🍳 Controller (Chef)', desc: 'Chef prepares the food (executes Action method).' },
    { id: 'post-action', title: '🟡 Action Filter (After)', desc: 'Verifies final plate presentation, cleanliness, and garnishing.' },
    { id: 'exception', title: '🟣 Exception Filter', desc: 'Catches unhandled cooking crashes and returns clean errors.' }
  ];

  const handleSimulate = () => {
    setIsSimulating(true);
    setActiveStep(0);
    setLogs([`📱 Browser: Sending order for ${dish === 'burger' ? '🍔 Burger' : '🥜 Peanuts Salad'} (Role: ${role.toUpperCase()})`]);
    setLog('Simulator started: Request passing through filters...');
  };

  useEffect(() => {
    if (activeStep === -1 || !isSimulating) return;

    const timer = setTimeout(() => {
      let nextStep = activeStep + 1;
      const currentStepId = filterSteps[activeStep].id;

      // 1. Authorization Filter Evaluation
      if (currentStepId === 'auth') {
        if (authFilterEnabled && role === 'guest') {
          setIsSimulating(false);
          setLog('❌ Request Rejected! Authorization Filter blocked the guest.');
          setLogs(prev => [...prev, '🛡️ Authorization Filter: [FAILED] - Guest role is not authorized.', '🚫 401 Unauthorized - Request short-circuited before reaching Controller.']);
          return;
        } else {
          setLogs(prev => [...prev, '🛡️ Authorization Filter: [PASSED] - Valid permissions.']);
        }
      }

      // 2. Pre-Action Filter Evaluation
      if (currentStepId === 'pre-action') {
        if (actionFilterEnabled && dish === 'peanuts' && role === 'user') {
          setIsSimulating(false);
          setLog('❌ Request Rejected! Action Filter detected Peanut allergy.');
          setLogs(prev => [...prev, '🧹 Action Filter (Before): [FAILED] - Allergy Alert! Customer requested no peanuts.', '🚫 400 Bad Request - Request short-circuited before cooking.']);
          return;
        } else {
          setLogs(prev => [...prev, '🧹 Action Filter (Before): [PASSED] - Plate specs checked.']);
        }
      }

      // 3. Controller Execution Evaluation (Chef)
      if (currentStepId === 'controller') {
        if (dish === 'peanuts') {
          // Chef throws allergy crash
          if (exceptionFilterEnabled) {
            setActiveStep(4); // Jump to Exception Filter
            setLogs(prev => [...prev, '💥 Controller (Chef): CRASH! Kitchen ran out of premium salad ingredients!', '🟣 Exception Filter: [TRIGGERED] - Intercepted unhandled exception from Controller.']);
            setLog('💥 Exception detected! Exception Filter handling error...');
            return;
          } else {
            setIsSimulating(false);
            setLog('❌ App Crashed! No Exception Filter to handle the error.');
            setLogs(prev => [...prev, '💥 Controller (Chef): CRASH! Kitchen ran out of premium salad ingredients!', '🚨 HTTP 500 - Server Hard Crash (No Exception Filter registered!)']);
            return;
          }
        } else {
          setLogs(prev => [...prev, '👨‍🍳 Controller (Chef): Cooking completed. Delicious Burger ready.']);
        }
      }

      // 4. Post-Action Filter Evaluation
      if (currentStepId === 'post-action') {
        setLogs(prev => [...prev, '🧹 Action Filter (After): [PASSED] - Plate cleanliness & garnishing verified.']);
      }

      // Complete validation
      if (nextStep >= filterSteps.length || (currentStepId === 'exception')) {
        setIsSimulating(false);
        if (activeStep === 4 && exceptionFilterEnabled) {
          setLog('✅ Exception Filter safely handled the crash. Clean response returned.');
          setLogs(prev => [...prev, '✅ 500 Internal Server Error (Custom Error Page returned safely).']);
        } else {
          setLog('✅ Success! Request inspected and served successfully.');
          setLogs(prev => [...prev, '✅ 200 OK - Food delivered to customer plate.']);
        }
      } else {
        setActiveStep(nextStep);
        setLog(`Active: ${filterSteps[nextStep].title}`);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [activeStep, isSimulating, role, dish, authFilterEnabled, actionFilterEnabled, exceptionFilterEnabled]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsSimulating(false);
    setLogs([]);
    setLog('Simulator reset. Configure filters and place order.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Settings Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Quality Inspection Settings</h4>

            {/* Inputs */}
            <div className="space-y-3 bg-slate-950 p-3 rounded-lg border border-slate-800">
              <div className="space-y-1">
                <label className="text-[9px] text-slate-500 font-bold uppercase">Customer Role</label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  disabled={isSimulating}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded p-1 outline-none cursor-pointer"
                >
                  <option value="admin">👑 VIP Admin Customer</option>
                  <option value="user">Registered User Member</option>
                  <option value="guest">🚪 Unauthenticated Guest</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] text-slate-500 font-bold uppercase">Select Dish</label>
                <select
                  value={dish}
                  onChange={(e) => setDish(e.target.value)}
                  disabled={isSimulating}
                  className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded p-1 outline-none cursor-pointer"
                >
                  <option value="burger">🍔 Delicious Burger</option>
                  <option value="peanuts">🥜 Peanuts Salad (Allergy Risk)</option>
                </select>
              </div>
            </div>

            {/* Toggles */}
            <div className="space-y-2 bg-slate-950 p-3 rounded-lg border border-slate-800">
              <span className="text-[9px] text-slate-500 font-bold uppercase block mb-1">Registered Filters</span>
              
              <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer">
                <span>🟢 Authorization Filter</span>
                <input
                  type="checkbox"
                  checked={authFilterEnabled}
                  onChange={(e) => setAuthFilterEnabled(e.target.checked)}
                  disabled={isSimulating}
                  className="rounded bg-slate-900 border-slate-800 text-primary cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer">
                <span>🟡 Action Filter (Allergy Check)</span>
                <input
                  type="checkbox"
                  checked={actionFilterEnabled}
                  onChange={(e) => setActionFilterEnabled(e.target.checked)}
                  disabled={isSimulating}
                  className="rounded bg-slate-900 border-slate-800 text-primary cursor-pointer"
                />
              </label>

              <label className="flex items-center justify-between text-xs text-slate-300 cursor-pointer">
                <span>🟣 Exception Filter</span>
                <input
                  type="checkbox"
                  checked={exceptionFilterEnabled}
                  onChange={(e) => setExceptionFilterEnabled(e.target.checked)}
                  disabled={isSimulating}
                  className="rounded bg-slate-900 border-slate-800 text-primary cursor-pointer"
                />
              </label>
            </div>

            <button
              onClick={handleSimulate}
              disabled={isSimulating}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Order Food
            </button>
            <button
              onClick={handleReset}
              className="w-full py-1 bg-slate-900 border border-slate-800 text-slate-400 font-bold text-[10px] rounded-lg hover:border-slate-700 transition cursor-pointer"
            >
              Reset Simulator
            </button>
          </div>
        </div>

        {/* Visualizer Flow */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Inspection Pipeline</h4>
            <div className="space-y-2">
              {filterSteps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx && activeStep !== -1;
                const isFailed = !isSimulating && activeStep === idx && activeStep !== -1;

                return (
                  <div key={idx}>
                    <div className={`p-2.5 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20'
                        : isPassed
                          ? 'border-slate-850 bg-slate-900/20 opacity-60'
                          : isFailed
                            ? 'border-red-500/40 bg-red-950/20'
                            : 'border-slate-900 bg-slate-950/20'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                          isActive ? 'bg-primary text-slate-950' : isFailed ? 'bg-red-500 text-white' : 'bg-slate-800 text-slate-500'
                        }`}>
                          {idx + 1}
                        </span>
                        <div>
                          <div className={`text-xs font-bold ${isActive ? 'text-primary' : isFailed ? 'text-red-400' : 'text-slate-400'}`}>{step.title}</div>
                          <div className="text-[10px] text-slate-500">{step.desc}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {isActive && (
                          <span className="text-[9px] font-bold text-primary animate-pulse">INSPECTING</span>
                        )}
                        {isPassed && (
                          <span className="text-[9px] text-slate-650 font-bold">✓ PASSED</span>
                        )}
                        {isFailed && (
                          <span className="text-[9px] text-red-400 font-bold">❌ BLOCKED</span>
                        )}
                      </div>
                    </div>
                    {idx < filterSteps.length - 1 && (
                      <div className="flex justify-center my-0.5">
                        <span className={`text-[10px] ${isActive ? 'text-primary' : 'text-slate-800'}`}>▼</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Console logs */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[10px] max-h-[140px] overflow-y-auto mt-4 whitespace-pre-wrap space-y-0.5">
            {logs.map((logStr, i) => {
              const isError = logStr.includes('FAILED') || logStr.includes('CRASH') || logStr.includes('Rejected');
              const isSuccess = logStr.includes('PASSED') || logStr.includes('delivered') || logStr.includes('safely');
              return (
                <div key={i} className={isError ? 'text-red-400' : isSuccess ? 'text-emerald-450' : 'text-sky-400'}>
                  {logStr}
                </div>
              );
            })}
            {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Place order to begin inspection.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 67. ASP.NET Core Authentication & Authorization Demo (Episode 67)
function AspNetAuthDemo() {
  const [identity, setIdentity] = useState('guest'); // 'guest', 'user', 'admin'
  const [target, setTarget] = useState('regular'); // 'regular', 'vip'
  const [activeStep, setActiveStep] = useState(-1); // -1 = idle
  const [isRequesting, setIsRequesting] = useState(false);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Select an identity and dining area, then click "Request Access".');

  const steps = [
    { title: '📱 Client (Browser)', desc: 'Client attaches JWT Bearer token and triggers request.' },
    { title: '🪪 Authentication Middleware', desc: 'Checks token validity: Who are you?' },
    { title: '⭐ Authorization Middleware', desc: 'Checks role permissions: Can you enter this area?' },
    { title: '🚪 Controller (Dining Area)', desc: 'Provides target resource data if all checks passed.' }
  ];

  const handleRequest = () => {
    setIsRequesting(true);
    setActiveStep(0);
    setLogs([`📱 Browser: Requesting access to ${target === 'vip' ? '🌟 VIP Dining Cabin' : '🏢 Regular Dining Hall'}...`]);
    setLog('Request sent. Executing middleware checks...');
  };

  useEffect(() => {
    if (activeStep === -1 || !isRequesting) return;

    const timer = setTimeout(() => {
      const nextStep = activeStep + 1;
      const currentStepTitle = steps[activeStep].title;

      // 1. Authentication Check
      if (currentStepTitle === '🪪 Authentication Middleware') {
        if (identity === 'guest') {
          setIsRequesting(false);
          setLog('❌ Authentication Failed! No card found.');
          setLogs(prev => [...prev, '🪪 Authentication: [FAILED] - Token is missing or invalid.', '🚫 401 Unauthorized - Access denied. Please login first.']);
          return;
        } else {
          setLogs(prev => [...prev, `🪪 Authentication: [PASSED] - Verified identity: ${identity === 'admin' ? 'Platinum Admin VIP' : 'Gold User Member'}`]);
        }
      }

      // 2. Authorization Check
      if (currentStepTitle === '⭐ Authorization Middleware') {
        if (target === 'vip' && identity !== 'admin') {
          setIsRequesting(false);
          setLog('❌ Authorization Failed! VIP access denied.');
          setLogs(prev => [...prev, '⭐ Authorization: [FAILED] - Checked roles. Missing required "Admin" role claim.', '🚫 403 Forbidden - Regular members cannot enter VIP dining cabins.']);
          return;
        } else {
          setLogs(prev => [...prev, '⭐ Authorization: [PASSED] - Role and access policies verified.']);
        }
      }

      if (nextStep >= steps.length) {
        setIsRequesting(false);
        setLog('✅ Access Allowed! Served target dining resources successfully.');
        setLogs(prev => [...prev, `✅ 200 OK - Welcome to the ${target === 'vip' ? 'VIP Cabin' : 'Regular Hall'}!`]);
      } else {
        setActiveStep(nextStep);
        setLog(`Active: ${steps[nextStep].title}`);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [activeStep, isRequesting, identity, target]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsRequesting(false);
    setLogs([]);
    setLog('Simulator reset. Select settings to run again.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Settings Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Restaurant Gatekeeper</h4>

            {/* Identity */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">1. Choose Customer Identity</span>
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => { setIdentity('guest'); handleReset(); }}
                  disabled={isRequesting}
                  className={`text-left px-3 py-1.5 text-xs font-bold rounded-lg border transition cursor-pointer ${
                    identity === 'guest'
                      ? 'bg-red-950/30 border-red-500/40 text-red-400'
                      : 'border-slate-800 text-slate-450 hover:border-slate-700'
                  }`}
                >
                  🚪 Anonymous Guest (No Card)
                </button>
                <button
                  onClick={() => { setIdentity('user'); handleReset(); }}
                  disabled={isRequesting}
                  className={`text-left px-3 py-1.5 text-xs font-bold rounded-lg border transition cursor-pointer ${
                    identity === 'user'
                      ? 'bg-amber-950/30 border-amber-500/40 text-amber-455'
                      : 'border-slate-800 text-slate-450 hover:border-slate-700'
                  }`}
                >
                  🪪 Gold Member (Regular User)
                </button>
                <button
                  onClick={() => { setIdentity('admin'); handleReset(); }}
                  disabled={isRequesting}
                  className={`text-left px-3 py-1.5 text-xs font-bold rounded-lg border transition cursor-pointer ${
                    identity === 'admin'
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-450'
                      : 'border-slate-800 text-slate-450 hover:border-slate-700'
                  }`}
                >
                  👑 Platinum VIP (Admin Role)
                </button>
              </div>
            </div>

            {/* Target Area */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">2. Target Destination</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setTarget('regular'); handleReset(); }}
                  disabled={isRequesting}
                  className={`py-1.5 text-xs font-bold rounded-lg border transition cursor-pointer ${
                    target === 'regular'
                      ? 'bg-sky-950/30 border-sky-500/40 text-sky-400'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  🏢 Regular Dining
                </button>
                <button
                  onClick={() => { setTarget('vip'); handleReset(); }}
                  disabled={isRequesting}
                  className={`py-1.5 text-xs font-bold rounded-lg border transition cursor-pointer ${
                    target === 'vip'
                      ? 'bg-purple-950/30 border-purple-500/40 text-purple-400'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  🌟 VIP Cabin
                </button>
              </div>
            </div>

            <button
              onClick={handleRequest}
              disabled={isRequesting}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Request Access
            </button>
          </div>

          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 text-[10px] text-slate-450 leading-relaxed text-center mt-4 min-h-[55px] flex items-center">
            {target === 'vip'
              ? 'VIP Dining Cabin requires custom Authorization check: User role claim must be equal to "Admin".'
              : 'Regular Dining Hall requires simple Authentication check: user identity must be verified.'}
          </div>
        </div>

        {/* Visualizer Flow */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Middleware Security Pipeline</h4>
            <div className="space-y-3">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx && activeStep !== -1;
                const isFailed = !isRequesting && activeStep === idx && activeStep !== -1;

                return (
                  <div key={idx}>
                    <div className={`p-3 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20'
                        : isPassed
                          ? 'border-slate-850 bg-slate-900/20 opacity-60'
                          : isFailed
                            ? 'border-red-500/40 bg-red-950/20'
                            : 'border-slate-900 bg-slate-950/20'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className="text-xl">
                          {idx === 0 ? '📱' : idx === 1 ? '🪪' : idx === 2 ? '⭐' : '🚪'}
                        </span>
                        <div>
                          <div className={`text-xs font-bold ${isActive ? 'text-primary' : isFailed ? 'text-red-400' : 'text-slate-400'}`}>{step.title}</div>
                          <div className="text-[10px] text-slate-500">{step.desc}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {isActive && (
                          <span className="text-[9px] font-bold text-primary animate-pulse">CHECKING...</span>
                        )}
                        {isPassed && (
                          <span className="text-[9px] text-slate-650 font-bold">✓ PASSED</span>
                        )}
                        {isFailed && (
                          <span className="text-[9px] text-red-400 font-bold">❌ BLOCKED</span>
                        )}
                      </div>
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="flex justify-center my-0.5">
                        <span className={`text-[10px] ${isActive ? 'text-primary' : 'text-slate-800'}`}>▼</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Console logs */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[10px] max-h-[140px] overflow-y-auto mt-4 space-y-0.5">
            {logs.map((logStr, i) => {
              const isError = logStr.includes('FAILED') || logStr.includes('Forbidden') || logStr.includes('denied');
              const isSuccess = logStr.includes('PASSED') || logStr.includes('Welcome') || logStr.includes('Access Allowed');
              return (
                <div key={i} className={isError ? 'text-red-400' : isSuccess ? 'text-emerald-450' : 'text-sky-400'}>
                  {logStr}
                </div>
              );
            })}
            {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Request access to begin middleware execution.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 68. ASP.NET Core Request & Response Lifecycle Demo (Episode 68)
function AspNetLifecycleDemo() {
  const [activeStep, setActiveStep] = useState(-1); // -1 = idle
  const [isSimulating, setIsSimulating] = useState(false);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Click "Start Request Movie" to trigger GET /menu and watch it travel through ASP.NET Core.');

  const lifecycleSteps = [
    { title: '📱 Browser Request', icon: '📱', desc: 'Customer clicks GET /menu. Request sent over the internet.' },
    { title: '🚪 Kestrel Gatekeeper', icon: '🚪', desc: 'Kestrel web server receives raw HTTP request bytes.' },
    { title: '🛡️ Middleware Checkpoints', icon: '🛡️', desc: 'Logging, Authentication & Authorization validations run.' },
    { title: '🧑‍🍽️ Waiter Routing', icon: '🧑‍🍽️', desc: 'Routing identifies the target MenuController.' },
    { title: '📝 Model Binding Translator', icon: '📝', desc: 'Converts HTTP request parameters into a .NET model.' },
    { title: '👨‍🍳 Head Chef Controller', icon: '👨‍🍳', desc: 'Controller receives request and delegates to Service Layer.' },
    { title: '🥘 Master Kitchen Service', icon: '🥘', desc: 'Applies business rules: Stock Check, Discounts, and Taxes.' },
    { title: '📦 Store Room Repository', icon: '📦', desc: 'Fetches raw data using Repository interface.' },
    { title: '🧑‍💼 EF Core ORM Translator', icon: '🧑‍💼', desc: 'Translates C# query into raw SELECT SQL command.' },
    { title: '🏬 Database Warehouse', icon: '🏬', desc: 'Executes SQL and returns database records.' },
    { title: '🔄 Return Mapping', icon: '🔄', desc: 'EF maps rows to C# objects: DB ➔ Repository ➔ Service ➔ Controller.' },
    { title: '🍽️ Food Served (Outbound)', icon: '🍽️', desc: 'Response travels back: Controller ➔ Filters ➔ Middlewares ➔ Kestrel ➔ Browser.' }
  ];

  const handleStartMovie = () => {
    setIsSimulating(true);
    setActiveStep(0);
    setLogs(['📱 Client: Initiated GET /menu request...']);
    setLog('Simulator started: Request hitting the restaurant gate...');
  };

  useEffect(() => {
    if (activeStep === -1 || !isSimulating) return;

    const timer = setTimeout(() => {
      const nextStep = activeStep + 1;
      if (nextStep >= lifecycleSteps.length) {
        setIsSimulating(false);
        setLog('🎉 Movie finished! Browser rendered the 🍔 Menu successfully.');
        setLogs(prev => [...prev, '🎉 SUCCESS: 200 OK - Menu successfully displayed on customer mobile screen!']);
      } else {
        setActiveStep(nextStep);
        const step = lifecycleSteps[nextStep];
        setLog(`Active Stage: ${step.title}`);

        let stepLog = `➡️ ${step.title}: ${step.desc}`;
        if (step.title === '🛡️ Middleware Checkpoints') {
          stepLog = '🛡️ Middleware: Logging request details ➔ Authenticating user ➔ Access granted.';
        } else if (step.title === '🏬 Database Warehouse') {
          stepLog = '🏬 Database: Executing "SELECT * FROM Menu" ➔ 4 records found.';
        } else if (step.title === '🔄 Return Mapping') {
          stepLog = '🔄 Mapping: SQL rows converted back to List<MenuItem> C# objects.';
        }

        setLogs(prev => [...prev, stepLog]);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [activeStep, isSimulating]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsSimulating(false);
    setLogs([]);
    setLog('Simulator reset. Click button to restart the movie.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Settings & Preview */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Movie Controls</h4>

            <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 space-y-2">
              <span className="text-[10px] text-slate-500 font-bold uppercase">Customer Device</span>
              
              {activeStep === lifecycleSteps.length - 1 && !isSimulating ? (
                <div className="bg-slate-900 p-2.5 rounded border border-emerald-500/30 text-center space-y-1.5 animate-fadeIn">
                  <div className="text-xs font-bold text-emerald-450">😋 Restaurant Menu</div>
                  <div className="text-[9px] text-slate-400 space-y-0.5">
                    <div>🍗 Chicken Biryani - $12</div>
                    <div>🍔 Cheese Burger - $8</div>
                    <div>🍜 Paneer Noodles - $10</div>
                  </div>
                </div>
              ) : (
                <div className="bg-slate-900/50 p-4 rounded border border-slate-800 text-center text-[10px] text-slate-650 italic">
                  {isSimulating ? '⌛ Loading menu data...' : 'Device Screen is Idle'}
                </div>
              )}
            </div>

            <button
              onClick={handleStartMovie}
              disabled={isSimulating}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Start Request Movie
            </button>
            <button
              onClick={handleReset}
              className="w-full py-1 bg-slate-900 border border-slate-800 text-slate-400 font-bold text-[10px] rounded-lg hover:border-slate-700 transition cursor-pointer"
            >
              Reset Movie
            </button>
          </div>

          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 text-[10px] text-slate-450 leading-relaxed mt-4">
            See the entire request-response loop: <strong>Browser ➔ Kestrel ➔ Middleware ➔ Routing ➔ Model Binding ➔ Controller ➔ Service ➔ Repository ➔ EF Core ➔ DB</strong>, and then tracing back.
          </div>
        </div>

        {/* Visualizer flow */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Request Journey Pipeline</h4>
            <div className="grid grid-cols-2 gap-2">
              {lifecycleSteps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx && activeStep !== -1;

                return (
                  <div
                    key={idx}
                    className={`p-2 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20 scale-[1.02]'
                        : isPassed
                          ? 'border-slate-850 bg-slate-900/20 opacity-60'
                          : 'border-slate-900 bg-slate-950/20'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span className="text-base">{step.icon}</span>
                      <div>
                        <div className={`text-[10px] font-bold ${isActive ? 'text-primary' : 'text-slate-400'}`}>{step.title}</div>
                        <div className="text-[8px] text-slate-500 truncate max-w-[170px]">{step.desc}</div>
                      </div>
                    </div>
                    {isActive && (
                      <span className="w-1.5 h-1.5 bg-primary rounded-full animate-ping shrink-0" />
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Console Output */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[9px] max-h-[140px] overflow-y-auto mt-4 space-y-0.5">
            {logs.map((logStr, i) => (
              <div key={i} className={logStr.includes('SUCCESS') || logStr.includes('Browser') ? 'text-emerald-450' : 'text-sky-405'}>
                {logStr}
              </div>
            ))}
            {logs.length === 0 && <span className="text-slate-700 italic">No logs. Click "Start Request Movie" to begin.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 69. ASP.NET Core Project Structure Demo (Episode 69)
const DIRECTORIES = [
  {
    name: 'Controllers',
    icon: '🚪',
    descTe: 'Customer requests ni direct ga receive chesi request status coordinate chesthayi.',
    descEn: 'Receives HTTP requests, validates parameters, and returns HTTP responses.',
    filename: 'UserController.cs',
    code: '[ApiController]\n[Route("api/users")]\npublic class UserController : ControllerBase\n{\n    private readonly IUserService _service;\n    \n    [HttpPost]\n    public IActionResult Create(CreateUserDto dto)\n    {\n        var result = _service.CreateUser(dto);\n        return Ok(result);\n    }\n}'
  },
  {
    name: 'Services',
    icon: '🍳',
    descTe: 'Actual business calculation rules, coupons, and logic ikkade design avuthayi.',
    descEn: 'Houses core business logic, validation rules, tax calculations, and rules processing.',
    filename: 'UserService.cs',
    code: 'public class UserService : IUserService\n{\n    private readonly IUserRepository _repository;\n    \n    public UserResponseDto CreateUser(CreateUserDto dto)\n    {\n        // Apply business calculations\n        return _repository.SaveUser(dto);\n    }\n}'
  },
  {
    name: 'Repositories',
    icon: '📦',
    descTe: 'Database warehouse details coordinate chesthu queries run chesthayi.',
    descEn: 'Abstracts data access logic. Contains direct database context or driver operations.',
    filename: 'UserRepository.cs',
    code: 'public class UserRepository : IUserRepository\n{\n    private readonly AppDbContext _context;\n    \n    public UserResponseDto SaveUser(CreateUserDto dto)\n    {\n        _context.Users.Add(dto.ToEntity());\n        _context.SaveChanges();\n        return dto.ToResponse();\n    }\n}'
  },
  {
    name: 'Models',
    icon: '📄',
    descTe: 'Database table parameters mapping schema records representing structure entities.',
    descEn: 'Defines database schema shapes and core business entities.',
    filename: 'User.cs',
    code: 'public class User\n{\n    public int Id { get; set; }\n    public string Name { get; set; }\n    public int Age { get; set; }\n}'
  },
  {
    name: 'DTOs',
    icon: '📦',
    descTe: 'Browser dynamic parameters carry elements mapping input-output models.',
    descEn: 'Data Transfer Objects used to shape ingress inputs and egress API payloads.',
    filename: 'CreateUserDto.cs',
    code: 'public class CreateUserDto\n{\n    [Required]\n    public string Name { get; set; }\n    public int Age { get; set; }\n}'
  },
  {
    name: 'Interfaces',
    icon: '🧩',
    descTe: 'Contracts defining operations without implementation, supporting DI decoupling.',
    descEn: 'Defines code contracts for decoupling and testing operations via DI containers.',
    filename: 'IUserService.cs',
    code: 'public interface IUserService\n{\n    UserResponseDto CreateUser(CreateUserDto dto);\n}'
  },
  {
    name: 'Data',
    icon: '🗄️',
    descTe: 'AppDbContext connections, configurations, database migrations setup.',
    descEn: 'Houses DbContext options, configuration settings, and migration histories.',
    filename: 'AppDbContext.cs',
    code: 'public class AppDbContext : DbContext\n{\n    public AppDbContext(DbContextOptions options) : base(options) {}\n    public DbSet<User> Users { get; set; }\n}'
  }
];

function AspNetProjectStructureDemo() {
  const [styleMode, setStyleMode] = useState('order'); // 'order' or 'chaos'
  const [activeDir, setActiveDir] = useState('Controllers');
  const [log, setLog] = useState('Explore the interactive restaurant folders to see how folders organize C# source files.');

  const dir = DIRECTORIES.find(d => d.name === activeDir);

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      {/* Selector Toggle */}
      <div className="flex justify-between items-center bg-[#0B0F19] border border-border p-4 rounded-xl">
        <div>
          <h4 className="text-xs font-bold text-primary uppercase font-heading tracking-wider">Project Architecture Layout</h4>
          <span className="text-[10px] text-slate-500">Toggle between professional layered folders vs chaotic layout.</span>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => { setStyleMode('chaos'); setLog('⚠️ Chaos Mode: Anarchy! Bill records are in the kitchen, keys on dining tables, food on the floor.'); }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition cursor-pointer ${
              styleMode === 'chaos'
                ? 'bg-red-950/30 border-red-500/40 text-red-400'
                : 'border-slate-800 text-slate-550 hover:border-slate-700'
            }`}
          >
            ⚠️ Chaotic Chaos
          </button>
          <button
            onClick={() => { setStyleMode('order'); setLog('✅ Order Mode: Separation of concerns. Every layer is organized in its own room.'); }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg border transition cursor-pointer ${
              styleMode === 'order'
                ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-450'
                : 'border-slate-800 text-slate-550 hover:border-slate-700'
            }`}
          >
            ✅ Structured Order
          </button>
        </div>
      </div>

      {styleMode === 'order' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* File Explorer Tree */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[10px] text-slate-550 font-bold uppercase tracking-wider block">Solution Directory Explorer</span>
              <div className="space-y-1">
                {DIRECTORIES.map(item => (
                  <button
                    key={item.name}
                    onClick={() => { setActiveDir(item.name); setLog(`Viewing ${item.name} responsibility...`); }}
                    className={`w-full text-left px-3 py-2 text-xs font-bold rounded-lg border transition-all duration-200 flex items-center gap-2.5 cursor-pointer ${
                      activeDir === item.name
                        ? 'bg-primary/20 border-primary text-primary scale-[1.02]'
                        : 'border-transparent text-slate-400 hover:border-slate-800/80 hover:bg-slate-900/40'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{item.name}/</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 text-[10px] text-slate-450 leading-relaxed text-center">
              Click folders to inspect corresponding C# implementation files.
            </div>
          </div>

          {/* Details Panel */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-slate-900 pb-2">
                <div className="flex items-center gap-2">
                  <span className="text-xl">{dir.icon}</span>
                  <div>
                    <h4 className="text-xs font-bold text-white font-heading">{dir.name} Folder</h4>
                    <span className="text-[9px] text-slate-500 font-mono">Location: MyProject/{dir.name}/{dir.filename}</span>
                  </div>
                </div>
                <span className="text-[9px] bg-slate-900 border border-slate-850 px-2 py-0.5 rounded text-emerald-450 font-mono">C# Source File</span>
              </div>

              {/* Telugu and English details */}
              <div className="space-y-2">
                <p className="text-xs text-slate-300 leading-relaxed">
                  <strong>Responsibility:</strong> {dir.descEn}
                </p>
                <div className="bg-sky-950/20 border border-primary/20 p-3 rounded-lg text-emerald-450 italic text-[11px] leading-relaxed">
                  💡 {dir.descTe}
                </div>
              </div>

              {/* Code preview block */}
              <div className="space-y-1">
                <span className="text-[9px] text-slate-550 font-bold uppercase tracking-wider block">File Preview ({dir.filename})</span>
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 overflow-x-auto">
                  <pre className="text-[10px] text-slate-400 font-mono whitespace-pre leading-relaxed">
                    {dir.code}
                  </pre>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Chaos visual mode */
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-red-400 font-heading uppercase tracking-wider mb-2">MyProject/ (CHAOS LAYOUT)</h4>
            <p className="text-[10px] text-slate-550 mb-6">
              When developers put everything in the root folder, the app violates Separation of Concerns. Files are cluttered and hard to trace.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-lg text-center space-y-1">
                <span className="text-2xl block">🍅</span>
                <div className="text-[10px] font-bold text-slate-400">Vegetables</div>
                <span className="text-[8px] text-red-400 font-mono block">Kitchen Floor</span>
              </div>
              <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-lg text-center space-y-1">
                <span className="text-2xl block">🥩</span>
                <div className="text-[10px] font-bold text-slate-400">Chicken</div>
                <span className="text-[8px] text-red-400 font-mono block">Reception Counter</span>
              </div>
              <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-lg text-center space-y-1">
                <span className="text-2xl block">🥤</span>
                <div className="text-[10px] font-bold text-slate-400">Juice Bottles</div>
                <span className="text-[8px] text-red-400 font-mono block">Manager Office</span>
              </div>
              <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-lg text-center space-y-1">
                <span className="text-2xl block">📄</span>
                <div className="text-[10px] font-bold text-slate-400">UserBills.cs</div>
                <span className="text-[8px] text-red-400 font-mono block">Cooking Area</span>
              </div>
            </div>

            <div className="mt-6 bg-slate-950 p-4 rounded-lg border border-slate-900 space-y-2">
              <span className="text-[10px] text-red-450 font-bold uppercase block">Why is this bad?</span>
              <ul className="list-disc list-inside text-[10px] text-slate-450 space-y-1 leading-relaxed">
                <li>If the database scheme or SQL connection keys change, developers must search the entire workspace.</li>
                <li>Multiple developers editing files in one directory causes extreme merge conflicts.</li>
                <li>Hard to scale to 100+ endpoints or test layers independently.</li>
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Info panel */}
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 70. ASP.NET Core Dependency Injection Demo (Episode 70)
function AspNetDependencyInjectionDemo() {
  const [strategy, setStrategy] = useState('di'); // 'manual' or 'di'
  const [impl, setImpl] = useState('standard'); // 'standard' or 'premium'
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Select an instantiation strategy and click "Place Order" to analyze the DI container.');

  const steps = [
    { title: '📱 Request Ingress', desc: 'Customer places an order for 🍔 Burger.' },
    { title: '🛡️ Controller Action', desc: 'UserController receives the request and seeks the UserService.' },
    { title: '👩‍💼 Dependency Resolver', desc: 'Resolves dependencies: Constructor mapping vs Manual instantiation.' },
    { title: '🍳 Service Execution', desc: 'The resolved service cooks the food and delivers the response.' }
  ];

  const handleSimulate = () => {
    setIsSimulating(true);
    setActiveStep(0);
    setLogs([`📱 Client: Placing order...`]);
    setLog('Simulating request execution...');
  };

  useEffect(() => {
    if (activeStep === -1 || !isSimulating) return;

    const timer = setTimeout(() => {
      const nextStep = activeStep + 1;
      const currentStepTitle = steps[activeStep].title;

      // 1. Controller step
      if (currentStepTitle === '🛡️ Controller Action') {
        if (strategy === 'manual') {
          setLogs(prev => [...prev, '🛡️ Controller: Explicitly calling new UserService() inside code.']);
        } else {
          setLogs(prev => [...prev, '🛡️ Controller: Requesting IUserService constructor parameter. No "new" calls.']);
        }
      }

      // 2. Dependency Resolver step
      if (currentStepTitle === '👩‍💼 Dependency Resolver') {
        if (strategy === 'manual') {
          setLogs(prev => [...prev, '⚠️ Warning: Explicit instantiation. Created duplicate concrete instance in memory.']);
        } else {
          const serviceClass = impl === 'premium' ? 'PremiumUserService' : 'UserService';
          setLogs(prev => [...prev, `👩‍💼 DI Container: Successfully injected registered binding ➔ ${serviceClass}`]);
        }
      }

      // 3. Service Execution step
      if (currentStepTitle === '🍳 Service Execution') {
        const desc = impl === 'premium' ? 'Premium (10% Discount applied automatically)' : 'Standard (Full Price)';
        setLogs(prev => [...prev, `🍳 Service: Executed calculations using ${desc} mode.`]);
      }

      if (nextStep >= steps.length) {
        setIsSimulating(false);
        if (strategy === 'manual') {
          setLog('⚠️ Simulation finished. Manual instantiations make it extremely difficult to swap services.');
          setLogs(prev => [...prev, '⚠️ Failure: Hard coupling! Changing implementation requires modifying every single controller file.']);
        } else {
          setLog('✅ Simulation finished! Dependency Injection successfully decoupled components.');
          setLogs(prev => [...prev, '✅ Success: Zero Controller code changes required to change implementation!']);
        }
      } else {
        setActiveStep(nextStep);
        setLog(`Active: ${steps[nextStep].title}`);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [activeStep, isSimulating, strategy, impl]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsSimulating(false);
    setLogs([]);
    setLog('Simulator reset. Switch settings and try again.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Settings Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">DI Settings</h4>

            {/* Strategy Select */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Instantiation Strategy</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setStrategy('manual'); handleReset(); }}
                  disabled={isSimulating}
                  className={`py-2 text-[10px] font-bold rounded-lg border transition cursor-pointer ${
                    strategy === 'manual'
                      ? 'bg-red-950/30 border-red-500/40 text-red-400'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  ❌ Manual (new)
                </button>
                <button
                  onClick={() => { setStrategy('di'); handleReset(); }}
                  disabled={isSimulating}
                  className={`py-2 text-[10px] font-bold rounded-lg border transition cursor-pointer ${
                    strategy === 'di'
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-450'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  ⚡ DI (HR Container)
                </button>
              </div>
            </div>

            {/* Implementation Select */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Active Implementation</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setImpl('standard'); handleReset(); }}
                  disabled={isSimulating}
                  className={`py-2 text-[10px] font-bold rounded-lg border transition cursor-pointer ${
                    impl === 'standard'
                      ? 'bg-sky-950/30 border-sky-500/40 text-sky-400'
                      : 'border-slate-800 text-slate-550 hover:border-slate-700'
                  }`}
                >
                  🍽️ Standard
                </button>
                <button
                  onClick={() => { setImpl('premium'); handleReset(); }}
                  disabled={isSimulating}
                  className={`py-2 text-[10px] font-bold rounded-lg border transition cursor-pointer ${
                    impl === 'premium'
                      ? 'bg-purple-950/30 border-purple-500/40 text-purple-400'
                      : 'border-slate-800 text-slate-550 hover:border-slate-700'
                  }`}
                >
                  ⭐ Premium
                </button>
              </div>
            </div>

            {/* Code Previews */}
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 space-y-1 text-[9px] font-mono leading-relaxed">
              <span className="text-slate-550 font-bold uppercase block text-[8px]">Controller Constructor</span>
              <pre className="text-slate-400 whitespace-pre overflow-x-auto">
                {strategy === 'manual'
                  ? `public UserController()\n{\n    // ❌ Hard-coded instantiations\n    _service = new UserService();\n}`
                  : `public UserController(IUserService service)\n{\n    // ✅ Automatically injected by DI\n    _service = service;\n}`}
              </pre>
            </div>

            <button
              onClick={handleSimulate}
              disabled={isSimulating}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Place Order
            </button>
          </div>

          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 text-[10px] text-slate-450 leading-relaxed text-center mt-4">
            {strategy === 'manual'
              ? 'Without DI, the controller is tightly coupled to the standard UserService. Upgrading requires code edits.'
              : 'With DI, the controller depends on IUserService interface. Switching bindings requires single line update in Program.cs.'}
          </div>
        </div>

        {/* Visualizer Flow */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Object Instantiation Pipeline</h4>
            <div className="space-y-3">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx && activeStep !== -1;
                const isFailed = !isSimulating && activeStep === idx && activeStep !== -1 && strategy === 'manual';

                return (
                  <div key={idx}>
                    <div className={`p-3 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20'
                        : isPassed
                          ? 'border-slate-850 bg-slate-900/20 opacity-60'
                          : isFailed
                            ? 'border-red-500/40 bg-red-950/20'
                            : 'border-slate-900 bg-slate-950/20'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className="text-xl">
                          {idx === 0 ? '📱' : idx === 1 ? '🛡️' : idx === 2 ? '👩‍💼' : '🍳'}
                        </span>
                        <div>
                          <div className={`text-xs font-bold ${isActive ? 'text-primary' : isFailed ? 'text-red-405' : 'text-slate-400'}`}>{step.title}</div>
                          <div className="text-[10px] text-slate-500">{step.desc}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {isActive && (
                          <span className="text-[9px] font-bold text-primary animate-pulse">RESOLVING</span>
                        )}
                        {isPassed && (
                          <span className="text-[9px] text-slate-650 font-bold">✓ DONE</span>
                        )}
                        {isFailed && (
                          <span className="text-[9px] text-red-400 font-bold">⚠️ COUPLED</span>
                        )}
                      </div>
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="flex justify-center my-0.5">
                        <span className={`text-[10px] ${isActive ? 'text-primary animate-pulse' : 'text-slate-800'}`}>▼</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Console logs */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[10px] max-h-[140px] overflow-y-auto mt-4 space-y-0.5">
            {logs.map((logStr, i) => {
              const isError = logStr.includes('Warning') || logStr.includes('Failure');
              const isSuccess = logStr.includes('Success') || logStr.includes('injected');
              return (
                <div key={i} className={isError ? 'text-red-400' : isSuccess ? 'text-emerald-450' : 'text-sky-405'}>
                  {logStr}
                </div>
              );
            })}
            {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Place an order to begin simulation.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 71. ASP.NET Core Service Lifetimes Demo (Episode 71)
function AspNetServiceLifetimesDemo() {
  const [requestCount, setRequestCount] = useState(0);
  const [singletonId] = useState('SG-9823-XYZ');
  const [scopedId, setScopedId] = useState(null);
  const [transientId1, setTransientId1] = useState(null);
  const [transientId2, setTransientId2] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Click "Send Request" to watch instances resolve with Singleton, Scoped, and Transient lifetimes.');

  const steps = [
    { title: '👴 Singleton (Permanent)', desc: 'One instance created once and shared for all requests.' },
    { title: '👨 Scoped (Shift)', desc: 'One instance created per request. Shared within the request.' },
    { title: '👦 Transient (Temporary)', desc: 'A fresh instance is created every single time it is requested.' }
  ];

  const handleSendRequest = () => {
    setIsSimulating(true);
    setActiveStep(0);
    const newReqId = requestCount + 1;
    setRequestCount(newReqId);

    // Generate simulated instance IDs
    const newScoped = `SC-SCOPE-REQ${newReqId}`;
    const newTransient1 = `TR-TRANS-A${newReqId}-1`;
    const newTransient2 = `TR-TRANS-B${newReqId}-2`;

    setScopedId(newScoped);
    setTransientId1(newTransient1);
    setTransientId2(newTransient2);

    setLogs([
      `📱 Client: Dispatching HTTP Request #${newReqId}...`,
      `👴 Singleton: Reusing instance ➔ ${singletonId}`
    ]);
    setLog(`Processing Request #${newReqId}...`);
  };

  useEffect(() => {
    if (activeStep === -1 || !isSimulating) return;

    const timer = setTimeout(() => {
      const nextStep = activeStep + 1;
      const currentStepTitle = steps[activeStep].title;

      if (currentStepTitle.includes('Scoped')) {
        setLogs(prev => [
          ...prev,
          `👨 Scoped: Class A resolved ➔ ${scopedId}`,
          `👨 Scoped: Class B resolved ➔ ${scopedId} (Same instance within Request #${requestCount})`
        ]);
      }

      if (currentStepTitle.includes('Transient')) {
        setLogs(prev => [
          ...prev,
          `👦 Transient: Class A resolved ➔ ${transientId1}`,
          `👦 Transient: Class B resolved ➔ ${transientId2} (Different instances created for same request)`
        ]);
      }

      if (nextStep >= steps.length) {
        setIsSimulating(false);
        setLog(`✅ Request #${requestCount} complete! All dependencies successfully disposed (except Singleton).`);
        setLogs(prev => [...prev, `✅ Request #${requestCount} pipeline finished. Scoped and Transient resources disposed.`]);
      } else {
        setActiveStep(nextStep);
        setLog(`Resolving: ${steps[nextStep].title}`);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [activeStep, isSimulating, requestCount, scopedId, transientId1, transientId2]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsSimulating(false);
    setRequestCount(0);
    setScopedId(null);
    setTransientId1(null);
    setTransientId2(null);
    setLogs([]);
    setLog('Simulator reset. Click "Send Request" to begin.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Lifetimes Board</h4>

            <div className="space-y-2.5">
              <span className="text-[10px] text-slate-550 font-bold uppercase tracking-wider block">Request Context</span>
              <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-500">Active Requests:</span>
                  <span className="text-white font-bold">{requestCount}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Current Scope:</span>
                  <span className="text-emerald-450 font-mono font-bold">{scopedId || 'None'}</span>
                </div>
              </div>
            </div>

            <button
              onClick={handleSendRequest}
              disabled={isSimulating}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Send Request
            </button>
            <button
              onClick={handleReset}
              className="w-full py-1 bg-slate-900 border border-slate-800 text-slate-450 font-bold text-[10px] rounded-lg hover:border-slate-700 transition cursor-pointer"
            >
              Reset Board
            </button>
          </div>

          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 text-[10px] text-slate-450 leading-relaxed text-center">
            Watch Singleton remain constant while Scoped changes per request, and Transient changes every request call.
          </div>
        </div>

        {/* Visualizer Flow */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Service Resolution Lifespans</h4>
            <div className="space-y-3">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx && activeStep !== -1;
                let activeIdValue = 'Not Resolved';

                if (idx === 0) activeIdValue = singletonId;
                else if (idx === 1) activeIdValue = scopedId || 'Not Resolved';
                else if (idx === 2) activeIdValue = transientId1 ? `${transientId1} \n& ${transientId2}` : 'Not Resolved';

                return (
                  <div key={idx} className={`p-3 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                    isActive
                      ? 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20'
                      : isPassed
                        ? 'border-slate-850 bg-slate-900/20 opacity-60'
                        : 'border-slate-900 bg-slate-950/20'
                  }`}>
                    <div className="flex items-center gap-3">
                      <span className="text-xl">
                        {idx === 0 ? '👵' : idx === 1 ? '👨' : '👦'}
                      </span>
                      <div>
                        <div className={`text-xs font-bold ${isActive ? 'text-primary' : 'text-slate-400'}`}>{step.title}</div>
                        <div className="text-[10px] text-slate-550 leading-relaxed max-w-[220px]">{step.desc}</div>
                      </div>
                    </div>
                    <div className="text-right font-mono text-[9px] whitespace-pre text-slate-400">
                      {activeIdValue}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Console logs */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[9px] max-h-[140px] overflow-y-auto mt-4 space-y-0.5">
            {logs.map((logStr, i) => {
              const isSingleton = logStr.includes('Singleton');
              const isScoped = logStr.includes('Scoped');
              const isTransient = logStr.includes('Transient');
              return (
                <div key={i} className={isSingleton ? 'text-amber-450' : isScoped ? 'text-sky-405' : isTransient ? 'text-purple-400' : 'text-emerald-450'}>
                  {logStr}
                </div>
              );
            })}
            {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Click Send Request to resolve service lifespans.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 72. ASP.NET Core Configurations Demo (Episode 72)
function AspNetAppSettingsConfigDemo() {
  const [env, setEnv] = useState('Development'); // 'Development', 'Production'
  const [dbServer, setDbServer] = useState('localhost\\SQLEXPRESS');
  const [jwtSecret, setJwtSecret] = useState('SuperLocalSecretKey123');
  const [smtpPass, setSmtpPass] = useState('dev_pass_abc');
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Modify JSON parameters and trigger "Load Config" to see how C# reads values.');
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);

  const steps = [
    { title: '📖 Load appsettings.json', desc: 'Reads base configurations and default values.' },
    { title: '📖 Override Environment settings', desc: `Loads appsettings.${env}.json overrides.` },
    { title: '⚙️ Initialize builder.Configuration', desc: 'Registers configuration providers into DI container.' },
    { title: '🛡️ Audit Security Risks', desc: 'Validates passwords and secrets protection rules.' }
  ];

  const handleLoad = () => {
    setIsSimulating(true);
    setActiveStep(0);
    setLogs([`⚙️ Bootstrapping: Loading configuration providers (Env: ${env.toUpperCase()})`]);
    setLog('Reading environment-specific configurations...');
  };

  useEffect(() => {
    if (activeStep === -1 || !isSimulating) return;

    const timer = setTimeout(() => {
      const nextStep = activeStep + 1;
      const currentStepTitle = steps[activeStep].title;

      if (currentStepTitle.includes('Override')) {
        setLogs(prev => [
          ...prev,
          `📖 Overriding: Loaded appsettings.${env}.json successfully.`,
          `📍 Active Server ➔ ${env === 'Production' ? 'prod-sql-cluster.database.windows.net' : dbServer}`
        ]);
      }

      if (currentStepTitle.includes('builder.Configuration')) {
        setLogs(prev => [
          ...prev,
          `⚙️ Configuration: Resolved "Jwt:Secret" ➔ "${jwtSecret.substring(0, 5)}***"`,
          `⚙️ Configuration: Resolved "Email:Password" ➔ "${smtpPass.substring(0, 3)}***"`
        ]);
      }

      if (currentStepTitle.includes('Audit Security')) {
        if (env === 'Production' && (smtpPass !== 'ENV_VARIABLE' && !smtpPass.includes('Vault'))) {
          setLogs(prev => [
            ...prev,
            '🚨 SECURITY AUDIT: [FAIL] - Raw credentials detected in Production appsettings.json!',
            '⚠️ WARNING: Locker passwords must not be committed. Replace with Environment Variables or Secret Vaults!'
          ]);
        } else {
          setLogs(prev => [...prev, '🛡️ Security Audit: [PASSED] - No raw production keys exposed.']);
        }
      }

      if (nextStep >= steps.length) {
        setIsSimulating(false);
        setLog('✅ Configuration loaded successfully. App ready to start.');
      } else {
        setActiveStep(nextStep);
        setLog(`Active: ${steps[nextStep].title}`);
      }
    }, 1200);

    return () => clearTimeout(timer);
  }, [activeStep, isSimulating, env, dbServer, jwtSecret, smtpPass]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsSimulating(false);
    setLogs([]);
    setLog('Simulator reset. Edit properties and click Load Configuration.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Editor Settings Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Rule Book Editor</h4>

            {/* Env Selector */}
            <div className="space-y-1">
              <label className="text-[9px] text-slate-500 font-bold uppercase">Environment</label>
              <select
                value={env}
                onChange={(e) => { setEnv(e.target.value); handleReset(); }}
                disabled={isSimulating}
                className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded p-1 outline-none cursor-pointer"
              >
                <option value="Development">💻 Development</option>
                <option value="Production">🚀 Production</option>
              </select>
            </div>

            {/* DB Server String */}
            <div className="space-y-1">
              <label className="text-[9px] text-slate-500 font-bold uppercase">DB Server Address</label>
              <input
                type="text"
                value={dbServer}
                onChange={(e) => setDbServer(e.target.value)}
                disabled={isSimulating || env === 'Production'}
                className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded p-1.5 outline-none font-mono"
              />
            </div>

            {/* JWT Secret String */}
            <div className="space-y-1">
              <label className="text-[9px] text-slate-500 font-bold uppercase">JWT Token Secret</label>
              <input
                type="text"
                value={jwtSecret}
                onChange={(e) => setJwtSecret(e.target.value)}
                disabled={isSimulating}
                className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded p-1.5 outline-none font-mono"
              />
            </div>

            {/* Email pass string */}
            <div className="space-y-1">
              <div className="flex justify-between">
                <label className="text-[9px] text-slate-500 font-bold uppercase">Email Pass (Secret)</label>
                {env === 'Production' && smtpPass !== 'ENV_VARIABLE' && (
                  <span className="text-[8px] text-red-400 font-bold animate-pulse">EXPOSED</span>
                )}
              </div>
              <input
                type="text"
                value={smtpPass}
                onChange={(e) => setSmtpPass(e.target.value)}
                disabled={isSimulating}
                className="w-full bg-slate-900 border border-slate-800 text-xs text-white rounded p-1.5 outline-none font-mono"
              />
              <span className="text-[7.5px] text-slate-550 leading-none block mt-0.5">
                Type <code className="text-emerald-450 font-bold">ENV_VARIABLE</code> to simulate secure deployment.
              </span>
            </div>

            <button
              onClick={handleLoad}
              disabled={isSimulating}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Load Configuration
            </button>
          </div>
        </div>

        {/* Visualizer Flow & Output */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">appsettings.json Override Pipeline</h4>
            <div className="space-y-3">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx && activeStep !== -1;
                const isFailed = !isSimulating && activeStep === 3 && env === 'Production' && smtpPass !== 'ENV_VARIABLE';

                return (
                  <div key={idx} className={`p-3 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                    isActive
                      ? 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20'
                      : isFailed
                        ? 'border-red-500/40 bg-red-950/20'
                        : isPassed
                          ? 'border-slate-850 bg-slate-900/20 opacity-60'
                          : 'border-slate-900 bg-slate-950/20'
                  }`}>
                    <div className="flex items-center gap-3">
                      <span className="text-base">{idx === 0 || idx === 1 ? '📖' : idx === 2 ? '⚙️' : '🛡️'}</span>
                      <div>
                        <div className={`text-xs font-bold ${isActive ? 'text-primary' : isFailed ? 'text-red-405' : 'text-slate-400'}`}>{step.title}</div>
                        <div className="text-[10px] text-slate-550 leading-relaxed">{step.desc}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      {isActive && (
                        <span className="text-[9px] font-bold text-primary animate-pulse">PARSING</span>
                      )}
                      {isPassed && !isFailed && (
                        <span className="text-[9px] text-slate-650 font-bold">✓ LOADED</span>
                      )}
                      {isFailed && (
                        <span className="text-[9px] text-red-400 font-bold">⚠️ RISK</span>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Console logs */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[9.5px] max-h-[140px] overflow-y-auto mt-4 space-y-0.5">
            {logs.map((logStr, i) => {
              const isError = logStr.includes('WARNING') || logStr.includes('FAIL');
              const isSuccess = logStr.includes('Audit') || logStr.includes('loaded') || logStr.includes('SUCCESS');
              return (
                <div key={i} className={isError ? 'text-red-400 font-bold' : isSuccess ? 'text-emerald-450' : 'text-sky-405'}>
                  {logStr}
                </div>
              );
            })}
            {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Load Configuration to review parameters.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 73. ASP.NET Core Program.cs Demo (Episode 73)
function AspNetProgramCsDemo() {
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [phase, setPhase] = useState('idle'); // 'idle', 'builder', 'build', 'middleware', 'run', 'done'
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Click "Start Application" to simulate the Program.cs bootstrap sequence.');

  // Middleware ordering (correct vs wrong)
  const [middlewareOrder, setMiddlewareOrder] = useState('correct'); // 'correct' or 'wrong'

  const steps = [
    { icon: '📖', title: 'Read Configuration', code: 'WebApplication.CreateBuilder(args)', desc: 'Load appsettings.json into builder.Configuration.' },
    { icon: '👨‍💼', title: 'Register Services (DI)', code: 'builder.Services.Add*()', desc: 'Register controllers, DbContext, and scoped services.' },
    { icon: '🏗️', title: 'Build Application', code: 'builder.Build()', desc: 'Finalize service collection. No more registrations allowed.' },
    { icon: '🛡️', title: 'Configure Middleware', code: middlewareOrder === 'correct' ? 'UseAuth → UseAuthz → Map' : 'MapControllers → UseAuth ⚠️', desc: middlewareOrder === 'correct' ? 'Authentication → Authorization → Routing (Correct order).' : 'Routes before Security! Customers bypass auth checks.' },
    { icon: '🚪', title: 'Start Kestrel', code: 'app.Run()', desc: 'Bind ports and begin accepting HTTP requests.' }
  ];

  const handleStart = () => {
    setIsSimulating(true);
    setActiveStep(0);
    setPhase('builder');
    setLogs([`🎛️ Control Room: Initiating Program.cs startup sequence...`]);
    setLog('Phase: WebApplicationBuilder — Blueprint phase active.');
  };

  useEffect(() => {
    if (activeStep === -1 || !isSimulating) return;

    const timer = setTimeout(() => {
      const nextStep = activeStep + 1;
      const step = steps[activeStep];

      // Log current step
      setLogs(prev => [...prev, `${step.icon} ${step.title}: ${step.code}`]);

      // Phase transitions
      if (activeStep === 0) {
        setPhase('builder');
        setLogs(prev => [...prev, '📖 Configuration: Loaded appsettings.json + appsettings.Development.json']);
      }
      if (activeStep === 1) {
        setLogs(prev => [...prev, '👨‍💼 DI Container: Registered AddControllers, AddDbContext, AddScoped bindings.']);
      }
      if (activeStep === 2) {
        setPhase('build');
        setLogs(prev => [...prev, '🏗️ Build: Service collection locked. WebApplication instance created.']);
      }
      if (activeStep === 3) {
        setPhase('middleware');
        if (middlewareOrder === 'wrong') {
          setLogs(prev => [...prev, '🚨 WARNING: MapControllers registered BEFORE UseAuthentication!', '⚠️ Security bypass! Unauthenticated requests can reach controller actions.']);
        } else {
          setLogs(prev => [...prev, '🛡️ Pipeline: UseAuthentication → UseAuthorization → MapControllers (Correct sequence)']);
        }
      }
      if (activeStep === 4) {
        setPhase('run');
      }

      if (nextStep >= steps.length) {
        setIsSimulating(false);
        if (middlewareOrder === 'wrong') {
          setPhase('done');
          setLog('⚠️ Application started with SECURITY VULNERABILITY. Middleware order is incorrect!');
          setLogs(prev => [...prev, '🚨 Kestrel: Listening on http://localhost:5000 — INSECURE PIPELINE!']);
        } else {
          setPhase('done');
          setLog('✅ Application started successfully! Kestrel is listening for requests.');
          setLogs(prev => [...prev, '✅ Kestrel: Listening on http://localhost:5000 — All systems operational.']);
        }
      } else {
        setActiveStep(nextStep);
        setLog(`Executing: ${steps[nextStep].title}`);
      }
    }, 1400);

    return () => clearTimeout(timer);
  }, [activeStep, isSimulating, middlewareOrder]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsSimulating(false);
    setPhase('idle');
    setLogs([]);
    setLog('Simulator reset. Choose middleware order and click Start Application.');
  };

  const getPhaseLabel = () => {
    switch (phase) {
      case 'idle': return { text: 'IDLE', color: 'text-slate-500' };
      case 'builder': return { text: 'BUILDER PHASE', color: 'text-amber-400' };
      case 'build': return { text: 'BUILD PHASE', color: 'text-sky-400' };
      case 'middleware': return { text: 'MIDDLEWARE PHASE', color: 'text-purple-400' };
      case 'run': return { text: 'RUNNING', color: 'text-emerald-400' };
      case 'done': return middlewareOrder === 'wrong'
        ? { text: 'INSECURE', color: 'text-red-400' }
        : { text: 'OPERATIONAL', color: 'text-emerald-400' };
      default: return { text: 'IDLE', color: 'text-slate-500' };
    }
  };

  const phaseInfo = getPhaseLabel();

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Control Room</h4>

            {/* Phase Status */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 space-y-1.5">
              <span className="text-[9px] text-slate-550 font-bold uppercase block">Application Phase</span>
              <div className={`text-sm font-bold font-mono ${phaseInfo.color} animate-pulse`}>
                {phaseInfo.text}
              </div>
            </div>

            {/* Middleware Order Toggle */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Middleware Order</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setMiddlewareOrder('correct'); handleReset(); }}
                  disabled={isSimulating}
                  className={`py-2 text-[10px] font-bold rounded-lg border transition cursor-pointer ${
                    middlewareOrder === 'correct'
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-450'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  ✅ Correct
                </button>
                <button
                  onClick={() => { setMiddlewareOrder('wrong'); handleReset(); }}
                  disabled={isSimulating}
                  className={`py-2 text-[10px] font-bold rounded-lg border transition cursor-pointer ${
                    middlewareOrder === 'wrong'
                      ? 'bg-red-950/30 border-red-500/40 text-red-400'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  ❌ Wrong Order
                </button>
              </div>
            </div>

            {/* Code Preview */}
            <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 space-y-1 text-[9px] font-mono leading-relaxed">
              <span className="text-slate-550 font-bold uppercase block text-[8px]">Pipeline Order</span>
              <pre className="text-slate-400 whitespace-pre overflow-x-auto">
                {middlewareOrder === 'correct'
                  ? `app.UseAuthentication();\napp.UseAuthorization();\napp.MapControllers();\napp.Run();`
                  : `app.MapControllers(); // ⚠️\napp.UseAuthentication();\napp.UseAuthorization();\napp.Run();`}
              </pre>
            </div>

            <button
              onClick={handleStart}
              disabled={isSimulating}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Start Application
            </button>
            <button
              onClick={handleReset}
              className="w-full py-1 bg-slate-900 border border-slate-800 text-slate-450 font-bold text-[10px] rounded-lg hover:border-slate-700 transition cursor-pointer"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Visualizer Flow */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Program.cs Bootstrap Sequence</h4>
            <div className="space-y-2">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx && activeStep !== -1;
                const isFailed = idx === 3 && middlewareOrder === 'wrong' && (isPassed || (phase === 'done' && !isSimulating));

                return (
                  <div key={idx}>
                    <div className={`p-3 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20'
                        : isFailed
                          ? 'border-red-500/40 bg-red-950/20'
                          : isPassed
                            ? 'border-slate-850 bg-slate-900/20 opacity-60'
                            : 'border-slate-900 bg-slate-950/20'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className="text-lg">{step.icon}</span>
                        <div>
                          <div className={`text-xs font-bold ${isActive ? 'text-primary' : isFailed ? 'text-red-400' : 'text-slate-400'}`}>{step.title}</div>
                          <div className="text-[10px] text-slate-550 leading-relaxed">{step.desc}</div>
                          <code className="text-[8px] text-slate-600 font-mono">{step.code}</code>
                        </div>
                      </div>
                      <div className="text-right">
                        {isActive && <span className="text-[9px] font-bold text-primary animate-pulse">EXECUTING</span>}
                        {isPassed && !isFailed && <span className="text-[9px] text-slate-650 font-bold">✓ DONE</span>}
                        {isFailed && <span className="text-[9px] text-red-400 font-bold">⚠️ WRONG</span>}
                      </div>
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="flex justify-center my-0.5">
                        <span className={`text-[10px] ${isActive ? 'text-primary animate-pulse' : 'text-slate-800'}`}>▼</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Console logs */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[9px] max-h-[140px] overflow-y-auto mt-4 space-y-0.5">
            {logs.map((logStr, i) => {
              const isError = logStr.includes('WARNING') || logStr.includes('INSECURE') || logStr.includes('bypass');
              const isSuccess = logStr.includes('operational') || logStr.includes('Correct') || logStr.includes('Loaded');
              return (
                <div key={i} className={isError ? 'text-red-400 font-bold' : isSuccess ? 'text-emerald-450' : 'text-sky-405'}>
                  {logStr}
                </div>
              );
            })}
            {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Click Start Application to begin.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 74. ASP.NET Core Global Exception Handling Demo (Episode 74)
function AspNetExceptionHandlingDemo() {
  const [hasMiddleware, setHasMiddleware] = useState(true);
  const [exceptionType, setExceptionType] = useState('database'); // 'database', 'nullref', 'unauthorized'
  const [isSimulating, setIsSimulating] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);
  const [logs, setLogs] = useState([]);
  const [log, setLog] = useState('Select an exception type and toggle middleware to see how errors are handled.');
  const [response, setResponse] = useState(null);

  const exceptionLabels = {
    database: { label: '🔥 Database Down', error: 'SqlException: Connection to SQL Server failed at 192.168.1.50:1433', code: 500 },
    nullref: { label: '💥 Null Reference', error: 'NullReferenceException: Object reference not set to an instance of an object', code: 500 },
    unauthorized: { label: '🔒 Auth Failure', error: 'UnauthorizedException: JWT token expired at 2026-07-11T12:00:00Z', code: 401 }
  };

  const steps = [
    { icon: '📱', title: 'Client Request', desc: 'GET /api/users' },
    { icon: '🛡️', title: 'Controller', desc: 'UserController.GetUsers()' },
    { icon: '🍳', title: 'Service Layer', desc: 'UserService.GetAllUsers()' },
    { icon: '💥', title: 'Exception Thrown!', desc: exceptionLabels[exceptionType].label },
    { icon: hasMiddleware ? '🚑' : '💀', title: hasMiddleware ? 'Exception Middleware' : 'Application Crash', desc: hasMiddleware ? 'Caught by try-catch wrapper' : 'Unhandled exception bubbles up' }
  ];

  const handleTrigger = () => {
    setIsSimulating(true);
    setActiveStep(0);
    setResponse(null);
    setLogs([`📱 Client: Sending GET /api/users...`]);
    setLog('Request dispatched to pipeline...');
  };

  useEffect(() => {
    if (activeStep === -1 || !isSimulating) return;

    const timer = setTimeout(() => {
      const nextStep = activeStep + 1;

      if (activeStep === 1) {
        setLogs(prev => [...prev, '🛡️ Controller: Received request. Calling UserService...']);
      }
      if (activeStep === 2) {
        setLogs(prev => [...prev, '🍳 Service: Executing business logic...']);
      }
      if (activeStep === 3) {
        const ex = exceptionLabels[exceptionType];
        setLogs(prev => [...prev, `💥 EXCEPTION: ${ex.error}`]);
      }
      if (activeStep === 4) {
        if (hasMiddleware) {
          const ex = exceptionLabels[exceptionType];
          setLogs(prev => [
            ...prev,
            '🚑 ExceptionMiddleware: Exception caught!',
            `📝 Logger: _logger.LogError("${ex.error.substring(0, 40)}...")`,
            `✅ Response: { "message": "Something went wrong." } [${ex.code}]`
          ]);
          setResponse({ type: 'friendly', code: ex.code, body: '{ "message": "Something went wrong." }' });
        } else {
          const ex = exceptionLabels[exceptionType];
          setLogs(prev => [
            ...prev,
            '💀 NO MIDDLEWARE: Exception unhandled!',
            `🚨 Stack Trace EXPOSED to client:`,
            `   at UserService.GetAllUsers() in /src/Services/UserService.cs:line 42`,
            `   at UserController.GetUsers() in /src/Controllers/UserController.cs:line 18`,
            `   ${ex.error}`
          ]);
          setResponse({
            type: 'ugly',
            code: 500,
            body: `500 Internal Server Error\n\n${ex.error}\n   at UserService.GetAllUsers() in /src/Services/UserService.cs:line 42\n   at UserController.GetUsers() in /src/Controllers/UserController.cs:line 18\n   at Microsoft.AspNetCore.Mvc.Infrastructure.ActionMethodExecutor`
          });
        }
      }

      if (nextStep >= steps.length) {
        setIsSimulating(false);
        setLog(hasMiddleware
          ? '✅ Exception handled gracefully. Customer received a friendly response.'
          : '💀 Application exposed internal details. Stack trace leaked to the browser!'
        );
      } else {
        setActiveStep(nextStep);
        setLog(`Processing: ${steps[nextStep].title}`);
      }
    }, 1100);

    return () => clearTimeout(timer);
  }, [activeStep, isSimulating, hasMiddleware, exceptionType]);

  const handleReset = () => {
    setActiveStep(-1);
    setIsSimulating(false);
    setLogs([]);
    setResponse(null);
    setLog('Simulator reset. Choose settings and trigger an exception.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Exception Settings</h4>

            {/* Middleware Toggle */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Exception Middleware</span>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={() => { setHasMiddleware(true); handleReset(); }}
                  disabled={isSimulating}
                  className={`py-2 text-[10px] font-bold rounded-lg border transition cursor-pointer ${
                    hasMiddleware
                      ? 'bg-emerald-950/30 border-emerald-500/40 text-emerald-450'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  🚑 Enabled
                </button>
                <button
                  onClick={() => { setHasMiddleware(false); handleReset(); }}
                  disabled={isSimulating}
                  className={`py-2 text-[10px] font-bold rounded-lg border transition cursor-pointer ${
                    !hasMiddleware
                      ? 'bg-red-950/30 border-red-500/40 text-red-400'
                      : 'border-slate-800 text-slate-500 hover:border-slate-700'
                  }`}
                >
                  💀 Disabled
                </button>
              </div>
            </div>

            {/* Exception Type */}
            <div className="space-y-1.5">
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Exception Type</span>
              <div className="space-y-1.5">
                {Object.entries(exceptionLabels).map(([key, val]) => (
                  <button
                    key={key}
                    onClick={() => { setExceptionType(key); handleReset(); }}
                    disabled={isSimulating}
                    className={`w-full py-1.5 text-[10px] font-bold rounded-lg border transition cursor-pointer text-left px-3 ${
                      exceptionType === key
                        ? 'bg-sky-950/30 border-sky-500/40 text-sky-400'
                        : 'border-slate-800 text-slate-500 hover:border-slate-700'
                    }`}
                  >
                    {val.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleTrigger}
              disabled={isSimulating}
              className="w-full py-2 bg-red-500 text-white font-bold text-xs rounded-lg hover:bg-red-400 transition cursor-pointer disabled:opacity-40"
            >
              🔥 Trigger Exception
            </button>
          </div>
        </div>

        {/* Visualizer Flow */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Request Pipeline</h4>
            <div className="space-y-2">
              {steps.map((step, idx) => {
                const isActive = activeStep === idx;
                const isPassed = activeStep > idx && activeStep !== -1;
                const isException = idx === 3 && (isPassed || isActive);
                const isCrash = idx === 4 && !hasMiddleware && (isPassed || (activeStep === 4 && !isSimulating));

                return (
                  <div key={idx}>
                    <div className={`p-2.5 rounded-lg border transition-all duration-300 flex items-center justify-between ${
                      isActive
                        ? isException
                          ? 'border-red-500/60 bg-red-950/30 shadow-md ring-1 ring-red-500/20'
                          : 'border-primary bg-sky-950/20 shadow-md ring-1 ring-primary/20'
                        : isCrash
                          ? 'border-red-500/40 bg-red-950/20'
                          : isPassed
                            ? 'border-slate-850 bg-slate-900/20 opacity-60'
                            : 'border-slate-900 bg-slate-950/20'
                    }`}>
                      <div className="flex items-center gap-3">
                        <span className="text-base">{step.icon}</span>
                        <div>
                          <div className={`text-xs font-bold ${isActive ? (isException ? 'text-red-400' : 'text-primary') : isCrash ? 'text-red-400' : 'text-slate-400'}`}>{step.title}</div>
                          <div className="text-[10px] text-slate-550">{step.desc}</div>
                        </div>
                      </div>
                      <div className="text-right">
                        {isActive && !isException && <span className="text-[9px] font-bold text-primary animate-pulse">PROCESSING</span>}
                        {isActive && isException && <span className="text-[9px] font-bold text-red-400 animate-pulse">THROWN!</span>}
                        {isPassed && !isCrash && <span className="text-[9px] text-slate-650 font-bold">✓</span>}
                        {isCrash && <span className="text-[9px] text-red-400 font-bold">💀 CRASH</span>}
                      </div>
                    </div>
                    {idx < steps.length - 1 && (
                      <div className="flex justify-center my-0.5">
                        <span className={`text-[10px] ${isActive ? (isException ? 'text-red-400 animate-pulse' : 'text-primary animate-pulse') : 'text-slate-800'}`}>▼</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Response Preview */}
          {response && (
            <div className={`mt-4 p-3 rounded-lg border font-mono text-[9px] ${
              response.type === 'friendly'
                ? 'bg-emerald-950/20 border-emerald-500/30'
                : 'bg-red-950/20 border-red-500/30'
            }`}>
              <div className="flex justify-between items-center mb-1.5">
                <span className={`font-bold text-[10px] ${response.type === 'friendly' ? 'text-emerald-400' : 'text-red-400'}`}>
                  {response.type === 'friendly' ? '✅ Customer Response' : '💀 Raw Stack Trace'}
                </span>
                <span className={`text-[9px] font-bold ${response.code === 500 ? 'text-red-400' : 'text-amber-400'}`}>
                  HTTP {response.code}
                </span>
              </div>
              <pre className={`whitespace-pre-wrap leading-relaxed ${response.type === 'friendly' ? 'text-emerald-300' : 'text-red-300'}`}>
                {response.body}
              </pre>
            </div>
          )}

          {/* Console logs */}
          <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[9px] max-h-[120px] overflow-y-auto mt-3 space-y-0.5">
            {logs.map((logStr, i) => {
              const isError = logStr.includes('EXCEPTION') || logStr.includes('EXPOSED') || logStr.includes('NO MIDDLEWARE') || logStr.includes('Stack');
              const isSuccess = logStr.includes('caught') || logStr.includes('Logger') || logStr.includes('Response:');
              return (
                <div key={i} className={isError ? 'text-red-400' : isSuccess ? 'text-emerald-450' : 'text-sky-405'}>
                  {logStr}
                </div>
              );
            })}
            {logs.length === 0 && <span className="text-slate-700 italic">Console is empty. Trigger an exception to begin.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 75. ASP.NET Core Logging Demo (Episode 75)
function AspNetLoggingDemo() {
  const [logs, setLogs] = useState([]);
  const [filter, setFilter] = useState('all'); // 'all', 'info', 'warning', 'error', 'critical'
  const [isRunning, setIsRunning] = useState(false);
  const [eventIndex, setEventIndex] = useState(0);
  const [log, setLog] = useState('Click "Start CCTV Feed" to simulate real-time application logging.');

  const events = [
    { time: '09:00:01', level: 'info', source: 'Middleware', message: 'HTTP GET /api/users received from 192.168.1.45' },
    { time: '09:00:02', level: 'info', source: 'UserController', message: 'GetUsers() action invoked' },
    { time: '09:00:02', level: 'info', source: 'UserService', message: 'Fetching all users from database...' },
    { time: '09:00:03', level: 'info', source: 'UserRepository', message: 'Executing SELECT * FROM Users' },
    { time: '09:00:04', level: 'info', source: 'UserService', message: 'Found {Count: 42} users successfully' },
    { time: '09:00:05', level: 'info', source: 'Middleware', message: 'HTTP 200 OK returned in 312ms' },
    { time: '09:01:00', level: 'info', source: 'Middleware', message: 'HTTP POST /api/orders received from 10.0.0.12' },
    { time: '09:01:01', level: 'warning', source: 'OrderService', message: 'Stock running low: Only 2 Burgers remaining' },
    { time: '09:01:02', level: 'info', source: 'OrderService', message: 'User {UserId: 1023} placed order {OrderId: 5567}' },
    { time: '09:02:00', level: 'info', source: 'Middleware', message: 'HTTP GET /api/payments/status received' },
    { time: '09:02:01', level: 'error', source: 'PaymentService', message: 'Payment gateway timeout after 30000ms for OrderId: 5567' },
    { time: '09:02:01', level: 'error', source: 'ExceptionMiddleware', message: 'SqlException: Connection to payment DB failed' },
    { time: '09:03:00', level: 'warning', source: 'HealthCheck', message: 'Database response time exceeded 5000ms threshold' },
    { time: '09:04:00', level: 'critical', source: 'Kestrel', message: 'Memory usage at 95%! Application may become unresponsive' },
    { time: '09:04:30', level: 'info', source: 'Middleware', message: 'HTTP GET /api/menu received from 172.16.0.8' },
    { time: '09:04:31', level: 'info', source: 'MenuService', message: 'Returning cached menu (TTL: 300s)' }
  ];

  const badLogExamples = [
    { message: '_logger.LogInformation("Password123!")', why: 'Raw password logged!' },
    { message: '_logger.LogInformation(jwtToken)', why: 'JWT token exposed in logs!' },
    { message: '_logger.LogInformation("CC: 4532-XXXX-XXXX-1234")', why: 'Credit card number logged!' }
  ];

  const handleStart = () => {
    setIsRunning(true);
    setEventIndex(0);
    setLogs([]);
    setLog('📹 CCTV Feed active — recording events...');
  };

  useEffect(() => {
    if (!isRunning || eventIndex >= events.length) {
      if (eventIndex >= events.length && isRunning) {
        setIsRunning(false);
        setLog('📹 CCTV Feed complete. Use the filter to search by log level.');
      }
      return;
    }

    const timer = setTimeout(() => {
      setLogs(prev => [...prev, events[eventIndex]]);
      setEventIndex(prev => prev + 1);
    }, 600);

    return () => clearTimeout(timer);
  }, [isRunning, eventIndex]);

  const handleReset = () => {
    setIsRunning(false);
    setEventIndex(0);
    setLogs([]);
    setLog('Simulator reset. Click Start CCTV Feed to begin.');
  };

  const getLevelStyle = (level) => {
    switch (level) {
      case 'info': return { bg: 'bg-sky-950/30', border: 'border-sky-500/30', text: 'text-sky-400', badge: 'ℹ️ INFO' };
      case 'warning': return { bg: 'bg-amber-950/30', border: 'border-amber-500/30', text: 'text-amber-400', badge: '⚠️ WARN' };
      case 'error': return { bg: 'bg-red-950/30', border: 'border-red-500/30', text: 'text-red-400', badge: '❌ ERROR' };
      case 'critical': return { bg: 'bg-purple-950/30', border: 'border-purple-500/30', text: 'text-purple-400', badge: '☠️ CRITICAL' };
      default: return { bg: 'bg-slate-950/30', border: 'border-slate-500/30', text: 'text-slate-400', badge: 'LOG' };
    }
  };

  const filteredLogs = filter === 'all' ? logs : logs.filter(l => l.level === filter);

  const levelCounts = {
    info: logs.filter(l => l.level === 'info').length,
    warning: logs.filter(l => l.level === 'warning').length,
    error: logs.filter(l => l.level === 'error').length,
    critical: logs.filter(l => l.level === 'critical').length
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">📹 CCTV Controls</h4>

            {/* Level Counters */}
            <div className="grid grid-cols-2 gap-2">
              {[
                { key: 'info', label: 'ℹ️ Info', color: 'text-sky-400' },
                { key: 'warning', label: '⚠️ Warn', color: 'text-amber-400' },
                { key: 'error', label: '❌ Error', color: 'text-red-400' },
                { key: 'critical', label: '☠️ Crit', color: 'text-purple-400' }
              ].map(lv => (
                <button
                  key={lv.key}
                  onClick={() => setFilter(filter === lv.key ? 'all' : lv.key)}
                  className={`p-2 rounded-lg border text-center transition cursor-pointer ${
                    filter === lv.key
                      ? 'border-primary bg-sky-950/20'
                      : 'border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className={`text-sm font-bold ${lv.color}`}>{levelCounts[lv.key]}</div>
                  <div className="text-[8px] text-slate-550 font-bold uppercase">{lv.label}</div>
                </button>
              ))}
            </div>

            <button
              onClick={handleStart}
              disabled={isRunning}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Start CCTV Feed
            </button>
            <button
              onClick={handleReset}
              className="w-full py-1 bg-slate-900 border border-slate-800 text-slate-450 font-bold text-[10px] rounded-lg hover:border-slate-700 transition cursor-pointer"
            >
              Reset
            </button>

            {/* Bad Logging Warning */}
            <div className="bg-red-950/20 border border-red-500/20 rounded-lg p-2.5 space-y-1.5">
              <span className="text-[9px] text-red-400 font-bold uppercase">❌ Never Log These</span>
              {badLogExamples.map((bad, i) => (
                <div key={i} className="text-[8px] font-mono">
                  <div className="text-red-300">{bad.message}</div>
                  <div className="text-red-500/70">↳ {bad.why}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Log Feed */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4">
              <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Live Log Feed</h4>
              <div className="flex items-center gap-2">
                {isRunning && <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse"></span>}
                <span className="text-[9px] text-slate-550 font-bold uppercase">
                  {isRunning ? 'RECORDING' : filteredLogs.length > 0 ? `${filteredLogs.length} entries` : 'IDLE'}
                </span>
              </div>
            </div>

            <div className="space-y-1.5 max-h-[320px] overflow-y-auto">
              {filteredLogs.map((entry, idx) => {
                const style = getLevelStyle(entry.level);
                return (
                  <div key={idx} className={`p-2 rounded-lg border ${style.bg} ${style.border} flex items-start gap-2.5 transition-all duration-200`}>
                    <span className="text-[8px] text-slate-600 font-mono shrink-0 mt-0.5">{entry.time}</span>
                    <span className={`text-[8px] font-bold shrink-0 ${style.text}`}>{style.badge}</span>
                    <div className="min-w-0">
                      <span className="text-[9px] text-slate-500 font-bold">[{entry.source}]</span>
                      <span className={`text-[9px] ml-1.5 ${style.text}`}>{entry.message}</span>
                    </div>
                  </div>
                );
              })}
              {filteredLogs.length === 0 && (
                <div className="text-center py-8">
                  <span className="text-slate-700 text-[10px] italic">
                    {logs.length === 0 ? '📹 No recordings yet. Start the feed.' : 'No entries match the selected filter.'}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 83. Next.js Server vs Client Components Demo (Episode 83)
function NextJsServerClientDemo() {
  const [isServerCompiled, setIsServerCompiled] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [cartCount, setCartCount] = useState(0);
  const [cartAlert, setCartAlert] = useState('');
  const [log, setLog] = useState('Click "Prepare Package" to simulate RSC render, or use RCC interactive counter buttons.');

  const handlePreparePackage = () => {
    setIsServerCompiled(true);
    setLog('🏭 Server Component (RSC) re-fetched database data on the backend. Zero JS shipped for this.');
  };

  const handleAddToCart = () => {
    setCartCount(prev => prev + quantity);
    setCartAlert(`🛒 Added ${quantity} items to delivery queue!`);
    setLog('🚚 Client Component (RCC) clicked! Triggered state updates and event handlers in browser.');
    setTimeout(() => setCartAlert(''), 3000);
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Operations Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🏭 Operations Desk</h4>

            {/* RSC Actions */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block font-mono">Server Operations (RSC)</span>
              <button
                onClick={handlePreparePackage}
                className="w-full py-2 bg-slate-900 border border-slate-800 text-xs font-bold rounded-lg text-slate-350 hover:bg-slate-850 hover:text-white transition cursor-pointer"
              >
                Prepare Package (Simulate Server Render)
              </button>
            </div>

            {/* RCC Actions */}
            <div className="space-y-3 p-3 rounded-lg bg-slate-950 border border-slate-900">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block font-mono">Client Interactions (RCC)</span>
              
              {/* Counter quantity */}
              <div className="flex justify-between items-center text-xs text-slate-400">
                <span>Set Quantity:</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      setQuantity(prev => Math.max(1, prev - 1));
                      setLog('🚚 RCC state update: decremented quantity.');
                    }}
                    className="w-6 h-6 bg-slate-900 border border-slate-850 rounded flex items-center justify-center font-bold hover:border-slate-700 cursor-pointer"
                  >
                    -
                  </button>
                  <span className="font-mono text-white font-bold">{quantity}</span>
                  <button
                    onClick={() => {
                      setQuantity(prev => prev + 1);
                      setLog('🚚 RCC state update: incremented quantity.');
                    }}
                    className="w-6 h-6 bg-slate-900 border border-slate-850 rounded flex items-center justify-center font-bold hover:border-slate-700 cursor-pointer"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={handleAddToCart}
                className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer"
              >
                Add to Delivery Cart
              </button>
            </div>
          </div>
        </div>

        {/* Viewport Dashboard */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[380px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Rendering Architecture Viewport</h4>
            
            {/* Viewport */}
            <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 min-h-[260px] flex flex-col gap-4 font-sans justify-between">
              
              {/* Loaded Product page representation */}
              <div className="space-y-4">
                
                {/* 1. Sibling Component (Server component detail card) */}
                <div className="border border-sky-500/20 bg-sky-950/5 rounded-lg p-3.5 relative">
                  <div className="absolute top-2 right-2 text-[8px] font-mono text-sky-400 bg-sky-950/60 px-1.5 py-0.5 rounded border border-sky-900/40">
                    🏭 Server Component
                  </div>
                  <h6 className="text-[10px] text-sky-400 font-mono mb-1 font-bold">ProductDetails.tsx</h6>
                  <h5 className="text-xs font-bold text-white">🚚 CodeVerse Elite Courier Bike</h5>
                  <p className="text-[10px] text-slate-450 mt-1">
                    Heavy data fetched directly on server (Weight: 14kg, Chassis: Alloy Steel). Secure token keys verified. Zero JavaScript bundle sent to browser.
                  </p>
                </div>

                {/* 2. Client Boundary component */}
                <div className="border border-emerald-500/20 bg-emerald-950/5 rounded-lg p-3.5 relative">
                  <div className="absolute top-2 right-2 text-[8px] font-mono text-emerald-450 bg-emerald-950/60 px-1.5 py-0.5 rounded border border-emerald-900/40">
                    🚚 Client Component
                  </div>
                  <h6 className="text-[10px] text-emerald-450 font-mono mb-1 font-bold">AddToCartButton.tsx ('use client')</h6>
                  
                  <div className="flex justify-between items-center mt-2.5">
                    <div className="text-[10px] text-slate-400">
                      Active cart count: <span className="font-bold text-white font-mono">{cartCount}</span>
                    </div>
                    <span className="text-[9px] bg-slate-900 border border-slate-850 px-2.5 py-1 rounded text-white font-bold">
                      Interactive Area (onClick)
                    </span>
                  </div>

                  {cartAlert && (
                    <div className="mt-2.5 text-[9px] bg-emerald-950/40 border border-emerald-900 text-emerald-450 px-2 py-1 rounded animate-pulse">
                      {cartAlert}
                    </div>
                  )}
                </div>
              </div>

              {/* Explainer Footer */}
              <div className="bg-slate-900/50 p-2.5 rounded-lg border border-slate-900 text-[10px] text-slate-450 leading-relaxed font-mono">
                📝 <span className="text-white">Hybrid Hydration Rule:</span> Server Component compiles static details in 14ms. Client Component handles interactions securely.
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 76. ASP.NET Core Health Checks Demo (Episode 76)
function AspNetHealthChecksDemo() {
  const [dbHealthy, setDbHealthy] = useState(true);
  const [redisHealthy, setRedisHealthy] = useState(true);
  const [diskHealthy, setDiskHealthy] = useState(true);
  const [apiHealthy, setApiHealthy] = useState(true);
  const [queryLogs, setQueryLogs] = useState([]);
  const [queriedResult, setQueriedResult] = useState(null);
  const [isSimulating, setIsSimulating] = useState(false);
  const [log, setLog] = useState('Toggle systems to break/fix them, then query the /health endpoint.');

  const handleQuery = () => {
    setIsSimulating(true);
    setQueryLogs([
      '🩺 Health Probe: Dispatching GET /health request...',
      `🔍 Testing "sqlserver" dependency... ${dbHealthy ? '✅ OK' : '❌ FAILED'}`,
      `🔍 Testing "redis" dependency... ${redisHealthy ? '✅ OK' : '❌ FAILED'}`,
      `🔍 Testing "disk_space" dependency... ${diskHealthy ? '✅ OK' : '❌ FAILED'}`,
      `🔍 Testing "payment_api" dependency... ${apiHealthy ? '✅ OK' : '❌ FAILED'}`
    ]);

    setTimeout(() => {
      const overallHealthy = dbHealthy && redisHealthy && diskHealthy && apiHealthy;
      setQueriedResult({
        status: overallHealthy ? 'Healthy' : 'Unhealthy',
        code: overallHealthy ? 200 : 503,
        details: {
          sqlserver: dbHealthy ? 'Healthy' : 'Unhealthy (Connection Timeout)',
          redis: redisHealthy ? 'Healthy' : 'Unhealthy (Ping Failure)',
          disk_space: diskHealthy ? 'Healthy' : 'Unhealthy (Disk Full > 98%)',
          payment_api: apiHealthy ? 'Healthy' : 'Unhealthy (HTTP 500 Internal Error)'
        }
      });
      setIsSimulating(false);
      setLog(overallHealthy
        ? '🟢 Status: 200 OK. Infrastructure routed traffic normally.'
        : '🔴 Status: 503 Service Unavailable. Kubernetes removed container from active pool!'
      );
    }, 1000);
  };

  const handleReset = () => {
    setDbHealthy(true);
    setRedisHealthy(true);
    setDiskHealthy(true);
    setApiHealthy(true);
    setQueryLogs([]);
    setQueriedResult(null);
    setLog('System state restored. Everything is healthy.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Health Inspector Panel</h4>

            <div className="space-y-2.5">
              <span className="text-[10px] text-slate-555 font-bold uppercase tracking-wider block">Dependency Toggles</span>
              
              {/* SQL Server Toggle */}
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-900">
                <span className="text-xs text-slate-400">Database (SQL Server)</span>
                <button
                  onClick={() => setDbHealthy(!dbHealthy)}
                  className={`px-2 py-0.5 text-[9px] font-bold rounded cursor-pointer transition ${
                    dbHealthy ? 'bg-emerald-950/40 text-emerald-450 border border-emerald-500/20' : 'bg-red-950/40 text-red-400 border border-red-500/20'
                  }`}
                >
                  {dbHealthy ? 'ONLINE' : 'OFFLINE'}
                </button>
              </div>

              {/* Redis Toggle */}
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-900">
                <span className="text-xs text-slate-400">Cache (Redis Store)</span>
                <button
                  onClick={() => setRedisHealthy(!redisHealthy)}
                  className={`px-2 py-0.5 text-[9px] font-bold rounded cursor-pointer transition ${
                    redisHealthy ? 'bg-emerald-950/40 text-emerald-450 border border-emerald-500/20' : 'bg-red-950/40 text-red-400 border border-red-500/20'
                  }`}
                >
                  {redisHealthy ? 'ONLINE' : 'OFFLINE'}
                </button>
              </div>

              {/* Disk Space Toggle */}
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-900">
                <span className="text-xs text-slate-400">Server Disk Space</span>
                <button
                  onClick={() => setDiskHealthy(!diskHealthy)}
                  className={`px-2 py-0.5 text-[9px] font-bold rounded cursor-pointer transition ${
                    diskHealthy ? 'bg-emerald-950/40 text-emerald-450 border border-emerald-500/20' : 'bg-red-950/40 text-red-400 border border-red-500/20'
                  }`}
                >
                  {diskHealthy ? 'OK (25% Full)' : 'FULL (99% Full)'}
                </button>
              </div>

              {/* Payment API Toggle */}
              <div className="flex items-center justify-between p-2 rounded-lg bg-slate-950 border border-slate-900">
                <span className="text-xs text-slate-400">Payment Gateway API</span>
                <button
                  onClick={() => setApiHealthy(!apiHealthy)}
                  className={`px-2 py-0.5 text-[9px] font-bold rounded cursor-pointer transition ${
                    apiHealthy ? 'bg-emerald-950/40 text-emerald-450 border border-emerald-500/20' : 'bg-red-950/40 text-red-400 border border-red-500/20'
                  }`}
                >
                  {apiHealthy ? 'REACHABLE' : 'UNREACHABLE'}
                </button>
              </div>
            </div>

            <button
              onClick={handleQuery}
              disabled={isSimulating}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Query /health Probe
            </button>
            <button
              onClick={handleReset}
              className="w-full py-1 bg-slate-900 border border-slate-800 text-slate-450 font-bold text-[10px] rounded-lg hover:border-slate-700 transition cursor-pointer"
            >
              Reset Status
            </button>
          </div>
        </div>

        {/* Visualizer Flow & JSON output */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Diagnostics Health Response</h4>
            
            {queriedResult ? (
              <div className="space-y-4">
                {/* Result header */}
                <div className={`p-4 rounded-xl border flex items-center justify-between ${
                  queriedResult.status === 'Healthy'
                    ? 'bg-emerald-950/20 border-emerald-500/30'
                    : 'bg-red-950/20 border-red-500/30'
                }`}>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{queriedResult.status === 'Healthy' ? '🟢' : '🔴'}</span>
                    <div>
                      <div className={`text-sm font-bold ${queriedResult.status === 'Healthy' ? 'text-emerald-400' : 'text-red-400'}`}>
                        {queriedResult.status.toUpperCase()}
                      </div>
                      <div className="text-[10px] text-slate-500">Diagnostics Response Payload</div>
                    </div>
                  </div>
                  <div className="text-right font-mono font-bold text-xs">
                    HTTP {queriedResult.code}
                  </div>
                </div>

                {/* Kubernetes alert */}
                <div className={`p-2.5 rounded-lg border text-[10px] flex items-center gap-2 ${
                  queriedResult.status === 'Healthy'
                    ? 'bg-emerald-950/10 border-emerald-500/10 text-emerald-450'
                    : 'bg-red-950/10 border-red-500/10 text-red-400 font-semibold'
                }`}>
                  <span>⚙️</span>
                  <span>
                    {queriedResult.status === 'Healthy'
                      ? 'Kubernetes Health Check: Container is Liveness & Readiness verified. Healthy status logged.'
                      : 'Kubernetes Health Check Warning: Readiness probe failed! Container removed from traffic pool.'}
                  </span>
                </div>

                {/* JSON Body */}
                <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[9px] text-slate-400">
                  <span className="text-[8px] text-slate-550 font-bold block uppercase mb-1">JSON Payload</span>
                  <pre className="overflow-x-auto leading-relaxed">
                    {JSON.stringify(queriedResult, null, 2)}
                  </pre>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-16 text-center border border-dashed border-slate-800 rounded-xl">
                <span className="text-2xl mb-2">🩺</span>
                <span className="text-[11px] text-slate-500 italic">No health checks queried yet. Trigger the probe to see status.</span>
              </div>
            )}
          </div>

          {/* Console logs */}
          <div className="bg-slate-950 p-2.5 rounded-lg border border-slate-900 font-mono text-[9px] max-h-[100px] overflow-y-auto mt-4 space-y-0.5">
            {queryLogs.map((logStr, i) => {
              const isFail = logStr.includes('FAILED');
              const isOk = logStr.includes('OK');
              return (
                <div key={i} className={isFail ? 'text-red-400' : isOk ? 'text-emerald-450' : 'text-sky-405'}>
                  {logStr}
                </div>
              );
            })}
            {queryLogs.length === 0 && <span className="text-slate-700 italic">Console is empty. Query the /health endpoint.</span>}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 77. Next.js Why Framework Demo (Episode 77)
function NextJsWhyNextDemo() {
  const [activeTab, setActiveTab] = useState('react'); // 'react' or 'nextjs'
  const [isSimulating, setIsSimulating] = useState(false);
  const [step, setStep] = useState(0); // 0: Idle, 1: Request, 2: Server prep, 3: Transmission, 4: Browser Mount / Render, 5: Hydrated / Done
  const [logs, setLogs] = useState([]);
  const [seoScore, setSeoScore] = useState(0);
  const [loadTime, setLoadTime] = useState(0);
  const [log, setLog] = useState('Click "Simulate Delivery" to trace the rendering lifecycle.');

  const runSimulation = () => {
    setIsSimulating(true);
    setStep(1);
    setLogs([`📱 Client: GET request sent to server...`]);
    setSeoScore(0);
    setLoadTime(0);

    if (activeTab === 'react') {
      // React Pipeline
      setTimeout(() => {
        setStep(2);
        setLogs(prev => [...prev, '📦 Server: Returning minimal index.html shell containing only <div id="root"></div>']);
      }, 800);

      setTimeout(() => {
        setStep(3);
        setLogs(prev => [...prev, '🚚 Network: Downloading JavaScript bundles and CSS rules...']);
      }, 1600);

      setTimeout(() => {
        setStep(4);
        setLogs(prev => [
          ...prev,
          '⚙️ Browser: React bundle mounted. Initializing virtual DOM...',
          '🔌 Browser: Requesting API data for "/api/pizza"... [Loading state active]'
        ]);
        setLoadTime(2.8);
      }, 2400);

      setTimeout(() => {
        setStep(5);
        setLogs(prev => [
          ...prev,
          '🍕 Browser: API returned pizza list. Rendering menu elements.',
          '⚠️ Google Crawler Index: [WARN] Crawler scanned page before JS execution. Found empty shell. SEO Visibility degraded!'
        ]);
        setSeoScore(30);
        setIsSimulating(false);
        setLog('⚠️ CSR completed. Empty initial payload resulted in slow load and bad SEO score.');
      }, 3500);

    } else {
      // Next.js Pipeline
      setTimeout(() => {
        setStep(2);
        setLogs(prev => [...prev, '🏭 Next.js Server: Pre-rendering active. Fetching pizza database rules...']);
      }, 800);

      setTimeout(() => {
        setStep(3);
        setLogs(prev => [...prev, '🍕 Next.js Server: Injected database data directly into pre-built HTML template.']);
      }, 1600);

      setTimeout(() => {
        setStep(4);
        setLogs(prev => [
          ...prev,
          '🚚 Network: Sending fully packed HTML package with data included.',
          '📱 Browser: Received pre-rendered HTML. Displayed menu immediately!'
        ]);
        setLoadTime(0.4);
      }, 2400);

      setTimeout(() => {
        setStep(5);
        setLogs(prev => [
          ...prev,
          '⚙️ Browser: Hydration complete. Page interactive.',
          '✅ Google Crawler Index: [SUCCESS] Rich content detected in initial payload. SEO Index score: 100/100'
        ]);
        setSeoScore(100);
        setIsSimulating(false);
        setLog('✅ SSR completed. Pre-rendered HTML resulted in instant display and perfect SEO score.');
      }, 3500);
    }
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    setStep(0);
    setLogs([]);
    setSeoScore(0);
    setLoadTime(0);
    setLog(`Swapped to ${tab === 'react' ? 'React CSR' : 'Next.js SSR'} pipeline. Click Simulate to start.`);
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls and Pipeline Selection */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">Delivery Mode</h4>

            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={() => handleTabChange('react')}
                disabled={isSimulating}
                className={`py-2 text-[10px] font-bold rounded-lg border transition cursor-pointer ${
                  activeTab === 'react'
                    ? 'bg-sky-950/30 border-primary text-primary'
                    : 'border-slate-800 text-slate-500 hover:border-slate-700'
                }`}
              >
                ⚛️ React CSR
              </button>
              <button
                onClick={() => handleTabChange('nextjs')}
                disabled={isSimulating}
                className={`py-2 text-[10px] font-bold rounded-lg border transition cursor-pointer ${
                  activeTab === 'nextjs'
                    ? 'bg-sky-950/30 border-emerald-500/40 text-emerald-450'
                    : 'border-slate-800 text-slate-500 hover:border-slate-700'
                }`}
              >
                🚚 Next.js SSR
              </button>
            </div>

            {/* Metrics display */}
            <div className="space-y-2 bg-slate-950 p-3 rounded-lg border border-slate-900">
              <span className="text-[9px] text-slate-550 font-bold uppercase block">Delivery Metrics</span>
              
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">SEO Index Score:</span>
                <span className={`font-bold ${seoScore >= 90 ? 'text-emerald-400' : seoScore > 0 ? 'text-amber-400' : 'text-slate-500'}`}>
                  {seoScore === 0 ? '--' : `${seoScore}/100`}
                </span>
              </div>

              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-400">Time to Display:</span>
                <span className={`font-bold ${loadTime === 0 ? 'text-slate-500' : loadTime <= 0.5 ? 'text-emerald-450' : 'text-amber-450'}`}>
                  {loadTime === 0 ? '--' : `${loadTime}s`}
                </span>
              </div>
            </div>

            {/* Architecture Details */}
            <div className="text-[10px] text-slate-500 leading-relaxed space-y-1.5">
              {activeTab === 'react' ? (
                <>
                  <div className="flex items-center gap-1.5">
                    <span className="text-red-400">❌</span>
                    <span>No pre-rendering (HTML starts empty)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-red-400">❌</span>
                    <span>Search engine bots see no content</span>
                  </div>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-1.5">
                    <span className="text-emerald-400">✅</span>
                    <span>Server pre-rendering (Fully built HTML)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-emerald-400">✅</span>
                    <span>100% SEO friendly index payloads</span>
                  </div>
                </>
              )}
            </div>

            <button
              onClick={runSimulation}
              disabled={isSimulating}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              Simulate Delivery
            </button>
          </div>
        </div>

        {/* Visualizer Flow Pipeline */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Rendering & Transmission Pipeline</h4>
            
            <div className="relative border border-slate-900 bg-slate-950 rounded-xl p-6 overflow-hidden min-h-[180px] flex items-center justify-around">
              {/* Server node */}
              <div className="flex flex-col items-center z-10">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border text-xl ${
                  step === 2 ? 'border-primary bg-sky-950/20 animate-pulse' : 'border-slate-800 bg-slate-900'
                }`}>
                  🏭
                </div>
                <span className="text-[10px] text-slate-500 font-bold mt-1.5">Warehouse (Server)</span>
              </div>

              {/* Delivery truck path */}
              <div className="flex-1 relative flex items-center justify-center h-2 bg-slate-900 mx-4 rounded">
                {step === 3 && (
                  <span className="absolute text-xl animate-bounce" style={{ animationDuration: '0.8s' }}>
                    🚚
                  </span>
                )}
              </div>

              {/* Browser Node */}
              <div className="flex flex-col items-center z-10">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center border text-xl ${
                  step === 4 || step === 5 ? 'border-emerald-500 bg-emerald-950/20' : 'border-slate-800 bg-slate-900'
                }`}>
                  {step === 5 ? (activeTab === 'react' ? '🍕' : '🍕') : '📦'}
                </div>
                <span className="text-[10px] text-slate-500 font-bold mt-1.5">Client (Browser)</span>
              </div>

              {/* Overlay display showing status of payload */}
              {step > 1 && (
                <div className="absolute bottom-2 left-6 right-6 flex justify-between text-[9px] text-slate-500 font-mono">
                  <span>
                    Initial Payload: {activeTab === 'react' ? (
                      <code className="text-red-400">&lt;div id="root"&gt;&lt;/div&gt;</code>
                    ) : (
                      <code className="text-emerald-450">&lt;h1&gt;Best Pizza&lt;/h1&gt;</code>
                    )}
                  </span>
                  <span>
                    Rendering: {activeTab === 'react' ? 'Client JS' : 'Server HTML'}
                  </span>
                </div>
              )}
            </div>

            {/* Simulation pipeline logs */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[9px] max-h-[140px] overflow-y-auto mt-4 space-y-0.5">
              {logs.map((logStr, i) => {
                const isWarn = logStr.includes('WARN');
                const isSuccess = logStr.includes('SUCCESS');
                return (
                  <div key={i} className={isWarn ? 'text-amber-400 font-bold' : isSuccess ? 'text-emerald-450 font-bold' : 'text-sky-405'}>
                    {logStr}
                  </div>
                );
              })}
              {logs.length === 0 && <span className="text-slate-700 italic">No logs recorded yet. Start simulation.</span>}
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 78. Next.js File-Based Routing Demo (Episode 78)
function NextJsRoutingDemo() {
  const [folders, setFolders] = useState({
    root: { name: 'app', hasPage: true, path: '/' },
    about: { name: 'about', hasPage: true, path: '/about' },
    products: { name: 'products', hasPage: true, path: '/products' },
    contact: { name: 'contact', hasPage: false, path: '/contact' }, // deliberately false to show 404 due to missing page.tsx
    dashboard: { name: 'dashboard', hasPage: true, path: '/dashboard' },
    dashboardUsers: { name: 'users', parent: 'dashboard', hasPage: true, path: '/dashboard/users' }
  });

  const [currentPath, setCurrentPath] = useState('/');
  const [customFolderName, setCustomFolderName] = useState('');
  const [log, setLog] = useState('Select or create a route folder to navigate.');

  const addCustomFolder = () => {
    if (!customFolderName) return;
    const cleanName = customFolderName.toLowerCase().replace(/[^a-z0-9]/g, '');
    if (folders[cleanName]) {
      setLog(`⚠️ Folder "${cleanName}" already exists!`);
      return;
    }

    setFolders(prev => ({
      ...prev,
      [cleanName]: {
        name: cleanName,
        hasPage: true,
        path: `/${cleanName}`
      }
    }));
    setLog(`✅ Created app/${cleanName}/page.tsx automatically mapping to /${cleanName}`);
    setCustomFolderName('');
  };

  const togglePageFile = (key) => {
    setFolders(prev => {
      const target = prev[key];
      const updated = { ...target, hasPage: !target.hasPage };
      setLog(`🔄 Updated app/${target.name}/${updated.hasPage ? 'page.tsx added' : 'page.tsx removed'}`);
      return { ...prev, [key]: updated };
    });
  };

  // Resolve path
  const resolveRoute = (path) => {
    // Find folder that maps to this path
    const matchedFolder = Object.values(folders).find(f => f.path === path);
    if (!matchedFolder) {
      return { status: 404, message: '404 - Folder not found on route GPS!' };
    }
    if (!matchedFolder.hasPage) {
      return { status: 404, message: '404 - Folder exists but is missing page.tsx leaf node!' };
    }
    return { status: 200, message: `200 OK - Welcome to the /${matchedFolder.name === 'app' ? '' : matchedFolder.name} page!` };
  };

  const routeResult = resolveRoute(currentPath);

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Folder Explorer Tree */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">📁 File Explorer Tree</h4>

            {/* Folder creation control */}
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="New folder name..."
                value={customFolderName}
                onChange={(e) => setCustomFolderName(e.target.value)}
                className="bg-slate-950 border border-slate-800 text-xs px-2.5 py-1.5 rounded-lg text-white w-full focus:outline-none focus:border-primary"
              />
              <button
                onClick={addCustomFolder}
                className="bg-primary text-slate-950 text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-sky-400 cursor-pointer shrink-0"
              >
                + Folder
              </button>
            </div>

            {/* Folder Nodes list */}
            <div className="space-y-2 max-h-[220px] overflow-y-auto pr-1">
              <span className="text-[9px] text-slate-550 font-bold uppercase tracking-wider block">Folder Structure</span>
              
              {/* Root */}
              <div className="pl-2 border-l border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-350">
                  <span className="font-mono">📁 app/</span>
                  <button
                    onClick={() => togglePageFile('root')}
                    className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                      folders.root.hasPage ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400'
                    }`}
                  >
                    {folders.root.hasPage ? 'page.tsx' : 'no page'}
                  </button>
                </div>

                {/* Sub folders */}
                {Object.entries(folders).map(([key, folder]) => {
                  if (key === 'root' || folder.parent) return null;
                  return (
                    <div key={key} className="pl-4 border-l border-slate-800 space-y-1.5">
                      <div className="flex items-center justify-between text-xs text-slate-400">
                        <span className="font-mono">📁 {folder.name}/</span>
                        <button
                          onClick={() => togglePageFile(key)}
                          className={`text-[9px] px-1.5 py-0.5 rounded font-mono cursor-pointer ${
                            folder.hasPage ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400'
                          }`}
                        >
                          {folder.hasPage ? 'page.tsx' : 'no page'}
                        </button>
                      </div>

                      {/* Nested levels */}
                      {Object.entries(folders).map(([subKey, subFolder]) => {
                        if (subFolder.parent !== key) return null;
                        return (
                          <div key={subKey} className="pl-4 border-l border-slate-800 flex items-center justify-between text-xs text-slate-500">
                            <span className="font-mono">📁 {subFolder.name}/</span>
                            <button
                              onClick={() => togglePageFile(subKey)}
                              className={`text-[9px] px-1.5 py-0.5 rounded font-mono cursor-pointer ${
                                subFolder.hasPage ? 'bg-emerald-950 text-emerald-400' : 'bg-red-950 text-red-400'
                              }`}
                            >
                              {subFolder.hasPage ? 'page.tsx' : 'no page'}
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="text-[8px] text-slate-500 leading-relaxed bg-slate-950/50 p-2 rounded-lg border border-slate-900/50">
            ℹ️ <span className="font-bold">Next.js Rule:</span> A folder acts as a route segment only if it contains a <code className="text-primary">page.tsx</code> file.
          </div>
        </div>

        {/* Browser Simulator */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[380px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-3">Browser Router Simulator</h4>
            
            {/* Address Bar */}
            <div className="bg-slate-950 rounded-lg p-2 border border-slate-900 flex items-center gap-2 mb-4 font-mono text-xs">
              <span className="text-slate-500 shrink-0">🔒 localhost:3000</span>
              <select
                value={currentPath}
                onChange={(e) => setCurrentPath(e.target.value)}
                className="bg-transparent text-white focus:outline-none w-full cursor-pointer"
              >
                {Object.values(folders).map(f => (
                  <option key={f.path} value={f.path} className="bg-slate-950 text-white">
                    {f.path}
                  </option>
                ))}
                <option value="/invalid-url" className="bg-slate-950 text-white">/invalid-url</option>
              </select>
            </div>

            {/* Simulating rendering output viewport */}
            <div className="border border-slate-900 bg-slate-950/80 rounded-xl p-6 min-h-[160px] flex flex-col justify-between">
              <div className="flex justify-between items-center text-[10px] text-slate-600 mb-2 font-mono">
                <span>Viewport Status</span>
                <span className={`font-bold ${routeResult.status === 200 ? 'text-emerald-450' : 'text-red-400'}`}>
                  HTTP {routeResult.status}
                </span>
              </div>

              <div className="flex-1 flex flex-col justify-center items-center text-center">
                {routeResult.status === 200 ? (
                  <div className="space-y-2">
                    <span className="text-3xl">📄</span>
                    <h5 className="text-sm font-bold text-white">{routeResult.message}</h5>
                    <p className="text-[10px] text-slate-500">Rendered successfully using Next.js File Routing system.</p>
                  </div>
                ) : (
                  <div className="space-y-2">
                    <span className="text-3xl">⚠️</span>
                    <h5 className="text-sm font-bold text-red-400">{routeResult.message}</h5>
                    <p className="text-[10px] text-slate-500">
                      {currentPath === '/invalid-url' 
                        ? 'This path does not map to any directory in the app/ folder tree.'
                        : 'The directory exists but does not contain a page.tsx entry file.'}
                    </p>
                  </div>
                )}
              </div>

              {/* GPS debug output */}
              <div className="mt-4 pt-3 border-t border-slate-900 flex justify-between items-center text-[9px] font-mono text-slate-550">
                <span>Path matching active...</span>
                <span>Matches: app{currentPath === '/' ? '/page.tsx' : `${currentPath}/page.tsx`}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 79. Next.js Layouts & Nested Layouts Demo (Episode 79)
function NextJsLayoutsDemo() {
  const [currentRoute, setCurrentRoute] = useState('/'); // '/', '/about', '/dashboard', '/dashboard/analytics', '/dashboard/users'
  const [rootNavInput, setRootNavInput] = useState('');
  const [dashboardSidebarInput, setDashboardSidebarInput] = useState('');
  const [log, setLog] = useState('Change paths and note that Root Layout and Dashboard Layout inputs preserve their states.');

  // Simulated render logs
  const getRenderHierarchy = () => {
    switch (currentRoute) {
      case '/':
        return {
          root: true,
          dashboard: false,
          pageName: 'Home Page',
          description: 'Welcome to CodeVerse Delivery homepage.'
        };
      case '/about':
        return {
          root: true,
          dashboard: false,
          pageName: 'About Us Page',
          description: 'Learn about our 5-floor building architecture.'
        };
      case '/dashboard':
        return {
          root: true,
          dashboard: true,
          pageName: 'Dashboard Overview',
          description: 'Main metrics overview.'
        };
      case '/dashboard/analytics':
        return {
          root: true,
          dashboard: true,
          pageName: 'Analytics Metrics',
          description: 'Delivery timelines and customer charts.'
        };
      case '/dashboard/users':
        return {
          root: true,
          dashboard: true,
          pageName: 'Users List',
          description: 'Courier staff and manager profiles.'
        };
      default:
        return { root: true, dashboard: false, pageName: 'Home Page', description: '' };
    }
  };

  const currentLayouts = getRenderHierarchy();

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Navigation Control Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 flex flex-col justify-between min-h-[380px] md:col-span-1">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🏢 Navigation Office</h4>

            {/* Path Selection */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block font-mono">Select Route Path</span>
              {[
                { path: '/', label: '🏠 / (Home)' },
                { path: '/about', label: 'ℹ️ /about (About)' },
                { path: '/dashboard', label: '📊 /dashboard' },
                { path: '/dashboard/analytics', label: '📈 /dashboard/analytics' },
                { path: '/dashboard/users', label: '👥 /dashboard/users' }
              ].map(item => (
                <button
                  key={item.path}
                  onClick={() => {
                    setCurrentRoute(item.path);
                    setLog(`Navigated to ${item.path}. Layout state is preserved.`);
                  }}
                  className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition ${
                    currentRoute === item.path
                      ? 'bg-sky-950/20 border-primary text-primary'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            {/* State Persistence Verification */}
            <div className="space-y-3 p-3 rounded-lg bg-slate-950 border border-slate-900">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">State persistence test</span>
              
              <div className="space-y-1">
                <label className="text-[9px] text-slate-400">Root Navbar Search</label>
                <input
                  type="text"
                  placeholder="Type logo query..."
                  value={rootNavInput}
                  onChange={(e) => setRootNavInput(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 text-xs px-2 py-1 rounded text-white focus:outline-none"
                />
              </div>

              {currentLayouts.dashboard && (
                <div className="space-y-1">
                  <label className="text-[9px] text-slate-400">Dashboard Sidebar Filter</label>
                  <input
                    type="text"
                    placeholder="Filter menu options..."
                    value={dashboardSidebarInput}
                    onChange={(e) => setDashboardSidebarInput(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 text-xs px-2 py-1 rounded text-white focus:outline-none"
                  />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* DOM Visualizer Viewport */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Recursive Layout DOM Visualizer</h4>
            
            {/* Simulated Browser Window */}
            <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 min-h-[260px] flex flex-col">
              {/* Outer Root Layout Layer */}
              <div className="border border-sky-500/20 bg-sky-950/5 rounded-lg p-3 flex-1 flex flex-col">
                <div className="flex justify-between items-center text-[9px] font-mono text-sky-400 mb-2">
                  <span>🧱 app/layout.tsx (Root Layout)</span>
                  {rootNavInput && <span className="text-[8px] bg-sky-950/80 px-1 rounded">Search: {rootNavInput}</span>}
                </div>
                
                {/* Root Navbar */}
                <div className="bg-slate-900 border border-slate-800 p-2 rounded mb-3 flex justify-between items-center text-xs">
                  <span className="font-bold text-white">🚚 CodeVerse HQ</span>
                  <div className="flex gap-3 text-[10px] text-slate-400">
                    <span>Home</span>
                    <span>About</span>
                    <span>Dashboard</span>
                  </div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 flex gap-3">
                  
                  {/* Dashboard Sidebar Nested Layout (if active) */}
                  {currentLayouts.dashboard ? (
                    <div className="border border-emerald-500/30 bg-emerald-950/5 rounded p-3 w-40 flex flex-col justify-between text-xs">
                      <div className="space-y-2">
                        <div className="text-[8px] font-mono text-emerald-450">🧱 dashboard/layout.tsx (Nested)</div>
                        <div className="space-y-1 text-[10px] text-slate-400">
                          <div className="p-1 hover:bg-slate-900 rounded">Overview</div>
                          <div className="p-1 hover:bg-slate-900 rounded">Analytics</div>
                          <div className="p-1 hover:bg-slate-900 rounded">Users</div>
                        </div>
                      </div>
                      {dashboardSidebarInput && (
                        <div className="text-[8px] text-slate-500 italic mt-2">Filter: {dashboardSidebarInput}</div>
                      )}
                    </div>
                  ) : null}

                  {/* Page Leaf Node */}
                  <div className="flex-1 border border-purple-500/30 bg-purple-950/5 rounded p-3 flex flex-col justify-center items-center text-center">
                    <div className="text-[8px] font-mono text-purple-400 mb-2 align-self-start">📄 page.tsx (Leaf Node)</div>
                    <span className="text-2xl mb-1.5">📄</span>
                    <h6 className="text-xs font-bold text-white">{currentLayouts.pageName}</h6>
                    <p className="text-[10px] text-slate-500 mt-1">{currentLayouts.description}</p>
                  </div>
                </div>

                {/* Root Footer */}
                <div className="bg-slate-900/50 border border-slate-900 p-1.5 text-center rounded text-[9px] text-slate-650 mt-3">
                  © 2026 CodeVerse Delivery Headquarters. All rights reserved.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 80. Next.js loading.tsx Demo (Episode 80)
function NextJsLoadingDemo() {
  const [loadMode, setLoadMode] = useState('skeleton'); // 'blank', 'spinner', 'skeleton'
  const [delay, setDelay] = useState(3000); // 3000ms default
  const [loadingState, setLoadingState] = useState('idle'); // 'idle', 'loading', 'loaded'
  const [frustration, setFrustration] = useState(0);
  const [log, setLog] = useState('Select a load mode and click "Fetch Dashboard Data".');

  let loadingInterval = null;

  const triggerFetch = () => {
    setLoadingState('loading');
    setFrustration(0);
    setLog('Fetching async data from database...');

    // Simulate frustration increment
    let timeElapsed = 0;
    const intervalTime = 200;
    const steps = delay / intervalTime;

    const frustrationIncrement = loadMode === 'blank' 
      ? 100 / steps 
      : loadMode === 'spinner'
        ? 35 / steps
        : 10 / steps; // skeletons keep frustration very low

    const interval = setInterval(() => {
      timeElapsed += intervalTime;
      setFrustration(prev => Math.min(100, Math.round(prev + frustrationIncrement)));

      if (timeElapsed >= delay) {
        clearInterval(interval);
        setLoadingState('loaded');
        setLog(`✅ Data fetched in ${delay / 1000}s. Dashboard is fully active.`);
      }
    }, intervalTime);
  };

  const handleModeChange = (mode) => {
    setLoadMode(mode);
    setLoadingState('idle');
    setFrustration(0);
    setLog(`Swapped to ${mode.toUpperCase()} load mode.`);
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">⏳ Loader Configuration</h4>

            {/* Load modes selector */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase block">UX Loader Profile</span>
              <div className="flex flex-col gap-2">
                {[
                  { mode: 'blank', label: '⚪ Blank Page (No loading.tsx)' },
                  { mode: 'spinner', label: '🌀 Standard Spinner Loader' },
                  { mode: 'skeleton', label: '✨ Pulse Skeleton UI' }
                ].map(item => (
                  <button
                    key={item.mode}
                    onClick={() => handleModeChange(item.mode)}
                    disabled={loadingState === 'loading'}
                    className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition ${
                      loadMode === item.mode
                        ? 'bg-sky-950/20 border-primary text-primary'
                        : 'border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Delay Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-[10px] text-slate-400">
                <span>Simulated Latency:</span>
                <span className="font-bold text-primary">{delay / 1000}s</span>
              </div>
              <input
                type="range"
                min="1000"
                max="5000"
                step="1000"
                value={delay}
                onChange={(e) => setDelay(Number(e.target.value))}
                disabled={loadingState === 'loading'}
                className="w-full h-1 bg-slate-900 rounded-lg appearance-none cursor-pointer accent-primary"
              />
            </div>

            {/* Frustration Meter */}
            <div className="space-y-1 bg-slate-950 p-2.5 rounded-lg border border-slate-900">
              <div className="flex justify-between items-center text-[9px] text-slate-450 font-bold uppercase">
                <span>User Frustration:</span>
                <span className={frustration > 60 ? 'text-red-400' : frustration > 25 ? 'text-amber-400' : 'text-emerald-400'}>
                  {frustration}%
                </span>
              </div>
              <div className="w-full bg-slate-900 rounded-full h-1.5 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-200 ${
                    frustration > 60 ? 'bg-red-500' : frustration > 25 ? 'bg-amber-500' : 'bg-emerald-500'
                  }`}
                  style={{ width: `${frustration}%` }}
                />
              </div>
            </div>

            <button
              onClick={triggerFetch}
              disabled={loadingState === 'loading'}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 transition cursor-pointer disabled:opacity-40"
            >
              {loadingState === 'loading' ? 'Fetching...' : 'Fetch /dashboard Data'}
            </button>
          </div>
        </div>

        {/* Viewport Screen */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[380px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Mock Browser Window Viewport</h4>
            
            {/* Viewport content */}
            <div className="bg-slate-950 border border-slate-900 rounded-xl p-5 min-h-[260px] flex flex-col justify-between font-sans">
              
              {loadingState === 'idle' && (
                <div className="flex-1 flex flex-col justify-center items-center text-center py-12">
                  <span className="text-3xl mb-2">🚚</span>
                  <h5 className="text-sm font-bold text-white">CodeVerse Dashboard Portal</h5>
                  <p className="text-[10px] text-slate-550 mt-1">Data is stored on Next.js Server Components. Trigger the load.</p>
                </div>
              )}

              {loadingState === 'loading' && (
                <div className="flex-1 flex flex-col justify-center">
                  {loadMode === 'blank' && (
                    <div className="flex-1 bg-white rounded-lg flex items-center justify-center min-h-[160px] text-slate-900 border border-slate-800 animate-pulse">
                      <span className="text-xs font-mono font-bold tracking-wider text-slate-500">⚪ Blank Screen (User thinks app crashed)</span>
                    </div>
                  )}

                  {loadMode === 'spinner' && (
                    <div className="flex-1 flex flex-col items-center justify-center py-12">
                      <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin mb-3"></div>
                      <span className="text-xs text-slate-400">Loading Dashboard Database records...</span>
                    </div>
                  )}

                  {loadMode === 'skeleton' && (
                    <div className="flex-1 space-y-4 py-2 animate-pulse">
                      {/* Top Bar Skeleton */}
                      <div className="h-6 bg-slate-900 rounded-lg w-1/3"></div>
                      
                      {/* Metrics Skeletons */}
                      <div className="grid grid-cols-3 gap-3">
                        <div className="h-16 bg-slate-900 rounded-lg"></div>
                        <div className="h-16 bg-slate-900 rounded-lg"></div>
                        <div className="h-16 bg-slate-900 rounded-lg"></div>
                      </div>

                      {/* Main Chart Skeleton */}
                      <div className="h-20 bg-slate-900 rounded-lg"></div>
                    </div>
                  )}
                </div>
              )}

              {loadingState === 'loaded' && (
                <div className="flex-1 space-y-4 py-2">
                  {/* Top Bar */}
                  <div className="flex justify-between items-center">
                    <h5 className="text-sm font-bold text-white flex items-center gap-1.5">
                      <span>📊</span>
                      <span>CodeVerse Dashboard Overview</span>
                    </h5>
                    <span className="text-[9px] bg-emerald-950 text-emerald-450 border border-emerald-900/40 px-2 py-0.5 rounded-full font-mono">
                      Connected Live
                    </span>
                  </div>

                  {/* Metrics */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="bg-slate-900 p-3 rounded-lg border border-slate-850">
                      <span className="text-[9px] text-slate-500 uppercase block font-bold">Active Deliveries</span>
                      <span className="text-lg font-bold text-white mt-1 block">142</span>
                    </div>
                    <div className="bg-slate-900 p-3 rounded-lg border border-slate-850">
                      <span className="text-[9px] text-slate-500 uppercase block font-bold">Success Rate</span>
                      <span className="text-lg font-bold text-emerald-450 mt-1 block">99.4%</span>
                    </div>
                    <div className="bg-slate-900 p-3 rounded-lg border border-slate-850">
                      <span className="text-[9px] text-slate-500 uppercase block font-bold">Pending Actions</span>
                      <span className="text-lg font-bold text-amber-450 mt-1 block">18</span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="bg-slate-900/50 p-3 rounded-lg border border-slate-900 text-[10px] text-slate-400 leading-relaxed">
                    ℹ️ <span className="font-semibold text-white">Next.js Hydration Alert:</span> Hydration resolved and completed in 24ms. Shared page boundaries are now completely interactive.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 81. Next.js error.tsx Demo (Episode 81)
function NextJsErrorDemo() {
  const [hasBoundary, setHasBoundary] = useState(true);
  const [crashType, setCrashType] = useState('db_failure'); // 'db_failure', 'api_timeout', 'auth_exception'
  const [appState, setAppState] = useState('normal'); // 'normal', 'crashed'
  const [recoveredText, setRecoveredText] = useState('');
  const [log, setLog] = useState('Toggle the error boundary status, then trigger a simulated crash.');

  const triggerCrash = () => {
    setAppState('crashed');
    setRecoveredText('');
    setLog(`💥 Triggered simulated crash: ${crashType.replace('_', ' ').toUpperCase()}`);
  };

  const handleReset = () => {
    setAppState('normal');
    setRecoveredText('🔄 reset() invoked. Page re-rendered successfully!');
    setLog('✅ Recovered successfully from route exception!');
  };

  const getErrorMessage = () => {
    switch (crashType) {
      case 'db_failure':
        return 'Exception: Connection pool exhausted. Database host is unreachable.';
      case 'api_timeout':
        return 'Exception: Gateway timeout. Stripe payment API endpoint failed to respond within 10000ms.';
      case 'auth_exception':
        return 'Exception: Invalid session checksum. User credentials expired.';
      default:
        return 'Exception: Unknown routing crash occurred.';
    }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🚨 Emergency Controls</h4>

            {/* Error Boundary Toggle */}
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-lg border border-slate-900">
              <span className="text-[10px] text-slate-400 font-bold">error.tsx Enabled:</span>
              <button
                onClick={() => {
                  setHasBoundary(!hasBoundary);
                  setAppState('normal');
                  setLog(`Error boundary ${!hasBoundary ? 'activated' : 'deactivated'}.`);
                }}
                className={`w-12 h-6 rounded-full p-1 cursor-pointer transition ${
                  hasBoundary ? 'bg-primary' : 'bg-slate-800'
                }`}
              >
                <div className={`bg-slate-950 w-4 h-4 rounded-full transition-transform ${
                  hasBoundary ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>

            {/* Crash Type Select */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase block">Simulate Crash Type</span>
              <div className="flex flex-col gap-2">
                {[
                  { type: 'db_failure', label: '🗄️ Database Disconnect' },
                  { type: 'api_timeout', label: '💳 Payment API Timeout' },
                  { type: 'auth_exception', label: '🔑 Invalid Authentication Token' }
                ].map(item => (
                  <button
                    key={item.type}
                    onClick={() => {
                      setCrashType(item.type);
                      setAppState('normal');
                    }}
                    disabled={appState === 'crashed'}
                    className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition ${
                      crashType === item.type
                        ? 'bg-red-950/20 border-red-500/40 text-red-400'
                        : 'border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={triggerCrash}
              disabled={appState === 'crashed'}
              className="w-full py-2 bg-red-650 hover:bg-red-500 text-white font-bold text-xs rounded-lg transition cursor-pointer disabled:opacity-40"
            >
              Trigger System Exception
            </button>
          </div>
        </div>

        {/* Viewport Screen */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[380px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Application Crash Boundary Viewport</h4>
            
            {/* Viewport content */}
            <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 min-h-[260px] flex flex-col justify-between font-sans">
              
              {/* Full App Crash State (No Boundary) */}
              {appState === 'crashed' && !hasBoundary ? (
                <div className="flex-1 bg-white border border-slate-800 rounded-lg p-6 text-slate-900 flex flex-col justify-center items-center text-center">
                  <span className="text-4xl mb-3">💥</span>
                  <h5 className="text-sm font-bold text-red-600">Application crashed completely!</h5>
                  <p className="text-[10px] text-slate-500 max-w-md mt-1">
                    White Screen of Death. All headers, footers, and sidebars are frozen. The client has to reload the page manually.
                  </p>
                  <button 
                    onClick={() => setAppState('normal')}
                    className="mt-4 px-4 py-1.5 bg-slate-900 text-white rounded text-xs hover:bg-slate-850 cursor-pointer"
                  >
                    🔄 Reload Page
                  </button>
                </div>
              ) : (
                /* Protected Layout View (Either normal or isolated crash) */
                <div className="flex-1 flex flex-col border border-slate-900 rounded-lg p-3">
                  {/* Persistent Navbar */}
                  <div className="bg-slate-900 border border-slate-850 p-2.5 rounded mb-3 flex justify-between items-center text-xs">
                    <span className="font-bold text-white flex items-center gap-1.5">
                      <span>🚀</span> CodeVerse HQ
                    </span>
                    <span className="text-[9px] text-slate-555 italic font-mono">Navbar Protected</span>
                  </div>

                  <div className="flex-1 flex gap-3">
                    {/* Persistent Sidebar */}
                    <div className="bg-slate-900/50 border border-slate-900 p-3 rounded w-32 flex flex-col text-[10px] text-slate-500 space-y-1">
                      <span className="font-bold text-[9px] text-slate-450 block uppercase mb-1">Menus</span>
                      <span>Overview</span>
                      <span>Settings</span>
                    </div>

                    {/* Dynamic Inner page segment */}
                    <div className="flex-1 bg-slate-950 border border-slate-900 rounded p-4 flex flex-col justify-center items-center text-center">
                      {appState === 'normal' ? (
                        <div className="space-y-2">
                          <span className="text-3xl">✅</span>
                          <h6 className="text-xs font-bold text-white">System running correctly</h6>
                          <p className="text-[10px] text-slate-500 font-sans">Database and APIs resolved successfully.</p>
                          {recoveredText && (
                            <span className="text-[9px] text-emerald-450 font-mono block mt-2">{recoveredText}</span>
                          )}
                        </div>
                      ) : (
                        /* Isolated Error Boundary card (error.tsx triggered) */
                        <div className="space-y-3 bg-red-950/10 border border-red-900/50 p-4 rounded-lg max-w-sm">
                          <span className="text-2xl">🚨</span>
                          <h6 className="text-xs font-bold text-red-450">Emergency Support Desk (error.tsx)</h6>
                          <p className="text-[9px] text-slate-400 font-mono leading-relaxed bg-slate-950 p-2 rounded border border-slate-900">
                            {getErrorMessage()}
                          </p>
                          <button
                            onClick={handleReset}
                            className="bg-red-800 text-white font-bold text-[10px] px-4 py-1.5 rounded hover:bg-red-700 transition cursor-pointer"
                          >
                            Retry Operation [reset()]
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 82. Next.js not-found.tsx Demo (Episode 82)
function NextJsNotFoundDemo() {
  const [searchId, setSearchId] = useState('');
  const [lookupState, setLookupState] = useState('idle'); // 'idle', 'found', 'notfound'
  const [searchedKey, setSearchedKey] = useState('');
  const [log, setLog] = useState('Type a package ID and click Lookup.');

  const db = {
    '101': { recipient: 'Srinivas Rao', flat: 'Flat 101', item: 'Electronics Package' },
    '102': { recipient: 'Kiran Kumar', flat: 'Flat 102', item: 'Home Kitchen Ware' },
    '103': { recipient: 'Lakshmi Prasanna', flat: 'Flat 103', item: 'Organic Groceries' }
  };

  const handleLookup = (id) => {
    const targetId = (id || searchId).trim();
    if (!targetId) return;

    setSearchedKey(targetId);
    if (db[targetId]) {
      setLookupState('found');
      setLog(`✅ Package found! Renders app/products/[id]/page.tsx successfully.`);
    } else {
      setLookupState('notfound');
      setLog(`📍 Address not found! Next.js redirects to not-found.tsx fallback.`);
    }
  };

  const handleReset = () => {
    setSearchId('');
    setLookupState('idle');
    setLog('Reset search. Enter a package ID to test.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Lookup Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">📍 Courier Directory Search</h4>

            {/* Input form */}
            <div className="space-y-2">
              <label className="text-[10px] text-slate-400 font-bold block">Enter Package Tracking ID</label>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. 101, 102, 999..."
                  value={searchId}
                  onChange={(e) => setSearchId(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 text-xs px-2.5 py-1.5 rounded-lg text-white focus:outline-none focus:border-primary"
                />
                <button
                  onClick={() => handleLookup()}
                  className="bg-primary text-slate-950 text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-sky-400 cursor-pointer shrink-0"
                >
                  Lookup
                </button>
              </div>
            </div>

            {/* Suggestions */}
            <div className="space-y-1.5">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Quick Presets</span>
              <div className="flex flex-wrap gap-1.5">
                {['101', '102', '999'].map(id => (
                  <button
                    key={id}
                    onClick={() => {
                      setSearchId(id);
                      handleLookup(id);
                    }}
                    className="text-[9px] bg-slate-900 border border-slate-800 px-2.5 py-1 rounded text-slate-355 hover:border-slate-700 cursor-pointer"
                  >
                    {id === '999' ? 'ID 999 (Invalid)' : `ID ${id} (Valid)`}
                  </button>
                ))}
              </div>
            </div>

            {/* Flow Explainer card */}
            <div className="p-3 bg-slate-950 rounded-lg border border-slate-900 space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase block">Next.js Routing Logic</span>
              <div className="text-[9px] text-slate-400 space-y-1 font-mono leading-relaxed">
                <div>Route mapping:</div>
                <div className="text-primary">/products/[id]/page.tsx</div>
                <div className="text-slate-550 mt-1">If ID does not exist in DB:</div>
                <div className="text-red-400">notFound() ➔ renders not-found.tsx</div>
              </div>
            </div>
          </div>
        </div>

        {/* Browser viewport */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[380px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Delivery Dispatch Simulator</h4>
            
            {/* Viewport content */}
            <div className="bg-slate-950 border border-slate-900 rounded-xl p-5 min-h-[260px] flex flex-col justify-between font-sans">
              
              {lookupState === 'idle' && (
                <div className="flex-1 flex flex-col justify-center items-center text-center py-12">
                  <span className="text-3xl mb-2">📦</span>
                  <h5 className="text-sm font-bold text-white">Courier Reception Desk</h5>
                  <p className="text-[10px] text-slate-500">Query tracking IDs in the sidebar. System is fully operational.</p>
                </div>
              )}

              {lookupState === 'found' && (
                <div className="flex-1 space-y-4 py-2 font-sans">
                  <div className="flex justify-between items-center text-[10px] text-slate-555 border-b border-slate-900 pb-2">
                    <span>🗺️ app/products/[id]/page.tsx</span>
                    <span className="text-emerald-450 font-bold">200 OK</span>
                  </div>

                  <div className="bg-slate-900/50 p-4 rounded-lg border border-slate-850 space-y-2.5">
                    <div className="flex items-center justify-between text-xs text-white">
                      <span className="text-slate-455 font-bold">Recipient:</span>
                      <span className="font-semibold text-primary">{db[searchedKey]?.recipient}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-white">
                      <span className="text-slate-455 font-bold">Address:</span>
                      <span>{db[searchedKey]?.flat}</span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-white">
                      <span className="text-slate-455 font-bold">Parcel Content:</span>
                      <span className="italic">{db[searchedKey]?.item}</span>
                    </div>
                  </div>
                  <div className="text-[9px] text-slate-500 italic">
                    Successfully loaded via dynamic Route parameters.
                  </div>
                </div>
              )}

              {lookupState === 'notfound' && (
                <div className="flex-1 space-y-4 py-2 font-sans">
                  {/* Outer framework remains intact */}
                  <div className="flex justify-between items-center text-[10px] text-slate-555 border-b border-slate-900 pb-2">
                    <span>🗺️ app/not-found.tsx (Custom 404 Counter)</span>
                    <span className="text-red-400 font-bold">404 NOT FOUND</span>
                  </div>

                  {/* Render not-found layout content */}
                  <div className="border border-red-500/20 bg-red-950/5 p-5 rounded-lg text-center space-y-2">
                    <span className="text-2xl block">📍</span>
                    <h6 className="text-xs font-bold text-red-400">Lost Address Counter Help Desk</h6>
                    <p className="text-[10px] text-slate-450 max-w-sm mx-auto leading-relaxed">
                      We searched our entire delivery directory but <span className="font-mono text-white">Flat No: {searchedKey}</span> does not exist in this building. Please double-check coordinates.
                    </p>
                    <button
                      onClick={handleReset}
                      className="mt-3 bg-slate-900 border border-slate-800 text-white font-bold text-[10px] px-3.5 py-1.5 rounded hover:bg-slate-850 cursor-pointer"
                    >
                      Return to Directory Search
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 84. Next.js Hydration Demo (Episode 84)
function NextJsHydrationDemo() {
  const [phase, setPhase] = useState('html'); // 'html', 'downloading', 'hydrated'
  const [triggerMismatch, setTriggerMismatch] = useState(false);
  const [isSigned, setIsSigned] = useState(false);
  const [signatureCount, setSignatureCount] = useState(0);
  const [log, setLog] = useState('Step 1: Server sends static HTML. Button displays instantly but has no JavaScript brain.');

  const handleStepChange = (targetPhase) => {
    setPhase(targetPhase);
    setIsSigned(false);
    if (targetPhase === 'html') {
      setLog('Step 1: HTML loaded. Button is static and visually present, but events are detached.');
    } else if (targetPhase === 'downloading') {
      setLog('Step 2: Downloading React bundles and client boundaries (use client)...');
      setTimeout(() => {
        setPhase('hydrated');
        setLog('Step 3: Hydration completed! React successfully bound events to server markup.');
      }, 1500);
    } else {
      setLog('Step 3: Hydrated state. Browser interactions are fully live.');
    }
  };

  const handleSign = () => {
    if (phase !== 'hydrated') {
      setLog('⚠️ Interaction failed! Browser JavaScript has not loaded/hydrated yet.');
      return;
    }
    setIsSigned(true);
    setSignatureCount(prev => prev + 1);
    setLog('✅ OTP Verified and signature captured! Handover complete.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">💧 Hydration Pipeline</h4>

            {/* Pipeline Steps Buttons */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Select Render Step</span>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => handleStepChange('html')}
                  className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition ${
                    phase === 'html'
                      ? 'bg-amber-950/20 border-amber-500/40 text-amber-400'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  📦 Step 1: Static HTML Sent (Inert)
                </button>
                <button
                  onClick={() => handleStepChange('downloading')}
                  disabled={phase === 'downloading'}
                  className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition ${
                    phase === 'downloading'
                      ? 'bg-sky-950/20 border-primary text-primary animate-pulse'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  ⏳ Step 2: Download JS Bundle
                </button>
                <button
                  onClick={() => handleStepChange('hydrated')}
                  className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition ${
                    phase === 'hydrated'
                      ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-450'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  ⚡ Step 3: Hydrated (Interactive)
                </button>
              </div>
            </div>

            {/* Mismatch Simulation Checkbox */}
            <div className="flex justify-between items-center bg-slate-950 p-3 rounded-lg border border-slate-900">
              <span className="text-[10px] text-slate-400 font-bold">Simulate Date Mismatch:</span>
              <button
                onClick={() => {
                  setTriggerMismatch(!triggerMismatch);
                  setLog(triggerMismatch ? 'Removed volatile mismatch.' : '⚠️ Activated volatility! Server renders 12:00:00, Browser renders 12:00:03.');
                }}
                className={`w-12 h-6 rounded-full p-1 cursor-pointer transition ${
                  triggerMismatch ? 'bg-red-650' : 'bg-slate-800'
                }`}
              >
                <div className={`bg-slate-950 w-4 h-4 rounded-full transition-transform ${
                  triggerMismatch ? 'translate-x-6' : 'translate-x-0'
                }`} />
              </button>
            </div>
          </div>
        </div>

        {/* Viewport Dashboard */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[380px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Hydration Mismatch Viewport</h4>
            
            {/* Viewport content */}
            <div className="bg-slate-950 border border-slate-900 rounded-xl p-5 min-h-[260px] flex flex-col justify-between font-sans relative">
              
              {/* Trigger Mismatch Red Dialog Alert overlay */}
              {triggerMismatch ? (
                <div className="flex-1 bg-red-950/15 border border-red-500/40 rounded-lg p-5 flex flex-col justify-center items-center text-center space-y-3">
                  <span className="text-3xl">😡</span>
                  <h5 className="text-xs font-bold text-red-400">Unhandled Runtime Error: Hydration Failed</h5>
                  <div className="bg-slate-950 p-3 rounded border border-slate-900 text-left font-mono text-[9px] text-slate-400 max-w-sm">
                    <div className="text-red-500 font-bold">Error: Text content did not match.</div>
                    <div className="mt-1">Server: "Time rendered: 12:00:00"</div>
                    <div>Client: "Time rendered: 12:00:03"</div>
                  </div>
                  <p className="text-[9px] text-slate-500">
                    Fix by moving volatile date lookups into a client-only `useEffect` handler or passing a static server prop.
                  </p>
                </div>
              ) : (
                /* Normal flow view */
                <div className="flex-1 flex flex-col justify-between">
                  
                  {/* Top indicators */}
                  <div className="flex justify-between items-center text-[10px] text-slate-550 border-b border-slate-900 pb-2">
                    <span>🏠 app/page.tsx</span>
                    <span className={`font-bold px-2 py-0.5 rounded-full text-[9px] ${
                      phase === 'hydrated' ? 'bg-emerald-950 text-emerald-450' : 'bg-amber-950 text-amber-450 animate-pulse'
                    }`}>
                      {phase === 'html' ? 'Static HTML Only' : phase === 'downloading' ? 'Fetching JS...' : 'Hydrated & Live'}
                    </span>
                  </div>

                  {/* Visual container representation */}
                  <div className="my-6 space-y-4 text-center">
                    <span className="text-3xl block">📦</span>
                    <h5 className="text-xs font-bold text-white">Recipient Delivery Package Receipt</h5>
                    
                    <div className="max-w-xs mx-auto space-y-3">
                      {/* Signature button */}
                      <button
                        onClick={handleSign}
                        className={`w-full py-2 font-bold text-xs rounded-lg transition cursor-pointer ${
                          phase === 'hydrated'
                            ? 'bg-primary text-slate-950 hover:bg-sky-400'
                            : 'bg-slate-900 border border-slate-800 text-slate-500 cursor-not-allowed'
                        }`}
                      >
                        {isSigned ? '✓ Signed (Handover Complete)' : 'Sign Receipt (Collect Signature)'}
                      </button>

                      {phase !== 'hydrated' && (
                        <div className="text-[9px] text-amber-450 animate-pulse bg-amber-950/15 border border-amber-900/40 p-2 rounded">
                          ⚠️ Click behaves inertly. JavaScript is not hydrated yet.
                        </div>
                      )}

                      {phase === 'hydrated' && (
                        <div className="text-[10px] text-emerald-450 font-bold font-mono">
                          Verified transactions: {signatureCount} times
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="bg-slate-900/50 p-2.5 rounded-lg border border-slate-900 text-[10px] text-slate-450 leading-relaxed font-mono">
                    ℹ️ <span className="text-white">Hydration:</span> Connects React state and events to existing HTML without destroying browser layout structure.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 85. Next.js 'use client' Demo (Episode 85)
function NextJsUseClientDemo() {
  const [hasVipPass, setHasVipPass] = useState(false);
  const [isCompiled, setIsCompiled] = useState(false);
  const [clicks, setClicks] = useState(0);
  const [log, setLog] = useState('Toggle the VIP pass check inside the editor and click Compile Code.');

  const handleCompile = () => {
    setIsCompiled(true);
    setClicks(0);
    if (hasVipPass) {
      setLog('✅ Compilation successful! Created client boundary, component runs in browser.');
    } else {
      setLog('💥 Compilation crashed! React state hooks are not permitted inside Server Components.');
    }
  };

  const handleInteract = () => {
    if (!hasVipPass) return;
    setClicks(prev => prev + 1);
    setLog(`🚚 Client Interaction: Click count updated to ${clicks + 1}`);
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Editor controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🎫 Code Editor</h4>

            {/* Code view */}
            <div className="bg-slate-950 p-3 rounded-lg border border-slate-900 font-mono text-[9px] text-slate-400 space-y-1">
              <div className="flex items-center justify-between pb-1.5 border-b border-slate-900">
                <span className="text-slate-500">Counter.jsx</span>
                <span className="text-[8px] bg-slate-900 px-1.5 py-0.5 rounded text-slate-450">JS</span>
              </div>
              <div className="pt-1 text-slate-500 flex items-center gap-1.5">
                <input
                  type="checkbox"
                  checked={hasVipPass}
                  onChange={(e) => {
                    setHasVipPass(e.target.checked);
                    setIsCompiled(false);
                    setLog(e.target.checked ? 'Added "use client" pass to file header.' : 'Removed client directive pass.');
                  }}
                  className="cursor-pointer"
                  id="vip-pass-checkbox"
                />
                <label htmlFor="vip-pass-checkbox" className="text-primary font-bold cursor-pointer">
                  {hasVipPass ? '"use client";' : '// (No pass defined)'}
                </label>
              </div>
              <div className="text-slate-400">import &#123; useState &#125; from "react";</div>
              <div className="text-slate-400">export default function Counter() &#123;</div>
              <div className="text-amber-400">&nbsp;&nbsp;const [count, setCount] = useState(0);</div>
              <div className="text-slate-400">&nbsp;&nbsp;return (</div>
              <div className="text-sky-400">&nbsp;&nbsp;&nbsp;&nbsp;&lt;button onClick=&#123;() =&gt; setCount(count + 1)&#125;&gt;</div>
              <div className="text-slate-400">&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;Clicks: &#123;count&#125;</div>
              <div className="text-sky-400">&nbsp;&nbsp;&nbsp;&nbsp;&lt;/button&gt;</div>
              <div className="text-slate-400">&nbsp;&nbsp;);</div>
              <div className="text-slate-400">&#125;</div>
            </div>

            <button
              onClick={handleCompile}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer"
            >
              Compile & Run Code
            </button>
          </div>
        </div>

        {/* Browser viewport */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[380px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Client Boundary Viewport</h4>
            
            {/* Viewport content */}
            <div className="bg-slate-950 border border-slate-900 rounded-xl p-5 min-h-[260px] flex flex-col justify-between font-sans">
              
              {!isCompiled && (
                <div className="flex-1 flex flex-col justify-center items-center text-center py-12">
                  <span className="text-3xl mb-2">💻</span>
                  <h5 className="text-sm font-bold text-white">Browser Console Ready</h5>
                  <p className="text-[10px] text-slate-500">Configure client pass in the sidebar and run the build compiler.</p>
                </div>
              )}

              {isCompiled && !hasVipPass && (
                /* Red boundary error screen */
                <div className="flex-1 border border-red-500/20 bg-red-950/5 rounded-lg p-5 flex flex-col justify-center items-center text-center space-y-3">
                  <span className="text-3xl">💥</span>
                  <h5 className="text-xs font-bold text-red-400">Unhandled Runtime Error</h5>
                  <div className="bg-slate-950 p-3 rounded border border-slate-900 text-left font-mono text-[9px] text-slate-450 max-w-sm">
                    <span className="text-red-500 font-bold">Error: useState is not supported in Server Components.</span>
                    <div className="mt-1">You are importing useState inside a module that has no "use client" pass. Next.js treats files as Server Components by default.</div>
                  </div>
                </div>
              )}

              {isCompiled && hasVipPass && (
                /* Successful hydrated component run */
                <div className="flex-1 flex flex-col justify-between py-2">
                  <div className="flex justify-between items-center text-[10px] text-slate-550 border-b border-slate-900 pb-2">
                    <span>🗺️ app/components/Counter.jsx</span>
                    <span className="text-emerald-450 font-bold font-mono">CLIENT BOUNDARY OK</span>
                  </div>

                  <div className="my-6 text-center space-y-3">
                    <span className="text-3xl block">🎫</span>
                    <h5 className="text-xs font-bold text-white">Interactive Client Counter</h5>
                    
                    <button
                      onClick={handleInteract}
                      className="bg-primary text-slate-950 font-bold text-xs px-5 py-2 rounded-lg hover:bg-sky-400 transition cursor-pointer"
                    >
                      Clicks Captured: {clicks}
                    </button>
                  </div>

                  <div className="text-[9px] text-slate-500 italic">
                    React hooks are fully initialized in the browser thread.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 86. Next.js Component Composition Rules Demo (Episode 86)
function NextJsCompositionDemo() {
  const [pattern, setPattern] = useState('direct'); // 'direct', 'props', 'children'
  const [isVerified, setIsVerified] = useState(false);
  const [log, setLog] = useState('Select a composition pattern and click Verify Design Rules.');

  const handleVerify = () => {
    setIsVerified(true);
    if (pattern === 'direct') {
      setLog('💥 Build Error! Client Component directly imported Server Component containing secret database tokens.');
    } else if (pattern === 'props') {
      setLog('✅ Props pattern passed: Server fetched data and handed over clean JSON props.');
    } else {
      setLog('✅ Children pattern passed: Server child nested dynamically inside Client layout container.');
    }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🔄 Composition Selector</h4>

            {/* Pattern options */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Import Direction</span>
              <div className="space-y-2.5">
                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-350 hover:text-white">
                  <input
                    type="radio"
                    name="pattern"
                    value="direct"
                    checked={pattern === 'direct'}
                    onChange={(e) => {
                      setPattern(e.target.value);
                      setIsVerified(false);
                      setLog('Selected Forbidden direct import pattern.');
                    }}
                    className="mt-1 cursor-pointer"
                  />
                  <div>
                    <span className="font-bold text-red-400">Direct Import (Forbidden)</span>
                    <p className="text-[9px] text-slate-500 mt-0.5">Client component directly imports and mounts server-only database code.</p>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-350 hover:text-white">
                  <input
                    type="radio"
                    name="pattern"
                    value="props"
                    checked={pattern === 'props'}
                    onChange={(e) => {
                      setPattern(e.target.value);
                      setIsVerified(false);
                      setLog('Selected safe props passing pattern.');
                    }}
                    className="mt-1 cursor-pointer"
                  />
                  <div>
                    <span className="font-bold text-emerald-450">Props passing (Safe)</span>
                    <p className="text-[9px] text-slate-500 mt-0.5">Server fetches database data first and passes it down as stable JSON.</p>
                  </div>
                </label>

                <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-350 hover:text-white">
                  <input
                    type="radio"
                    name="pattern"
                    value="children"
                    checked={pattern === 'children'}
                    onChange={(e) => {
                      setPattern(e.target.value);
                      setIsVerified(false);
                      setLog('Selected safe children composition wrapper pattern.');
                    }}
                    className="mt-1 cursor-pointer"
                  />
                  <div>
                    <span className="font-bold text-emerald-450">Children Pattern (Safe)</span>
                    <p className="text-[9px] text-slate-500 mt-0.5">Pass Server Component as children inside a Client wrapper slot.</p>
                  </div>
                </label>
              </div>
            </div>

            <button
              onClick={handleVerify}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer"
            >
              Verify Design Rules
            </button>
          </div>
        </div>

        {/* Viewport Dashboard */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[380px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Architecture Inspector</h4>
            
            {/* Viewport content */}
            <div className="bg-slate-950 border border-slate-900 rounded-xl p-5 min-h-[260px] flex flex-col justify-between font-sans">
              
              {!isVerified && (
                <div className="flex-1 flex flex-col justify-center items-center text-center py-12">
                  <span className="text-3xl mb-2">🔄</span>
                  <h5 className="text-sm font-bold text-white">Rule Validator Ready</h5>
                  <p className="text-[10px] text-slate-500">Pick an import pattern in the sidebar and verify compilation rules.</p>
                </div>
              )}

              {isVerified && pattern === 'direct' && (
                /* Compile Error view */
                <div className="flex-1 border border-red-500/20 bg-red-950/5 rounded-lg p-5 flex flex-col justify-center items-center text-center space-y-3">
                  <span className="text-3xl">💥</span>
                  <h5 className="text-xs font-bold text-red-400">Next.js Compilation Error</h5>
                  <div className="bg-slate-950 p-3 rounded border border-slate-900 text-left font-mono text-[9px] text-slate-450 max-w-sm">
                    <span className="text-red-500 font-bold">Error: Direct import of Server Component is prohibited.</span>
                    <div className="mt-1">Cannot resolve "db.users.findMany()" at client browser thread runtime. Security credentials exposed!</div>
                  </div>
                </div>
              )}

              {isVerified && pattern === 'props' && (
                /* Props visualization */
                <div className="flex-1 flex flex-col justify-between py-2">
                  <div className="flex justify-between items-center text-[10px] text-slate-550 border-b border-slate-900 pb-2">
                    <span>🏭 Chef ➔ 🍽️ Waiter (Props Flow)</span>
                    <span className="text-emerald-450 font-bold font-mono">200 OK</span>
                  </div>

                  <div className="my-4 bg-slate-900/40 border border-slate-850 p-4 rounded-lg space-y-3">
                    <h6 className="text-[10px] text-primary uppercase font-bold tracking-wider">Rendered UserList (Client Component)</h6>
                    <div className="grid grid-cols-2 gap-2 text-[10px]">
                      <div className="bg-slate-950 border border-slate-900 p-2 rounded text-white font-mono">User #1: Satya</div>
                      <div className="bg-slate-950 border border-slate-900 p-2 rounded text-white font-mono">User #2: Arjun</div>
                    </div>
                  </div>

                  <div className="text-[9px] text-slate-500 italic">
                    Database was queried securely on the server; Clean JSON props were passed down.
                  </div>
                </div>
              )}

              {isVerified && pattern === 'children' && (
                /* Children composition visualization */
                <div className="flex-1 flex flex-col justify-between py-2">
                  <div className="flex justify-between items-center text-[10px] text-slate-550 border-b border-slate-900 pb-2">
                    <span>📦 Nesting Layout (Children Flow)</span>
                    <span className="text-emerald-450 font-bold font-mono">200 OK</span>
                  </div>

                  <div className="my-3 border-2 border-dashed border-emerald-500/30 bg-emerald-950/5 p-4 rounded-lg relative">
                    <span className="absolute top-1 left-2 text-[8px] font-mono text-emerald-450">🚚 ClientWrapper.tsx</span>
                    
                    <div className="mt-3 border-2 border-dashed border-sky-500/30 bg-sky-950/5 p-3 rounded-lg relative">
                      <span className="absolute top-1 left-2 text-[8px] font-mono text-sky-400">🏭 ServerDetail.tsx (Children slot)</span>
                      <p className="text-[10px] text-slate-400 mt-2.5">
                        This block renders static server components safely within the client layout context.
                      </p>
                    </div>
                  </div>

                  <div className="text-[9px] text-slate-500 italic">
                    The parent layout wrapper adds interactive buttons without converting children components.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 87. Next.js Fetch, Cache & Revalidation Demo (Episode 87)
function NextJsFetchCacheDemo() {
  const [strategy, setStrategy] = useState('cache'); // 'cache', 'no-store', 'revalidate'
  const [serverHits, setServerHits] = useState(0);
  const [cacheHits, setCacheHits] = useState(0);
  const [latency, setLatency] = useState(0);
  const [items, setItems] = useState([
    { id: 1, name: 'iPhone 15 Pro', price: '$999', timestamp: 'Cached at initial render' }
  ]);
  const [elapsedSeconds, setElapsedSeconds] = useState(5);
  const [log, setLog] = useState('Select a caching policy and trigger Send Request.');

  const handleRequest = () => {
    if (strategy === 'no-store') {
      setLatency(480);
      setServerHits(prev => prev + 1);
      const newTime = new Date().toLocaleTimeString();
      setItems([
        { id: 1, name: 'iPhone 15 Pro', price: `$${999 + Math.floor(Math.random() * 50)}`, timestamp: `Fetched fresh at ${newTime}` }
      ]);
      setLog('📡 cache: "no-store" bypasses cache. Direct hit to API database.');
    } else if (strategy === 'cache') {
      setLatency(5);
      setCacheHits(prev => prev + 1);
      setLog('📦 cache: "force-cache" resolved instantly from Ready Stock Room. No server traffic generated.');
    } else {
      // revalidate after 5 seconds
      if (elapsedSeconds >= 5) {
        setLatency(480);
        setServerHits(prev => prev + 1);
        const newTime = new Date().toLocaleTimeString();
        setItems([
          { id: 1, name: 'iPhone 15 Pro', price: `$${999 + Math.floor(Math.random() * 50)}`, timestamp: `Revalidated at ${newTime}` }
        ]);
        setElapsedSeconds(0);
        setLog(`🔄 Revalidation window (>5s) expired! Performed background re-fetch and updated cache.`);
      } else {
        setLatency(5);
        setCacheHits(prev => prev + 1);
        setLog(`📦 Revalidation window (<5s) active (Age: ${elapsedSeconds}s). Returned cached stale data.`);
      }
    }
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedSeconds(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">📦 Cache Configurator</h4>

            {/* Strategy Selectors */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Fetch Policy</span>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => {
                    setStrategy('cache');
                    setLog('Switched strategy to force-cache.');
                  }}
                  className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition ${
                    strategy === 'cache'
                      ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-450'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  ⚡ cache: "force-cache" (Static)
                </button>
                <button
                  onClick={() => {
                    setStrategy('no-store');
                    setLog('Switched strategy to no-store.');
                  }}
                  className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition ${
                    strategy === 'no-store'
                      ? 'bg-amber-950/20 border-amber-500/40 text-amber-400'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  📡 cache: "no-store" (Dynamic)
                </button>
                <button
                  onClick={() => {
                    setStrategy('revalidate');
                    setLog('Switched strategy to revalidate: 5.');
                  }}
                  className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition ${
                    strategy === 'revalidate'
                      ? 'bg-sky-950/20 border-primary text-primary'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  ⏳ revalidate: 5 (Incremental)
                </button>
              </div>
            </div>

            <button
              onClick={handleRequest}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer"
            >
              Send Request (Refresh)
            </button>
          </div>
        </div>

        {/* Viewport Dashboard */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[380px]">
          <div>
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">Stock Room Monitor</h4>
            
            {/* Monitor Details */}
            <div className="bg-slate-950 border border-slate-900 rounded-xl p-5 min-h-[260px] flex flex-col justify-between font-sans">
              
              <div className="space-y-4">
                {/* Stats panel */}
                <div className="grid grid-cols-3 gap-3 border-b border-slate-900 pb-3">
                  <div className="text-center">
                    <span className="text-[8px] text-slate-500 block uppercase font-bold">Server Hits</span>
                    <span className="text-sm font-mono font-bold text-amber-400">{serverHits}</span>
                  </div>
                  <div className="text-center">
                    <span className="text-[8px] text-slate-500 block uppercase font-bold">Cache Hits</span>
                    <span className="text-sm font-mono font-bold text-emerald-450">{cacheHits}</span>
                  </div>
                  <div className="text-center">
                    <span className="text-[8px] text-slate-500 block uppercase font-bold">Latency</span>
                    <span className="text-sm font-mono font-bold text-white">{latency}ms</span>
                  </div>
                </div>

                {/* Simulated product card */}
                {items.map(item => (
                  <div key={item.id} className="bg-slate-900/50 p-4 rounded-lg border border-slate-850 space-y-2">
                    <div className="flex justify-between items-center text-xs text-white">
                      <span className="font-bold text-primary">{item.name}</span>
                      <span className="font-mono text-emerald-450 font-bold">{item.price}</span>
                    </div>
                    <div className="text-[9px] text-slate-500 font-mono">
                      Timestamp: {item.timestamp}
                    </div>
                  </div>
                ))}

                {/* Timeline revalidate indicator */}
                {strategy === 'revalidate' && (
                  <div className="p-3 bg-slate-900/30 rounded border border-slate-850 space-y-1.5">
                    <div className="flex justify-between text-[9px] text-slate-400">
                      <span>Cache Age: {Math.min(5, elapsedSeconds)}s / 5s limit</span>
                      <span className={elapsedSeconds >= 5 ? 'text-amber-400 font-bold animate-pulse' : 'text-slate-500'}>
                        {elapsedSeconds >= 5 ? 'STALE' : 'FRESH'}
                      </span>
                    </div>
                    <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                      <div
                        className="bg-primary h-full transition-all duration-1000"
                        style={{ width: `${(Math.min(5, elapsedSeconds) / 5) * 100}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="text-[9px] text-slate-500 italic mt-4">
                Strategy Config: {strategy === 'cache' ? 'cache: "force-cache"' : strategy === 'no-store' ? 'cache: "no-store"' : 'next: { revalidate: 5 }'}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 88. Next.js revalidatePath & revalidateTag Demo (Episode 88)
function NextJsRevalidationDemo() {
  const [mode, setMode] = useState('path'); // 'path' or 'tag'
  const [shelves, setShelves] = useState([
    { id: 'mobiles', name: 'Mobiles', price: '₹89,999', stale: true, tagged: true },
    { id: 'laptops', name: 'Laptops', price: '₹65,000', stale: false, tagged: false },
    { id: 'accessories', name: 'Accessories', price: '₹2,499', stale: false, tagged: false },
    { id: 'featured', name: 'Featured', price: '₹89,999', stale: true, tagged: true },
    { id: 'offers', name: 'Offers', price: '₹89,999', stale: true, tagged: true }
  ]);
  const [revalidated, setRevalidated] = useState(false);
  const [log, setLog] = useState('Choose revalidation strategy and click Trigger to clear stale cache.');

  const handleRevalidate = () => {
    if (mode === 'path') {
      setShelves(prev => prev.map(s =>
        s.id === 'mobiles' ? { ...s, price: '₹84,999', stale: false } : s
      ));
      setRevalidated(true);
      setLog('📄 revalidatePath("/products") → Only the Mobiles shelf was refreshed. Other shelves untouched.');
    } else {
      setShelves(prev => prev.map(s =>
        s.tagged ? { ...s, price: '₹84,999', stale: false } : s
      ));
      setRevalidated(true);
      setLog('🏷️ revalidateTag("products") → All shelves tagged with "products" were refreshed across pages.');
    }
  };

  const handleReset = () => {
    setShelves([
      { id: 'mobiles', name: 'Mobiles', price: '₹89,999', stale: true, tagged: true },
      { id: 'laptops', name: 'Laptops', price: '₹65,000', stale: false, tagged: false },
      { id: 'accessories', name: 'Accessories', price: '₹2,499', stale: false, tagged: false },
      { id: 'featured', name: 'Featured', price: '₹89,999', stale: true, tagged: true },
      { id: 'offers', name: 'Offers', price: '₹89,999', stale: true, tagged: true }
    ]);
    setRevalidated(false);
    setLog('Reset complete. Admin updated iPhone price from ₹89,999 to ₹84,999. Trigger revalidation to apply.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🏷️ Revalidation Strategy</h4>
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Method</span>
              <div className="flex flex-col gap-2">
                <button
                  onClick={() => { setMode('path'); setLog('Switched to revalidatePath mode.'); }}
                  className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition ${
                    mode === 'path'
                      ? 'bg-sky-950/20 border-primary text-primary'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  📄 revalidatePath("/products")
                </button>
                <button
                  onClick={() => { setMode('tag'); setLog('Switched to revalidateTag mode.'); }}
                  className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition ${
                    mode === 'tag'
                      ? 'bg-amber-950/20 border-amber-500/40 text-amber-400'
                      : 'border-slate-800 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  🏷️ revalidateTag("products")
                </button>
              </div>
            </div>
            <button onClick={handleRevalidate} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
              Trigger Revalidation
            </button>
            <button onClick={handleReset} className="w-full py-1.5 border border-slate-800 text-slate-400 text-[10px] rounded-lg hover:border-slate-700 cursor-pointer">
              Reset Warehouse
            </button>
          </div>
        </div>

        {/* Warehouse Shelves */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[380px]">
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">📦 Warehouse Shelves</h4>
          <div className="space-y-2">
            {shelves.map(shelf => (
              <div key={shelf.id} className={`flex items-center justify-between p-3 rounded-lg border text-xs ${
                shelf.stale
                  ? 'border-red-500/30 bg-red-950/10'
                  : revalidated && ((mode === 'path' && shelf.id === 'mobiles') || (mode === 'tag' && shelf.tagged))
                    ? 'border-emerald-500/30 bg-emerald-950/10'
                    : 'border-slate-800 bg-slate-950/50'
              }`}>
                <div className="flex items-center gap-2">
                  <span className="text-white font-bold">{shelf.name}</span>
                  {shelf.tagged && <span className="text-[8px] bg-amber-500/20 text-amber-400 px-1.5 py-0.5 rounded font-mono">tag:products</span>}
                </div>
                <div className="flex items-center gap-3">
                  <span className={`font-mono font-bold ${shelf.stale ? 'text-red-400' : 'text-emerald-450'}`}>{shelf.price}</span>
                  <span className={`text-[8px] font-bold uppercase ${shelf.stale ? 'text-red-400' : 'text-emerald-450'}`}>
                    {shelf.stale ? 'STALE' : 'FRESH'}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 text-[9px] text-slate-500 italic">
            {mode === 'path' ? 'Path mode targets only /products route (Mobiles shelf).' : 'Tag mode targets all fetches tagged with "products" across all pages.'}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 89. Next.js Route Handlers Demo (Episode 89)
function NextJsRouteHandlersDemo() {
  const [method, setMethod] = useState('GET');
  const [requestBody, setRequestBody] = useState('{"name":"iPhone 16","price":999}');
  const [response, setResponse] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [log, setLog] = useState('Select an HTTP method and send a request to the simulated route handler.');

  const simulatedDB = useRef([
    { id: 1, name: 'iPhone 15 Pro', price: 999 },
    { id: 2, name: 'MacBook Air', price: 1299 }
  ]);

  const handleSend = () => {
    setIsLoading(true);
    setResponse(null);
    const delay = 300 + Math.floor(Math.random() * 200);

    setTimeout(() => {
      if (method === 'GET') {
        setResponse({ status: 200, body: { products: simulatedDB.current } });
        setLog('📥 GET /api/products → route.ts GET() executed. Returned product list from simulated DB.');
      } else if (method === 'POST') {
        try {
          const parsed = JSON.parse(requestBody);
          const newItem = { id: simulatedDB.current.length + 1, ...parsed };
          simulatedDB.current = [...simulatedDB.current, newItem];
          setResponse({ status: 201, body: { message: 'Created', data: newItem } });
          setLog('📤 POST /api/products → route.ts POST() executed. New product inserted into simulated DB.');
        } catch {
          setResponse({ status: 400, body: { error: 'Invalid JSON body' } });
          setLog('❌ POST failed: Could not parse request body as JSON.');
        }
      } else if (method === 'DELETE') {
        const removed = simulatedDB.current[simulatedDB.current.length - 1];
        simulatedDB.current = simulatedDB.current.slice(0, -1);
        setResponse({ status: 200, body: { message: 'Deleted', removed } });
        setLog('🗑️ DELETE /api/products → route.ts DELETE() executed. Last product removed from simulated DB.');
      }
      setIsLoading(false);
    }, delay);
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Request Builder */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🚪 API Request Builder</h4>
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">HTTP Method</span>
              <div className="flex gap-2">
                {['GET', 'POST', 'DELETE'].map(m => (
                  <button
                    key={m}
                    onClick={() => setMethod(m)}
                    className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg border cursor-pointer transition ${
                      method === m
                        ? m === 'GET' ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-450'
                          : m === 'POST' ? 'bg-sky-950/20 border-primary text-primary'
                          : 'bg-red-950/20 border-red-500/40 text-red-400'
                        : 'border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    {m}
                  </button>
                ))}
              </div>
            </div>
            <div className="bg-slate-950 border border-slate-900 rounded-lg p-2">
              <span className="text-[8px] text-slate-500 block mb-1">Endpoint</span>
              <span className="text-[10px] text-primary font-mono">/api/products</span>
            </div>
            {method === 'POST' && (
              <div className="space-y-1">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Request Body</span>
                <textarea
                  value={requestBody}
                  onChange={e => setRequestBody(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-900 rounded-lg p-2 text-[10px] text-white font-mono resize-none h-16"
                />
              </div>
            )}
            <button onClick={handleSend} disabled={isLoading} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer disabled:opacity-50">
              {isLoading ? 'Processing...' : 'Send Request'}
            </button>
          </div>
        </div>

        {/* Response Viewer */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[380px]">
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">📡 Route Handler Response</h4>
          <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 min-h-[280px] flex flex-col justify-between font-mono">
            {response ? (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-xs">
                  <span className="text-slate-400">Status:</span>
                  <span className={`font-bold ${response.status < 300 ? 'text-emerald-450' : 'text-red-400'}`}>
                    {response.status} {response.status === 200 ? 'OK' : response.status === 201 ? 'Created' : 'Error'}
                  </span>
                </div>
                <div className="text-[9px] text-slate-400">Response Body:</div>
                <pre className="text-[10px] text-sky-300 bg-slate-900/50 p-3 rounded-lg overflow-auto max-h-[180px] whitespace-pre-wrap">
                  {JSON.stringify(response.body, null, 2)}
                </pre>
              </div>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-600 text-xs">
                Send a request to see the response here
              </div>
            )}
            <div className="text-[9px] text-slate-500 italic mt-3">
              File: app/api/products/route.ts → {method}() handler
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 90. Next.js Request Lifecycle Demo (Episode 90)
function NextJsLifecycleDemo() {
  const [activeStep, setActiveStep] = useState(-1);
  const [isRunning, setIsRunning] = useState(false);
  const [payload, setPayload] = useState(null);
  const [log, setLog] = useState('Click "Send Request" to trace a complete request lifecycle from Browser to Database and back.');

  const steps = [
    { label: 'Browser', icon: '🌍', detail: 'User clicks button → fetch("/api/products") fires', color: 'sky' },
    { label: 'Route Handler', icon: '🚪', detail: 'app/api/products/route.ts → GET() invoked', color: 'violet' },
    { label: 'Service Layer', icon: '🧠', detail: 'ProductService.getAll() → business logic runs', color: 'amber' },
    { label: 'Database', icon: '🗄️', detail: 'db.product.findMany() → query executes', color: 'emerald' },
    { label: 'Service Layer', icon: '🧠', detail: 'Raw data formatted → returns to handler', color: 'amber' },
    { label: 'Route Handler', icon: '🚪', detail: 'Response.json(data) → JSON serialized', color: 'violet' },
    { label: 'Browser', icon: '🌍', detail: 'JSON received → React setState → UI updates', color: 'sky' }
  ];

  const colorMap = {
    sky: { bg: 'bg-sky-950/20', border: 'border-primary', text: 'text-primary' },
    violet: { bg: 'bg-violet-950/20', border: 'border-violet-500/40', text: 'text-violet-400' },
    amber: { bg: 'bg-amber-950/20', border: 'border-amber-500/40', text: 'text-amber-400' },
    emerald: { bg: 'bg-emerald-950/20', border: 'border-emerald-500/40', text: 'text-emerald-450' }
  };

  const runLifecycle = useCallback(() => {
    setIsRunning(true);
    setActiveStep(-1);
    setPayload(null);

    const msgs = [
      'fetch("/api/products") sent from browser...',
      'Route Handler received request, routing to GET()...',
      'Service layer processing business logic...',
      'Database query: SELECT * FROM products...',
      'Data returned, formatting response...',
      'JSON payload serialized: Response.json({...})...',
      'UI updated! Products rendered on screen.'
    ];

    const data = [
      '→ GET /api/products',
      '→ route.ts matched',
      '→ ProductService.getAll()',
      '→ [{id:1, name:"iPhone"}, {id:2, name:"MacBook"}]',
      '→ return products[]',
      '→ {status: 200, body: {products: [...]}}',
      '→ setState(products) → re-render'
    ];

    let i = 0;
    const interval = setInterval(() => {
      if (i < steps.length) {
        setActiveStep(i);
        setPayload(data[i]);
        setLog(msgs[i]);
        i++;
      } else {
        clearInterval(interval);
        setIsRunning(false);
      }
    }, 800);
  }, [steps.length]);

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🔄 Lifecycle Controller</h4>
            <div className="bg-slate-950 border border-slate-900 rounded-lg p-3 space-y-2">
              <span className="text-[9px] text-slate-500 block">Request</span>
              <span className="text-[10px] text-primary font-mono font-bold">GET /api/products</span>
            </div>
            <button
              onClick={runLifecycle}
              disabled={isRunning}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer disabled:opacity-50"
            >
              {isRunning ? 'Tracing...' : 'Send Request'}
            </button>
            {payload && (
              <div className="bg-slate-950 border border-slate-900 rounded-lg p-3">
                <span className="text-[8px] text-slate-500 block mb-1">Current Payload</span>
                <span className="text-[10px] text-emerald-450 font-mono">{payload}</span>
              </div>
            )}
          </div>
          <div className="text-[9px] text-slate-500 italic mt-4">
            ❌ Never let the browser talk directly to the database.
          </div>
        </div>

        {/* Pipeline Visualizer */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[380px]">
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">📡 Request Pipeline</h4>
          <div className="space-y-2">
            {steps.map((step, idx) => {
              const c = colorMap[step.color];
              const isActive = idx === activeStep;
              const isPast = idx < activeStep;
              return (
                <div key={idx} className="flex items-center gap-3">
                  {/* Connector line */}
                  <div className="flex flex-col items-center w-6">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[10px] border ${
                      isActive ? `${c.bg} ${c.border} ${c.text} animate-pulse` :
                      isPast ? `${c.bg} ${c.border} ${c.text}` :
                      'border-slate-800 text-slate-600'
                    }`}>
                      {step.icon}
                    </div>
                    {idx < steps.length - 1 && (
                      <div className={`w-px h-3 ${isPast || isActive ? 'bg-slate-600' : 'bg-slate-800'}`} />
                    )}
                  </div>
                  {/* Step content */}
                  <div className={`flex-1 p-2.5 rounded-lg border text-xs transition-all duration-300 ${
                    isActive ? `${c.bg} ${c.border}` :
                    isPast ? 'bg-slate-900/30 border-slate-800' :
                    'border-slate-900 bg-slate-950/30'
                  }`}>
                    <span className={`font-bold ${isActive || isPast ? c.text : 'text-slate-600'}`}>{step.label}</span>
                    <span className={`block text-[9px] mt-0.5 ${isActive ? 'text-slate-300' : 'text-slate-600'}`}>
                      {step.detail}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 91. Next.js Server Actions Demo (Episode 91)
function NextJsServerActionsDemo() {
  const [approach, setApproach] = useState('api'); // 'api' or 'action'
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [steps, setSteps] = useState([]);
  const [log, setLog] = useState('Choose between API Route or Server Action approach, fill the form, and submit.');

  const handleSubmit = () => {
    if (!formData.name || !formData.email) {
      setLog('⚠️ Please fill in Name and Email fields before submitting.');
      return;
    }
    setIsLoading(true);
    setSubmitted(false);
    setSteps([]);

    if (approach === 'api') {
      const apiSteps = [
        { label: 'Client: onClick handler fires', delay: 400 },
        { label: 'fetch("/api/contact", { method: "POST", body: JSON.stringify(data) })', delay: 800 },
        { label: 'Route Handler: app/api/contact/route.ts → POST()', delay: 1200 },
        { label: 'Validation + DB Insert', delay: 1600 },
        { label: 'Response.json({ success: true })', delay: 2000 },
        { label: 'Client: setState → UI updated', delay: 2400 }
      ];
      apiSteps.forEach(s => {
        setTimeout(() => setSteps(prev => [...prev, s.label]), s.delay);
      });
      setTimeout(() => {
        setSubmitted(true);
        setIsLoading(false);
        setLog('📡 API Route path: 6 steps through fetch() → Route Handler → DB → JSON → Client. Requires endpoint creation.');
      }, 2800);
    } else {
      const actionSteps = [
        { label: '<form action={saveContact}> submitted', delay: 400 },
        { label: '"use server" → saveContact() invoked directly', delay: 800 },
        { label: 'DB Insert + revalidatePath("/contacts")', delay: 1200 },
        { label: 'UI updated automatically', delay: 1600 }
      ];
      actionSteps.forEach(s => {
        setTimeout(() => setSteps(prev => [...prev, s.label]), s.delay);
      });
      setTimeout(() => {
        setSubmitted(true);
        setIsLoading(false);
        setLog('⚡ Server Action path: 4 steps. No fetch(), no endpoint, no JSON parsing. Direct server function invocation.');
      }, 2000);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', message: '' });
    setSubmitted(false);
    setSteps([]);
    setLog('Form reset. Try the other approach to compare.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls + Form */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[380px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">📨 Submission Strategy</h4>
            <div className="flex gap-2">
              <button
                onClick={() => { setApproach('api'); setLog('Switched to API Route approach.'); }}
                className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg border cursor-pointer transition ${
                  approach === 'api' ? 'bg-amber-950/20 border-amber-500/40 text-amber-400' : 'border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                📡 API Route
              </button>
              <button
                onClick={() => { setApproach('action'); setLog('Switched to Server Action approach.'); }}
                className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg border cursor-pointer transition ${
                  approach === 'action' ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-450' : 'border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                ⚡ Server Action
              </button>
            </div>
            {/* Mini Form */}
            <div className="space-y-2">
              <input
                type="text"
                placeholder="Name"
                value={formData.name}
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[10px] text-white placeholder-slate-600"
              />
              <input
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[10px] text-white placeholder-slate-600"
              />
              <textarea
                placeholder="Message"
                value={formData.message}
                onChange={e => setFormData(prev => ({ ...prev, message: e.target.value }))}
                className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[10px] text-white placeholder-slate-600 resize-none h-12"
              />
            </div>
            <button
              onClick={handleSubmit}
              disabled={isLoading}
              className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer disabled:opacity-50"
            >
              {isLoading ? 'Submitting...' : 'Submit Form'}
            </button>
            {submitted && (
              <button onClick={handleReset} className="w-full py-1.5 border border-slate-800 text-slate-400 text-[10px] rounded-lg hover:border-slate-700 cursor-pointer">
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Pipeline Trace */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[380px]">
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">
            {approach === 'api' ? '📡 API Route Pipeline' : '⚡ Server Action Pipeline'}
          </h4>
          <div className="bg-slate-950 border border-slate-900 rounded-xl p-4 min-h-[280px] flex flex-col justify-between">
            <div className="space-y-2">
              {steps.map((step, idx) => (
                <div key={idx} className={`flex items-center gap-2 text-[10px] p-2 rounded-lg border ${
                  approach === 'api'
                    ? 'border-amber-500/20 bg-amber-950/10 text-amber-300'
                    : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-350'
                }`}>
                  <span className="text-slate-500 font-mono text-[8px] w-4">{idx + 1}.</span>
                  <span className="font-mono">{step}</span>
                </div>
              ))}
              {submitted && (
                <div className="mt-3 p-3 rounded-lg border border-emerald-500/30 bg-emerald-950/10 text-xs text-emerald-450 font-bold text-center">
                  ✅ Form submitted successfully!
                </div>
              )}
              {steps.length === 0 && !isLoading && (
                <div className="flex items-center justify-center h-[200px] text-slate-600 text-xs">
                  Submit a form to trace the execution pipeline
                </div>
              )}
            </div>
            <div className="mt-4 grid grid-cols-2 gap-3 text-[9px]">
              <div className={`p-2 rounded border text-center ${approach === 'api' ? 'border-amber-500/30 text-amber-400' : 'border-slate-800 text-slate-600'}`}>
                API: {approach === 'api' ? '6' : '–'} steps
              </div>
              <div className={`p-2 rounded border text-center ${approach === 'action' ? 'border-emerald-500/30 text-emerald-450' : 'border-slate-800 text-slate-600'}`}>
                Action: {approach === 'action' ? '4' : '–'} steps
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

export default LiveDemo;

// 92. Next.js useFormStatus & useActionState Demo (Episode 92)
function NextJsFormStatusDemo() {
  const [mode, setMode] = useState('without'); // 'without' or 'with'
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const [isPending, setIsPending] = useState(false);
  const [actionResult, setActionResult] = useState(null);
  const [duplicateCount, setDuplicateCount] = useState(0);
  const [log, setLog] = useState('Compare form behavior with and without useFormStatus/useActionState hooks.');

  const handleSubmit = () => {
    if (!formData.name || !formData.email || !formData.password) {
      if (mode === 'with') {
        setActionResult({ error: 'All fields are required.' });
        setLog('❌ useActionState returned validation error: "All fields are required."');
      } else {
        setLog('⚠️ No validation feedback — user sees nothing. Confusion ensues.');
      }
      return;
    }

    if (mode === 'without') {
      // Without hooks: no pending state, duplicates possible
      setDuplicateCount(prev => prev + 1);
      setIsPending(true);
      setTimeout(() => {
        setIsPending(false);
        setActionResult({ success: true });
        setLog(`😨 Without hooks: Record #${duplicateCount + 1} created. Button was never disabled — user could click multiple times!`);
      }, 2000);
    } else {
      // With hooks: pending state, single submission
      if (isPending) return; // Already processing
      setIsPending(true);
      setActionResult(null);
      setDuplicateCount(0);

      // Simulate validation
      if (!formData.email.includes('@')) {
        setTimeout(() => {
          setIsPending(false);
          setActionResult({ error: 'Invalid email format.' });
          setLog('📄 useActionState returned: { error: "Invalid email format." } — displayed to user.');
        }, 1000);
        return;
      }

      setTimeout(() => {
        setIsPending(false);
        setActionResult({ success: true, message: 'Account created successfully!' });
        setLog('✅ useFormStatus tracked pending → useActionState returned { success: true }. Professional UX delivered.');
      }, 2000);
    }
  };

  const handleReset = () => {
    setFormData({ name: '', email: '', password: '' });
    setIsPending(false);
    setActionResult(null);
    setDuplicateCount(0);
    setLog('Form reset. Switch modes to compare behavior.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls + Form */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">📝 Registration Form</h4>
            <div className="flex gap-2">
              <button
                onClick={() => { setMode('without'); handleReset(); setLog('Switched to mode WITHOUT hooks. Try submitting rapidly.'); }}
                className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg border cursor-pointer transition ${
                  mode === 'without' ? 'bg-red-950/20 border-red-500/40 text-red-400' : 'border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                ❌ No Hooks
              </button>
              <button
                onClick={() => { setMode('with'); handleReset(); setLog('Switched to mode WITH hooks. Notice button disabling and validation.'); }}
                className={`flex-1 py-1.5 text-[10px] font-bold rounded-lg border cursor-pointer transition ${
                  mode === 'with' ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-450' : 'border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                ✅ With Hooks
              </button>
            </div>

            {/* Form Fields */}
            <div className="space-y-2">
              <input
                type="text" placeholder="Name" value={formData.name}
                onChange={e => setFormData(prev => ({ ...prev, name: e.target.value }))}
                className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[10px] text-white placeholder-slate-600"
              />
              <input
                type="email" placeholder="Email" value={formData.email}
                onChange={e => setFormData(prev => ({ ...prev, email: e.target.value }))}
                className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[10px] text-white placeholder-slate-600"
              />
              <input
                type="password" placeholder="Password" value={formData.password}
                onChange={e => setFormData(prev => ({ ...prev, password: e.target.value }))}
                className="w-full bg-slate-950 border border-slate-900 rounded-lg px-3 py-1.5 text-[10px] text-white placeholder-slate-600"
              />
            </div>

            {/* Submit Button — changes based on mode */}
            <button
              onClick={handleSubmit}
              disabled={mode === 'with' && isPending}
              className={`w-full py-2 font-bold text-xs rounded-lg cursor-pointer transition ${
                mode === 'with' && isPending
                  ? 'bg-slate-700 text-slate-400 cursor-not-allowed'
                  : 'bg-primary text-slate-950 hover:bg-sky-400'
              }`}
            >
              {mode === 'with' && isPending ? '⏳ Creating Account...' : 'Create Account'}
            </button>

            {/* Action Result (useActionState feedback) */}
            {actionResult && mode === 'with' && (
              <div className={`p-2 rounded-lg border text-[10px] font-bold text-center ${
                actionResult.error
                  ? 'border-red-500/30 bg-red-950/10 text-red-400'
                  : 'border-emerald-500/30 bg-emerald-950/10 text-emerald-450'
              }`}>
                {actionResult.error || actionResult.message}
              </div>
            )}

            <button onClick={handleReset} className="w-full py-1.5 border border-slate-800 text-slate-400 text-[10px] rounded-lg hover:border-slate-700 cursor-pointer">
              Reset
            </button>
          </div>
        </div>

        {/* Status Dashboard */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px]">
          <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider mb-4">
            {mode === 'without' ? '😨 Without Hooks — Chaos Mode' : '✅ With Hooks — Professional Mode'}
          </h4>
          <div className="space-y-4">
            {/* useFormStatus Panel */}
            <div className={`p-4 rounded-xl border ${
              mode === 'with' ? 'border-sky-500/30 bg-sky-950/10' : 'border-slate-800 bg-slate-950/30'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-sky-400 font-mono">useFormStatus()</span>
                <span className={`text-[8px] font-bold uppercase px-2 py-0.5 rounded ${
                  mode === 'with' ? 'bg-sky-500/20 text-sky-400' : 'bg-slate-800 text-slate-600'
                }`}>
                  {mode === 'with' ? 'ACTIVE' : 'DISABLED'}
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2 text-[9px]">
                <div className="p-2 rounded border border-slate-800 bg-slate-950/50">
                  <span className="text-slate-500 block">pending</span>
                  <span className={`font-mono font-bold ${isPending && mode === 'with' ? 'text-amber-400' : 'text-slate-600'}`}>
                    {mode === 'with' ? (isPending ? 'true' : 'false') : '—'}
                  </span>
                </div>
                <div className="p-2 rounded border border-slate-800 bg-slate-950/50">
                  <span className="text-slate-500 block">Button</span>
                  <span className={`font-mono font-bold ${
                    mode === 'with' ? (isPending ? 'text-red-400' : 'text-emerald-450') : 'text-slate-600'
                  }`}>
                    {mode === 'with' ? (isPending ? 'Disabled' : 'Enabled') : 'Always On'}
                  </span>
                </div>
                <div className="p-2 rounded border border-slate-800 bg-slate-950/50">
                  <span className="text-slate-500 block">Label</span>
                  <span className={`font-mono font-bold ${mode === 'with' ? 'text-primary' : 'text-slate-600'}`}>
                    {mode === 'with' ? (isPending ? '"Saving..."' : '"Save"') : '"Save"'}
                  </span>
                </div>
              </div>
            </div>

            {/* useActionState Panel */}
            <div className={`p-4 rounded-xl border ${
              mode === 'with' ? 'border-violet-500/30 bg-violet-950/10' : 'border-slate-800 bg-slate-950/30'
            }`}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-[10px] font-bold text-violet-400 font-mono">useActionState()</span>
                <span className={`text-[8px] font-bold uppercase px-2 py-0.5 rounded ${
                  mode === 'with' ? 'bg-violet-500/20 text-violet-400' : 'bg-slate-800 text-slate-600'
                }`}>
                  {mode === 'with' ? 'ACTIVE' : 'DISABLED'}
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 text-[9px]">
                <div className="p-2 rounded border border-slate-800 bg-slate-950/50">
                  <span className="text-slate-500 block">state.error</span>
                  <span className={`font-mono font-bold ${
                    actionResult?.error && mode === 'with' ? 'text-red-400' : 'text-slate-600'
                  }`}>
                    {mode === 'with' && actionResult?.error ? `"${actionResult.error}"` : 'null'}
                  </span>
                </div>
                <div className="p-2 rounded border border-slate-800 bg-slate-950/50">
                  <span className="text-slate-500 block">state.success</span>
                  <span className={`font-mono font-bold ${
                    actionResult?.success && mode === 'with' ? 'text-emerald-450' : 'text-slate-600'
                  }`}>
                    {mode === 'with' && actionResult?.success ? 'true' : 'null'}
                  </span>
                </div>
              </div>
            </div>

            {/* Duplicate Counter (without hooks mode) */}
            {mode === 'without' && (
              <div className={`p-4 rounded-xl border ${
                duplicateCount > 1 ? 'border-red-500/30 bg-red-950/10' : 'border-slate-800 bg-slate-950/30'
              }`}>
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-bold text-red-400">😨 Database Records Created</span>
                  <span className={`text-lg font-mono font-bold ${duplicateCount > 1 ? 'text-red-400 animate-pulse' : 'text-slate-500'}`}>
                    {duplicateCount}
                  </span>
                </div>
                {duplicateCount > 1 && (
                  <span className="text-[9px] text-red-400/70 block mt-1">
                    User clicked {duplicateCount} times during processing! No pending state = duplicate records.
                  </span>
                )}
              </div>
            )}

            {/* Responsibility comparison */}
            <div className="grid grid-cols-2 gap-3 text-[9px]">
              <div className={`p-2.5 rounded-lg border text-center ${
                mode === 'with' ? 'border-sky-500/20 bg-sky-950/5' : 'border-slate-800'
              }`}>
                <span className="font-bold text-sky-400 block mb-1">⏳ useFormStatus</span>
                <span className="text-slate-500">What is happening NOW</span>
              </div>
              <div className={`p-2.5 rounded-lg border text-center ${
                mode === 'with' ? 'border-violet-500/20 bg-violet-950/5' : 'border-slate-800'
              }`}>
                <span className="font-bold text-violet-400 block mb-1">📄 useActionState</span>
                <span className="text-slate-500">What HAPPENED (result)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 93. Next.js Build & Deployment Demo (Episode 93)
function NextJsBuildDeployDemo() {
  const [activeTab, setActiveTab] = useState('terminal'); // 'terminal', 'env', 'metrics'
  const [buildStatus, setBuildStatus] = useState('idle'); // 'idle', 'building', 'built', 'deploying', 'deployed'
  const [buildLogs, setBuildLogs] = useState([]);
  const [envVars] = useState({
    DATABASE_URL: 'postgresql://***:***@localhost:5432/db',
    API_KEY: 'sk_test_51Nz...',
    NEXT_PUBLIC_ANALYTICS: 'UA-123456-1'
  });
  const [envMode, setEnvMode] = useState('dev'); // 'dev' (local file), 'prod' (secured panel)
  const [log, setLog] = useState('Run npm run build to compile and optimize the app for production.');

  const runBuild = () => {
    setBuildStatus('building');
    setBuildLogs([]);
    setLog('🔨 Creating an optimized production build...');
    
    const logs = [
      '▶ next build',
      '   ▲ Next.js 14.2.0',
      '   - Env variables loaded from .env.production',
      '◯  (Static)  prerendered as static content',
      'ƒ  (Dynamic) server-rendered on demand',
      '●  (SSG)     prerendered as static HTML (ISR)',
      '📦 Bundling JavaScript production files...',
      '🚀 Optimizing images, styles, and web assets...',
      '✓ Compiled successfully in 2.4s',
      'Page                                       Size     First Load JS',
      '┌ ◯ /                                      12.4 kB         82.6 kB',
      '├ ◯ /products                              8.2 kB          78.4 kB',
      '├ ƒ /api/products                          0 B             0 kB',
      '└ ● /products/[id]                         1.5 kB          81.2 kB',
      '✓ SSG Prerendering complete. Production bundle ready in .next/ folder!'
    ];

    logs.forEach((l, idx) => {
      setTimeout(() => {
        setBuildLogs(prev => [...prev, l]);
      }, (idx + 1) * 200);
    });

    setTimeout(() => {
      setBuildStatus('built');
      setLog('📦 Build complete! Next.js generated highly optimized bundles inside .next/ folder.');
    }, logs.length * 200 + 100);
  };

  const runDeploy = () => {
    if (buildStatus !== 'built') {
      setLog('⚠️ Build the application first before triggering deployment.');
      return;
    }
    setBuildStatus('deploying');
    setBuildLogs(prev => [...prev, '', '🚀 Initiating Vercel Cloud deployment...', '  Checking git commit hash...', '  Uploading .next production build artifacts...']);
    
    const deployLogs = [
      '  Creating serverless functions & static assets routing...',
      '  Configuring global edge delivery network CDNs...',
      '  Verifying environment variables integration...',
      '🎉 Deployment successful! Site is live globally at code-kathalu.vercel.app'
    ];

    deployLogs.forEach((l, idx) => {
      setTimeout(() => {
        setBuildLogs(prev => [...prev, l]);
      }, (idx + 1) * 300);
    });

    setTimeout(() => {
      setBuildStatus('deployed');
      setLog('🌍 Deployment successful! Your app is now live on the Global CDN.');
    }, deployLogs.length * 300 + 100);
  };

  const resetAll = () => {
    setBuildStatus('idle');
    setBuildLogs([]);
    setLog('Simulator reset. Run Build to begin.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Operations Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🚀 Deploy Command Center</h4>
            
            <div className="space-y-2">
              <button 
                onClick={runBuild} 
                disabled={buildStatus === 'building' || buildStatus === 'deploying'}
                className="w-full py-2.5 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer disabled:opacity-50 flex items-center justify-center gap-2"
              >
                <RefreshCw className={`h-3.5 w-3.5 ${buildStatus === 'building' ? 'animate-spin' : ''}`} />
                {buildStatus === 'building' ? 'Building...' : 'Run Production Build'}
              </button>

              <button 
                onClick={runDeploy} 
                disabled={buildStatus !== 'built' || buildStatus === 'deploying'}
                className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs rounded-lg cursor-pointer disabled:opacity-50 disabled:bg-slate-800 disabled:text-slate-500 flex items-center justify-center gap-2"
              >
                <Globe className="h-3.5 w-3.5" />
                {buildStatus === 'deploying' ? 'Deploying...' : 'Deploy to Production'}
              </button>
            </div>

            <div className="border-t border-slate-900 pt-4 space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Environment Configuration</span>
              <div className="flex gap-2">
                <button
                  onClick={() => { setEnvMode('dev'); setLog('Local mode: Env loaded from .env.local on your laptop.'); }}
                  className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                    envMode === 'dev' ? 'bg-amber-950/20 border-amber-500/40 text-amber-400' : 'border-slate-800 text-slate-400'
                  }`}
                >
                  💻 Local Env
                </button>
                <button
                  onClick={() => { setEnvMode('prod'); setLog('Production mode: Env injected securely by Hosting provider, never exposed.'); }}
                  className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                    envMode === 'prod' ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-450' : 'border-slate-800 text-slate-400'
                  }`}
                >
                  🔒 Secure Prod Env
                </button>
              </div>
            </div>

            <button onClick={resetAll} className="w-full py-1.5 border border-slate-800 text-slate-400 text-[10px] rounded-lg hover:border-slate-700 cursor-pointer">
              Reset Simulator
            </button>
          </div>
          <div className="text-[9px] text-slate-555 italic mt-4">
            🏗️ npm run dev (Dev mode) vs npm run build (Optimized Prod)
          </div>
        </div>

        {/* Dashboard Output (Terminal / Env Variables / Metrics) */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* Tabs */}
            <div className="flex border-b border-slate-900">
              {['terminal', 'env', 'metrics'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-bold font-heading uppercase tracking-wider border-b-2 cursor-pointer transition-all ${
                    activeTab === tab 
                      ? 'border-primary text-primary' 
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {tab === 'terminal' ? '💻 Output Terminal' : tab === 'env' ? '🔑 Secret Config' : '📊 Prod Metrics'}
                </button>
              ))}
            </div>

            {/* Tab content */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[260px] overflow-auto whitespace-pre-wrap">
              {activeTab === 'terminal' && (
                <div className="space-y-1 text-slate-300">
                  {buildLogs.length > 0 ? (
                    buildLogs.map((line, idx) => (
                      <div key={idx} className={line.startsWith('✓') || line.startsWith('🎉') || line.includes('successful') ? 'text-emerald-450 font-bold' : line.startsWith('▶') ? 'text-sky-400 font-bold' : ''}>
                        {line}
                      </div>
                    ))
                  ) : (
                    <div className="text-slate-600 text-center py-16 font-sans">
                      Terminal Idle. Run Production Build command to see Next.js compilation logs.
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'env' && (
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-slate-500 border-b border-slate-900 pb-2">
                    <span>Variable Name</span>
                    <span>Value (Status: {envMode === 'dev' ? 'Exposed Local' : 'Encrypted Cloud'})</span>
                  </div>
                  {Object.entries(envVars).map(([key, val]) => (
                    <div key={key} className="flex justify-between items-center py-1.5 border-b border-slate-900/50">
                      <span className="text-primary font-bold">{key}</span>
                      <span className={envMode === 'dev' ? 'text-amber-400' : 'text-slate-555'}>
                        {envMode === 'dev' ? val : '•••••••••••••••• (Injected at Runtime)'}
                      </span>
                    </div>
                  ))}
                  <div className="text-[9px] text-slate-555 italic mt-4 font-sans leading-relaxed">
                    💡 {envMode === 'dev' 
                      ? '⚠️ Warning: Local environment variables live on your hard drive in a plain-text file. Never commit them to Git!' 
                      : '✅ Secure: Variables are stored directly in Vercel/Azure hosting dashboard and injected on the server node at boot time.'}
                  </div>
                </div>
              )}

              {activeTab === 'metrics' && (
                <div className="space-y-4 font-sans">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-3 border border-slate-900 rounded-lg bg-slate-900/10">
                      <span className="text-slate-500 block text-[9px] font-bold">Development mode (dev)</span>
                      <div className="flex flex-col mt-2 space-y-1 font-mono text-[9px]">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Bundle Size:</span>
                          <span className="text-amber-400">2.1 MB</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Hydration Latency:</span>
                          <span className="text-amber-400">450ms</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Dev Server Port:</span>
                          <span className="text-amber-400">localhost:3000</span>
                        </div>
                      </div>
                    </div>

                    <div className="p-3 border border-slate-900 rounded-lg bg-slate-900/10">
                      <span className="text-primary block text-[9px] font-bold">Production mode (build)</span>
                      <div className="flex flex-col mt-2 space-y-1 font-mono text-[9px]">
                        <div className="flex justify-between">
                          <span className="text-slate-400">Bundle Size:</span>
                          <span className="text-emerald-450 font-bold">142 kB (optimized)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Hydration Latency:</span>
                          <span className="text-emerald-450 font-bold">15ms (static/SSR)</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Deployment Target:</span>
                          <span className="text-emerald-450 font-bold">Global Edge CDN</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-[9px] text-slate-555 italic mt-4 font-sans leading-relaxed">
                    💡 Next.js production builds tree-shake dead code, compress bundles, optimize images, and generate pre-rendered static content chunks to deliver instant load speeds.
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 94. TypeScript Intro Demo (Episode 94)
function TsWhyTypeScriptDemo() {
  const [compilerMode, setCompilerMode] = useState('js'); // 'js' or 'ts'
  const [selectedPayload, setSelectedPayload] = useState('valid'); // 'valid', 'number-name', 'missing-prop', 'null-val'
  const [output, setOutput] = useState(null); // { type: 'success'|'error', text: string }
  const [compileStatus, setCompileStatus] = useState('idle'); // 'idle', 'error', 'success'
  const [log, setLog] = useState('Select an input payload and compiler mode to see the differences.');

  const payloads = {
    valid: { label: '{ name: "Rahul" }', desc: 'Valid string name' },
    'number-name': { label: '{ name: 123 }', desc: 'Number type name' },
    'missing-prop': { label: '{ username: "Rahul" }', desc: 'Missing "name" property' },
    'null-val': { label: 'null', desc: 'Null value' }
  };

  const getDiagnostics = () => {
    if (compilerMode === 'js') return null;
    switch (selectedPayload) {
      case 'number-name':
        return {
          file: 'login.ts',
          line: 6,
          message: "Type 'number' is not assignable to type 'string'.",
          code: 'login({ name: 123 });\n              ~~~'
        };
      case 'missing-prop':
        return {
          file: 'login.ts',
          line: 6,
          message: "Argument of type '{ username: string; }' is not assignable to parameter of type '{ name: string; }'. Property 'name' is missing.",
          code: 'login({ username: "Rahul" });\n      ~~~~~~~~~~~~~~~~~~~~~'
        };
      case 'null-val':
        return {
          file: 'login.ts',
          line: 6,
          message: "Argument of type 'null' is not assignable to parameter of type '{ name: string; }'.",
          code: 'login(null);\n      ~~~~'
        };
      default:
        return null;
    }
  };

  const handleRun = () => {
    setOutput(null);

    // In JS mode, run immediately and crash at runtime
    if (compilerMode === 'js') {
      setLog('🏃 Running JavaScript execution...');
      setTimeout(() => {
        switch (selectedPayload) {
          case 'valid':
            setOutput({ type: 'success', text: 'RAHUL' });
            setLog('✅ JavaScript executed successfully. Output: "RAHUL"');
            break;
          case 'number-name':
            setOutput({ type: 'error', text: 'TypeError: user.name.toUpperCase is not a function' });
            setLog('💥 Runtime Crash! JavaScript executed the function blindly and crashed.');
            break;
          case 'missing-prop':
            setOutput({ type: 'error', text: "TypeError: Cannot read properties of undefined (reading 'toUpperCase')" });
            setLog('💥 Runtime Crash! Cannot read properties of undefined.');
            break;
          case 'null-val':
            setOutput({ type: 'error', text: "TypeError: Cannot read properties of null (reading 'name')" });
            setLog('💥 Runtime Crash! Cannot read properties of null.');
            break;
          default:
            break;
        }
      }, 500);
    } else {
      // TS mode
      const diag = getDiagnostics();
      if (diag) {
        setLog('❌ Compilation failed! TypeScript refused to build.');
        setCompileStatus('error');
      } else {
        setLog('⚙️ TypeScript compilation successful. Running compiled JS...');
        setCompileStatus('success');
        setTimeout(() => {
          setOutput({ type: 'success', text: 'RAHUL' });
          setLog('✅ Compiled successfully. Output: "RAHUL"');
        }, 500);
      }
    }
  };

  const handleSetMode = (m) => {
    setCompilerMode(m);
    setOutput(null);
    setCompileStatus('idle');
  };

  const handleSetPayload = (p) => {
    setSelectedPayload(p);
    setOutput(null);
    setCompileStatus('idle');
  };

  const diag = getDiagnostics();

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">👮 Compiler Checkpoint</h4>

            {/* Mode selection */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block font-sans">Language Mode</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleSetMode('js')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg border cursor-pointer transition ${
                    compilerMode === 'js' ? 'bg-amber-950/20 border-amber-500/40 text-amber-400' : 'border-slate-800 text-slate-400'
                  }`}
                >
                  🟡 JavaScript (Friendly)
                </button>
                <button
                  onClick={() => handleSetMode('ts')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg border cursor-pointer transition ${
                    compilerMode === 'ts' ? 'bg-sky-950/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                  }`}
                >
                  🔵 TypeScript (Strict)
                </button>
              </div>
            </div>

            {/* Input payload selector */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block font-sans">Choose Input Payload</span>
              <div className="flex flex-col gap-2">
                {Object.entries(payloads).map(([key, item]) => (
                  <button
                    key={key}
                    onClick={() => handleSetPayload(key)}
                    className={`w-full py-2 px-3 text-xs text-left rounded-lg border cursor-pointer transition flex justify-between items-center ${
                      selectedPayload === key
                        ? 'bg-slate-900 border-slate-700 text-white'
                        : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    <span className="font-mono">{item.label}</span>
                    <span className="text-[8px] text-slate-500 font-sans">{item.desc}</span>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={handleRun}
              className={`w-full py-2.5 font-bold text-xs rounded-lg cursor-pointer transition flex items-center justify-center gap-2 ${
                compilerMode === 'ts' && diag
                  ? 'bg-red-950/20 border border-red-500/40 text-red-400 cursor-not-allowed'
                  : 'bg-primary text-slate-950 hover:bg-sky-400'
              }`}
              disabled={compilerMode === 'ts' && !!diag}
            >
              <Play className="h-3.5 w-3.5" />
              {compilerMode === 'ts' && diag ? 'Compilation Failed' : 'Run Code'}
            </button>
          </div>

          <div className="text-[9px] text-slate-500 italic mt-4">
            👮 Catch errors before running.
          </div>
        </div>

        {/* Diagnostic / Console Output */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* Editor mock tab header */}
            <div className="flex border-b border-slate-900 justify-between items-center pb-2">
              <span className="text-xs font-bold text-slate-400 font-sans">
                📄 {compilerMode === 'js' ? 'index.js' : 'index.ts'}
              </span>
              <span className={`text-[8px] font-bold px-2 py-0.5 rounded ${
                compilerMode === 'ts' ? 'bg-sky-500/20 text-sky-400' : 'bg-amber-500/20 text-amber-400'
              }`}>
                {compilerMode === 'ts' ? 'STATICALLY TYPED' : 'DYNAMICALLY TYPED'}
              </span>
            </div>

            {/* Code editor / Error display panel */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[260px] flex flex-col justify-between">
              <div className="space-y-3">
                {/* Code segment */}
                <div className="text-slate-400 bg-slate-900/30 p-3 rounded-lg border border-slate-900">
                  <div>
                    {compilerMode === 'js'
                      ? 'function login(user) {\n  return user.name.toUpperCase();\n}'
                      : 'interface User {\n  name: string;\n}\n\nfunction login(user: User) {\n  return user.name.toUpperCase();\n}'}
                  </div>
                  <div className="mt-2 text-slate-500">
                    {`login(${payloads[selectedPayload].label});`}
                  </div>
                </div>

                {/* Compile Diagnostics (TypeScript compile error) */}
                {compilerMode === 'ts' && diag && (
                  <div className="p-3 border border-red-500/20 bg-red-950/10 rounded-lg text-red-400 space-y-1">
                    <div className="font-bold flex items-center gap-1.5 text-[9px] uppercase tracking-wider">
                      <span>❌ Compile Error</span>
                      <span className="text-[8px] text-slate-500 font-mono font-normal">[{diag.file}:{diag.line}]</span>
                    </div>
                    <div className="text-[10px] whitespace-pre-wrap">{diag.message}</div>
                    <pre className="text-[9px] text-slate-400 bg-slate-950 p-2 rounded mt-1.5 border border-slate-900/50">
                      {diag.code}
                    </pre>
                  </div>
                )}

                {/* Compilation Success (TypeScript) */}
                {compilerMode === 'ts' && compileStatus === 'success' && (
                  <div className="p-3 border border-emerald-500/20 bg-emerald-950/10 rounded-lg text-emerald-450 text-[10px]">
                    ✓ Compile succeeded. JavaScript output file created.
                  </div>
                )}

                {/* Execution Output */}
                {output && (
                  <div className={`p-3 border rounded-lg ${
                    output.type === 'error'
                      ? 'border-red-500/30 bg-red-950/20 text-red-400 font-bold'
                      : 'border-emerald-500/30 bg-emerald-950/10 text-emerald-450 font-bold'
                  }`}>
                    <div className="text-[8px] text-slate-500 uppercase tracking-wider mb-1">
                      {output.type === 'error' ? '💥 Runtime Error Output' : '🖥️ Console Output'}
                    </div>
                    <div>{output.text}</div>
                  </div>
                )}

                {!diag && !output && (
                  <div className="text-slate-600 text-center py-12 font-sans">
                    Click "Run Code" to start execution trace.
                  </div>
                )}
              </div>

              {/* Memory Aid */}
              <div className="text-[8px] text-slate-500 font-sans border-t border-slate-900 pt-3 flex justify-between">
                <span>⚡ TypeScript compiler prevents bad data from ever hitting runtime.</span>
                <span>tsc version 5.0+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 95. TypeScript Inference & Primitives Demo (Episode 95)
function TsInferencePrimitivesDemo() {
  const [inferenceMode, setInferenceMode] = useState('inferred'); // 'inferred' or 'explicit'
  const [selectedVar, setSelectedVar] = useState('age'); // 'age', 'name', 'isAdmin', 'selectedUser', 'data'
  const [reassignVal, setReassignVal] = useState('string'); // 'number', 'string', 'boolean', 'null'
  const [reassignOutput, setReassignOutput] = useState(null); // { error: boolean, msg: string }
  const [activeTab, setActiveTab] = useState('primitives'); // 'primitives', 'hotel-analogy'
  const [activePrimitive, setActivePrimitive] = useState('string'); // 'string', 'number', 'boolean', 'null', 'undefined', 'bigint', 'symbol'
  const [log, setLog] = useState('Check how TypeScript infers types automatically or explicitly.');

  const variables = {
    age: { val: '25', inferred: 'number', explicit: 'let age: number = 25;' },
    name: { val: '"Satya"', inferred: 'string', explicit: 'let name: string = "Satya";' },
    isAdmin: { val: 'false', inferred: 'boolean', explicit: 'let isAdmin: boolean = false;' },
    selectedUser: { val: 'null', inferred: 'any', explicit: 'let selectedUser: null = null;' },
    data: { val: undefined, inferred: 'any', explicit: 'let data: any;' }
  };

  const primitives = {
    string: {
      type: 'string',
      example: 'let name: string = "Satya";',
      desc: 'Text values enclosed in single or double quotes.',
      hotel: 'Room occupied by a guest with a specific name.'
    },
    number: {
      type: 'number',
      example: 'let salary: number = 98000;',
      desc: 'Double-precision 64-bit floating point values.',
      hotel: 'Room tariff / numeric count of occupants.'
    },
    boolean: {
      type: 'boolean',
      example: 'let isAdmin: boolean = false;',
      desc: 'Simple true or false logical flags.',
      hotel: 'Room keycard access active? (True/False)'
    },
    null: {
      type: 'null',
      example: 'let user: null = null;',
      desc: 'Intended absence of any object value.',
      hotel: 'Room is cleaned and deliberately kept empty (No guests assigned yet).'
    },
    undefined: {
      type: 'undefined',
      example: 'let address: undefined = undefined;',
      desc: 'Uninitialized value variable default.',
      hotel: 'Room has not been assigned a status yet (Forgot to check).'
    },
    bigint: {
      type: 'bigint',
      example: 'let population: bigint = 9007199254740993n;',
      desc: 'Very large integers beyond standard Number range.',
      hotel: 'Database of all global rooms in the hotel chain.'
    },
    symbol: {
      type: 'symbol',
      example: 'const id: symbol = Symbol("id");',
      desc: 'Unique and immutable primitive identifier.',
      hotel: 'One-of-a-kind physical master key card.'
    }
  };

  const handleModeChange = (mode) => {
    setInferenceMode(mode);
    setLog(`Switched view to ${mode} typing mode.`);
  };

  const handleVarSelect = (v) => {
    setSelectedVar(v);
    setReassignOutput(null);
    setLog(`Selected variable: "${v}". Check its declaration structure.`);
  };

  const handleTestReassignment = () => {
    const currentInferred = variables[selectedVar].inferred;
    
    let isError = false;
    let errorMsg = '';

    if (currentInferred === 'any') {
      isError = false;
      errorMsg = `✓ Allowed! Variable "${selectedVar}" is typed "any", so any value assignment works.`;
    } else if (currentInferred !== reassignVal) {
      isError = true;
      errorMsg = `❌ Type Error: Type '${reassignVal}' is not assignable to type '${currentInferred}'.`;
    } else {
      isError = false;
      errorMsg = `✓ Allowed! Value of type '${reassignVal}' matches the declared/inferred type.`;
    }

    setReassignOutput({ error: isError, msg: errorMsg });
    setLog(isError ? '❌ Reassignment failed: Type Mismatch.' : '✅ Reassignment successful: Type Matches.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Control Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🧠 Mind Reader Simulator</h4>

            {/* Inference Toggler */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Typing Display</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleModeChange('inferred')}
                  className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                    inferenceMode === 'inferred' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                  }`}
                >
                  🧠 Inferred Type
                </button>
                <button
                  onClick={() => handleModeChange('explicit')}
                  className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                    inferenceMode === 'explicit' ? 'bg-violet-955/20 border-violet-500/40 text-violet-400' : 'border-slate-800 text-slate-400'
                  }`}
                >
                  🏷️ Explicit Type
                </button>
              </div>
            </div>

            {/* Variable List */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Select Variable</span>
              <div className="grid grid-cols-2 gap-2">
                {Object.keys(variables).map(v => (
                  <button
                    key={v}
                    onClick={() => handleVarSelect(v)}
                    className={`py-1.5 px-2 text-left rounded-lg text-[10px] font-mono border cursor-pointer transition ${
                      selectedVar === v
                        ? 'bg-slate-900 border-slate-700 text-white font-bold'
                        : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    let {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Reassignment Tester */}
            <div className="border-t border-slate-900 pt-4 space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Try Reassigning Value</span>
              <div className="flex gap-2">
                <select
                  value={reassignVal}
                  onChange={e => { setReassignVal(e.target.value); setReassignOutput(null); }}
                  className="flex-1 bg-slate-950 border border-slate-900 rounded-lg px-2 py-1.5 text-[10px] text-white cursor-pointer"
                >
                  <option value="number">Number (30)</option>
                  <option value="string">String ("Hello")</option>
                  <option value="boolean">Boolean (true)</option>
                  <option value="null">Null (null)</option>
                </select>
                <button
                  onClick={handleTestReassignment}
                  className="py-1.5 px-3 bg-primary text-slate-950 font-bold text-[10px] rounded-lg hover:bg-sky-400 cursor-pointer"
                >
                  Test
                </button>
              </div>
            </div>
          </div>

          <div className="text-[9px] text-slate-500 italic mt-4 font-sans">
            Inferred type is automatically detected from the initial value.
          </div>
        </div>

        {/* Right Output Dashboard */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* Tab selection */}
            <div className="flex border-b border-slate-900">
              {['primitives', 'hotel-analogy'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 text-xs font-bold font-heading uppercase tracking-wider border-b-2 cursor-pointer transition-all ${
                    activeTab === tab 
                      ? 'border-primary text-primary' 
                      : 'border-transparent text-slate-500 hover:text-slate-300'
                  }`}
                >
                  {tab === 'primitives' ? '🏷️ Primitive Reference' : '🏨 Hotel Analogy'}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[260px] overflow-auto">
              {activeTab === 'primitives' && (
                <div className="space-y-4">
                  {/* Declaration Block */}
                  <div className="bg-slate-900/30 p-3 rounded-lg border border-slate-900 text-slate-300">
                    <div className="text-slate-500">// TypeScript Declaration File</div>
                    <div className="mt-1">
                      {inferenceMode === 'inferred' ? (
                        <>
                          let {selectedVar} = {variables[selectedVar].val !== undefined ? variables[selectedVar].val : 'undefined'};{' '}
                          <span className="text-sky-400 font-bold italic">// Inferred as: {variables[selectedVar].inferred}</span>
                        </>
                      ) : (
                        <span className="text-violet-400 font-bold">{variables[selectedVar].explicit}</span>
                      )}
                    </div>
                  </div>

                  {/* Reassignment Output Diagnostic */}
                  {reassignOutput && (
                    <div className={`p-3 border rounded-lg ${
                      reassignOutput.error
                        ? 'border-red-500/20 bg-red-950/10 text-red-400 font-bold'
                        : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450 font-bold'
                    }`}>
                      <div className="text-[8px] text-slate-500 uppercase tracking-wider mb-1">
                        {reassignOutput.error ? '❌ TypeScript Compiler Error' : '✓ Safe Code'}
                      </div>
                      <div className="text-[10px] whitespace-pre-wrap">{reassignOutput.msg}</div>
                    </div>
                  )}

                  {/* Primitive list tags */}
                  <div className="space-y-2">
                    <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block font-sans">JavaScript Primitives Reference</span>
                    <div className="flex flex-wrap gap-1.5 font-sans">
                      {Object.keys(primitives).map(p => (
                        <button
                          key={p}
                          onClick={() => setActivePrimitive(p)}
                          className={`py-1 px-2.5 rounded-full text-[9px] font-bold cursor-pointer transition ${
                            activePrimitive === p
                              ? 'bg-primary text-slate-950'
                              : 'bg-slate-900 border border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                    </div>

                    <div className="p-3 bg-slate-900/10 border border-slate-900 rounded-lg space-y-1 mt-2">
                      <div className="text-primary font-bold text-[10px]">{primitives[activePrimitive].type.toUpperCase()} TYPE</div>
                      <div className="text-slate-400 font-mono text-[9px]">{primitives[activePrimitive].example}</div>
                      <div className="text-[9px] text-slate-500 font-sans leading-normal pt-1">{primitives[activePrimitive].desc}</div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'hotel-analogy' && (
                <div className="space-y-4 font-sans leading-relaxed">
                  <div className="flex items-start gap-3 p-3 bg-slate-900/25 border border-slate-900 rounded-lg">
                    <div className="text-2xl mt-1">🏨</div>
                    <div>
                      <h5 className="text-xs font-bold text-white font-heading">Null vs Undefined Room Status</h5>
                      <p className="text-[9px] text-slate-500 mt-1">
                        Understanding the difference in variables is essential.
                      </p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-[9px]">
                    <div className="p-3 border border-slate-900 bg-slate-900/5 rounded-lg space-y-1.5">
                      <span className="font-bold text-amber-400">❓ Undefined order</span>
                      <p className="text-slate-555">Customer walked into the restaurant, but receptionist has not assigned a waiter or order status yet. Default initial state.</p>
                      <span className="text-[8px] font-mono text-slate-600 block bg-slate-950 p-1 rounded">let order; // undefined</span>
                    </div>

                    <div className="p-3 border border-slate-900 bg-slate-900/5 rounded-lg space-y-1.5">
                      <span className="font-bold text-emerald-450">✓ Null order</span>
                      <p className="text-slate-555">Customer explicitly cancelled the order. The waiter deliberately clears the status and assigns it to empty. Explicit empty state.</p>
                      <span className="text-[8px] font-mono text-slate-600 block bg-slate-950 p-1 rounded">let order = null;</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 96. TypeScript Union & Literal Types Demo (Episode 96)
function TsUnionLiteralDemo() {
  const [demoMode, setDemoMode] = useState('union'); // 'union', 'literal', 'narrowing'
  
  // Union States
  const [unionInput, setUnionInput] = useState('number'); // 'number', 'string', 'boolean'
  const [unionOutput, setUnionOutput] = useState(null);

  // Literal States
  const [literalInput, setLiteralInput] = useState('Pending'); // 'Pending', 'Approved', 'Rejected', 'Completed'
  const [literalOutput, setLiteralOutput] = useState(null);

  // Narrowing States
  const [narrowingMode, setNarrowingMode] = useState('without'); // 'without', 'with'
  const [narrowingInput, setNarrowingInput] = useState('EMP-999'); // 'EMP-999', '1234'
  const [narrowingOutput, setNarrowingOutput] = useState(null);

  const [log, setLog] = useState('Select a sub-topic and trigger code evaluation.');

  const handleDemoSelect = (mode) => {
    setDemoMode(mode);
    setUnionOutput(null);
    setLiteralOutput(null);
    setNarrowingOutput(null);
    setLog(`Switched simulator to ${mode} mode.`);
  };

  const handleRunUnion = () => {
    if (unionInput === 'boolean') {
      setUnionOutput({
        error: true,
        msg: "❌ Compile Error: Type 'boolean' is not assignable to type 'string | number'."
      });
      setLog('❌ Compilation failed: Type boolean cannot fit into string | number union.');
    } else {
      const displayVal = unionInput === 'number' ? '1001' : '"EMP-1001"';
      setUnionOutput({
        error: false,
        msg: `✓ Compiled successfully! ID stored as: ${displayVal}`
      });
      setLog('✅ Value accepted by the Union type.');
    }
  };

  const handleRunLiteral = () => {
    if (literalInput === 'Completed') {
      setLiteralOutput({
        error: true,
        msg: "❌ Compile Error: Type '\"Completed\"' is not assignable to type '\"Pending\" | \"Approved\" | \"Rejected\"'."
      });
      setLog('❌ Compilation failed: "Completed" is not in the approved literal list.');
    } else {
      setLiteralOutput({
        error: false,
        msg: `✓ Status updated successfully to "${literalInput}"`
      });
      setLog('✅ Value accepted by the Literal type.');
    }
  };

  const handleRunNarrowing = () => {
    if (narrowingMode === 'without') {
      setNarrowingOutput({
        error: true,
        msg: "❌ Compile Error: Property 'toUpperCase' does not exist on type 'string | number'. Property 'toUpperCase' does not exist on type 'number'."
      });
      setLog('❌ Compilation failed: Cannot safely call toUpperCase() without checking if it is a number first.');
    } else {
      const isStr = isNaN(Number(narrowingInput));
      if (isStr) {
        setNarrowingOutput({
          error: false,
          msg: `✓ Success! Narrowed type to 'string'. Output: ${narrowingInput.toUpperCase()}`
        });
        setLog('✅ Type narrowing successful. Converted to uppercase.');
      } else {
        setNarrowingOutput({
          error: false,
          msg: `✓ Success! Narrowed type to 'number'. Output: (Number IDs cannot be uppercased, logging raw ID: ${narrowingInput})`
        });
        setLog('✅ Type narrowing successful. Logged raw number ID.');
      }
    }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls Column */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🎭 Multi-Talent Panel</h4>

            {/* Concept Selector */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Simulator Mode</span>
              <div className="flex flex-col gap-1.5">
                {[
                  { key: 'union', label: '🎭 Union (string | number)' },
                  { key: 'literal', label: '📋 Literal ("Pending" | ...)' },
                  { key: 'narrowing', label: '🔍 Narrowing (typeof ID check)' }
                ].map(item => (
                  <button
                    key={item.key}
                    onClick={() => handleDemoSelect(item.key)}
                    className={`py-2 px-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                      demoMode === item.key
                        ? 'bg-slate-900 border-slate-700 text-white font-bold'
                        : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Conditional Controls based on mode */}
            {demoMode === 'union' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Choose Input Variable Type</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => { setUnionInput('number'); setUnionOutput(null); }}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                      unionInput === 'number' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    1001 (Number)
                  </button>
                  <button
                    onClick={() => { setUnionInput('string'); setUnionOutput(null); }}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                      unionInput === 'string' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    "EMP-1001"
                  </button>
                  <button
                    onClick={() => { setUnionInput('boolean'); setUnionOutput(null); }}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                      unionInput === 'boolean' ? 'bg-red-950/20 border-red-500/40 text-red-400' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    true (Boolean)
                  </button>
                </div>
                <button onClick={handleRunUnion} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Assign ID
                </button>
              </div>
            )}

            {demoMode === 'literal' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Choose Status Value</span>
                <div className="grid grid-cols-2 gap-2">
                  {['Pending', 'Approved', 'Rejected', 'Completed'].map(status => (
                    <button
                      key={status}
                      onClick={() => { setLiteralInput(status); setLiteralOutput(null); }}
                      className={`py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                        literalInput === status
                          ? status === 'Completed'
                            ? 'bg-red-950/20 border-red-500/40 text-red-400'
                            : 'bg-emerald-950/20 border-emerald-500/40 text-emerald-400'
                          : 'border-slate-800 text-slate-400'
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
                <button onClick={handleRunLiteral} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Update Status
                </button>
              </div>
            )}

            {demoMode === 'narrowing' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Narrowing Checks</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => { setNarrowingMode('without'); setNarrowingOutput(null); }}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                      narrowingMode === 'without' ? 'bg-amber-955/20 border-amber-500/40 text-amber-400' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    No Checking
                  </button>
                  <button
                    onClick={() => { setNarrowingMode('with'); setNarrowingOutput(null); }}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                      narrowingMode === 'with' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    With Narrowing
                  </button>
                </div>
                
                <div className="space-y-1">
                  <span className="text-[8px] text-slate-500 font-sans block">Test ID Value</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setNarrowingInput('EMP-999'); setNarrowingOutput(null); }}
                      className={`flex-1 py-1 text-[8px] rounded border cursor-pointer ${
                        narrowingInput === 'EMP-999' ? 'border-primary text-primary' : 'border-slate-800 text-slate-555'
                      }`}
                    >
                      "EMP-999" (string)
                    </button>
                    <button
                      onClick={() => { setNarrowingInput('1234'); setNarrowingOutput(null); }}
                      className={`flex-1 py-1 text-[8px] rounded border cursor-pointer ${
                        narrowingInput === '1234' ? 'border-primary text-primary' : 'border-slate-800 text-slate-555'
                      }`}
                    >
                      1234 (number)
                    </button>
                  </div>
                </div>

                <button onClick={handleRunNarrowing} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Compile & Run
                </button>
              </div>
            )}
          </div>

          <div className="text-[9px] text-slate-500 italic mt-4">
            Union: multiple roles. Literal: approved values. Narrowing: typeof security guard.
          </div>
        </div>

        {/* Console & Code Display Column */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* mock terminal header */}
            <div className="flex border-b border-slate-900 justify-between items-center pb-2">
              <span className="text-xs font-bold text-slate-400 font-sans">
                📄 {demoMode === 'narrowing' ? 'narrowing-check.ts' : 'employee-types.ts'}
              </span>
              <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 uppercase">
                {demoMode} simulator
              </span>
            </div>

            {/* Diagnostic Console Panel */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[260px] flex flex-col justify-between">
              <div className="space-y-3">
                {/* Code definition preview */}
                <div className="text-slate-400 bg-slate-900/30 p-3 rounded-lg border border-slate-900 leading-normal">
                  {demoMode === 'union' && (
                    <>
                      <span className="text-purple-400">let</span> employeeId: <span className="text-sky-400">number | string</span>;
                      <div className="text-slate-500 mt-1">// Try assigning value:</div>
                      <div className="mt-1">
                        employeeId = {unionInput === 'number' ? '1001' : unionInput === 'string' ? '"EMP-1001"' : 'true'};
                      </div>
                    </>
                  )}

                  {demoMode === 'literal' && (
                    <>
                      <span className="text-purple-400">type</span> Status = <span className="text-sky-400">"Pending" | "Approved" | "Rejected"</span>;
                      <div className="mt-1"><span className="text-purple-400">let</span> currentStatus: Status;</div>
                      <div className="text-slate-500 mt-1">// Try updating status to:</div>
                      <div className="mt-1">
                        currentStatus = <span className="text-amber-400">"{literalInput}"</span>;
                      </div>
                    </>
                  )}

                  {demoMode === 'narrowing' && (
                    <>
                      <span className="text-purple-400">function</span> printId(id: <span className="text-sky-400">number | string</span>) {'{'}
                      {narrowingMode === 'without' ? (
                        <div className="pl-4 text-red-400 font-bold">
                          id.toUpperCase(); <span className="text-[8px] text-slate-500 font-normal">// ❌ TS Alert: might be a number</span>
                        </div>
                      ) : (
                        <div className="pl-4">
                          <span className="text-purple-400">if</span> (typeof id === <span className="text-amber-400">"string"</span>) {'{'}
                          <div className="pl-4 text-emerald-450">console.log(id.toUpperCase());</div>
                          {'}'} <span className="text-purple-400">else</span> {'{'}
                          <div className="pl-4 text-slate-400">console.log(id); // Safe as number</div>
                          {'}'}
                        </div>
                      )}
                      {'}'}
                    </>
                  )}
                </div>

                {/* Compile Diagnostics Console outputs */}
                {demoMode === 'union' && unionOutput && (
                  <div className={`p-3 border rounded-lg ${
                    unionOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {unionOutput.msg}
                  </div>
                )}

                {demoMode === 'literal' && literalOutput && (
                  <div className={`p-3 border rounded-lg ${
                    literalOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {literalOutput.msg}
                  </div>
                )}

                {demoMode === 'narrowing' && narrowingOutput && (
                  <div className={`p-3 border rounded-lg ${
                    narrowingOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {narrowingOutput.msg}
                  </div>
                )}
              </div>

              {/* Memory assistance footer */}
              <div className="text-[8px] text-slate-500 font-sans border-t border-slate-900 pt-3 flex justify-between">
                <span>⚡ Union allows multiple options; Narrowing checks identity.</span>
                <span>tsc version 5.0+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 97. TypeScript Aliases vs Interfaces Demo (Episode 97)
function TsAliasesInterfacesDemo() {
  const [constructMode, setConstructMode] = useState('interface'); // 'interface' or 'type'
  const [activeTab, setActiveTab] = useState('merging'); // 'merging', 'unions', 'inheritance'
  const [output, setOutput] = useState(null); // { error: boolean, msg: string }
  const [log, setLog] = useState('Select a feature and execute compiler simulations.');

  const handleConstructToggle = (mode) => {
    setConstructMode(mode);
    setOutput(null);
    setLog(`Switched simulator construct mode to: ${mode}`);
  };

  const handleTabToggle = (tab) => {
    setActiveTab(tab);
    setOutput(null);
    setLog(`Switched comparison topic to: ${tab}`);
  };

  const runMergingSim = () => {
    if (constructMode === 'interface') {
      setOutput({
        error: false,
        msg: `✓ Merging Success!\n\ninterface Employee {\n  name: string;\n}\ninterface Employee {\n  salary: number;\n}\n\n// Result shape (Merged):\n// { name: string; salary: number; }`
      });
      setLog('✅ Declaration Merging works perfectly on Interfaces.');
    } else {
      setOutput({
        error: true,
        msg: `❌ Compile Error: Duplicate identifier 'Employee'.\n\ntype Employee = {\n  name: string;\n};\ntype Employee = {\n  salary: number;\n}; // 💥 Cannot redefine type alias!`
      });
      setLog('❌ Redeclaration of Type Aliases is illegal in TypeScript.');
    }
  };

  const runUnionsSim = () => {
    if (constructMode === 'type') {
      setOutput({
        error: false,
        msg: `✓ Union Creation Success!\n\ntype Status = "Pending" | "Approved" | "Rejected";\ntype ID = string | number;\n\n// Type Alias safely stores primitive/literal unions.`
      });
      setLog('✅ Type Aliases can cleanly represent unions.');
    } else {
      setOutput({
        error: true,
        msg: `❌ Compile Error: An interface cannot describe a primitive or union value directly.\n\ninterface Status = "Pending" | "Approved"; // 💥 Syntax Error!`
      });
      setLog('❌ Interfaces are restricted to object contracts.');
    }
  };

  const runInheritanceSim = () => {
    if (constructMode === 'interface') {
      setOutput({
        error: false,
        msg: `✓ Interface Inheritance (extends):\n\ninterface Person {\n  name: string;\n}\ninterface Employee extends Person {\n  salary: number;\n}\n\n// Safe and structured.`
      });
      setLog('✅ Interfaces extend other interfaces using the "extends" keyword.');
    } else {
      setOutput({
        error: false,
        msg: `✓ Type Alias Inheritance (& Intersection):\n\ntype Person = {\n  name: string;\n};\ntype Employee = Person & {\n  salary: number;\n};\n\n// Safe and flexible.`
      });
      setLog('✅ Type aliases inherit via Intersection (&) operator.');
    }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Control Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🪪 ID Template Designer</h4>

            {/* Mode selection toggle */}
            <div className="space-y-2">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Construct Type</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleConstructToggle('interface')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg border cursor-pointer transition ${
                    constructMode === 'interface' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                  }`}
                >
                  🪪 Interface
                </button>
                <button
                  onClick={() => handleConstructToggle('type')}
                  className={`flex-1 py-2 text-xs font-bold rounded-lg border cursor-pointer transition ${
                    constructMode === 'type' ? 'bg-violet-955/20 border-violet-500/40 text-violet-400' : 'border-slate-800 text-slate-400'
                  }`}
                >
                  📄 Type Alias
                </button>
              </div>
            </div>

            {/* Feature selector */}
            <div className="space-y-2 border-t border-slate-900 pt-3">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Compare Topic</span>
              <div className="flex flex-col gap-1.5">
                {[
                  { key: 'merging', label: '🤝 Declaration Merging' },
                  { key: 'unions', label: '🎭 Union & Literal Support' },
                  { key: 'inheritance', label: '🧬 Inheritance (extends vs &)' }
                ].map(item => (
                  <button
                    key={item.key}
                    onClick={() => handleTabToggle(item.key)}
                    className={`py-2 px-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                      activeTab === item.key
                        ? 'bg-slate-900 border-slate-700 text-white font-bold'
                        : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Run Button */}
            <button
              onClick={() => {
                if (activeTab === 'merging') runMergingSim();
                if (activeTab === 'unions') runUnionsSim();
                if (activeTab === 'inheritance') runInheritanceSim();
              }}
              className="w-full py-2.5 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer"
            >
              Test Compiler Output
            </button>
          </div>

          <div className="text-[9px] text-slate-500 italic mt-4 font-sans">
            Interface describes objects. Type alias defines expressions.
          </div>
        </div>

        {/* Right Output Console */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* mock editor header */}
            <div className="flex border-b border-slate-900 justify-between items-center pb-2">
              <span className="text-xs font-bold text-slate-400 font-sans">
                📄 {constructMode === 'interface' ? 'models.d.ts' : 'types.ts'}
              </span>
              <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 uppercase">
                {constructMode} Mode
              </span>
            </div>

            {/* Diagnostic Console Panel */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[260px] flex flex-col justify-between">
              <div className="space-y-3">
                {/* Topic static info */}
                <div className="p-3 bg-slate-900/30 border border-slate-900 rounded-lg text-slate-400 leading-normal">
                  {activeTab === 'merging' && (
                    <>
                      <div className="text-primary font-bold mb-1">🤝 Declaration Merging</div>
                      <p className="text-[9px] text-slate-500 font-sans">
                        Defining the same structure name twice will merge them in Interfaces, but fails with Type Aliases.
                      </p>
                    </>
                  )}

                  {activeTab === 'unions' && (
                    <>
                      <div className="text-primary font-bold mb-1">🎭 Union & Literal Support</div>
                      <p className="text-[9px] text-slate-500 font-sans">
                        Type Aliases can model custom types like unions of string literals. Interfaces are strictly for object structures.
                      </p>
                    </>
                  )}

                  {activeTab === 'inheritance' && (
                    <>
                      <div className="text-primary font-bold mb-1">🧬 Inheritance (extends vs &)</div>
                      <p className="text-[9px] text-slate-500 font-sans">
                        Interfaces use `extends` for inheritances, while Type Aliases use Intersection (`&`). Both are supported but look different.
                      </p>
                    </>
                  )}
                </div>

                {/* Compilation output */}
                {output && (
                  <div className={`p-3 border rounded-lg whitespace-pre-wrap ${
                    output.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {output.msg}
                  </div>
                )}

                {!output && (
                  <div className="text-slate-650 text-center py-10 font-sans">
                    Click "Test Compiler Output" to simulate static checks.
                  </div>
                )}
              </div>

              {/* Memory Aid */}
              <div className="text-[8px] text-slate-500 font-sans border-t border-slate-900 pt-3 flex justify-between">
                <span>⚡ Prefer Interface for Objects, Type Alias for Unions.</span>
                <span>tsc version 5.0+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 98. TypeScript Functions Demo (Episode 98)
function TsFunctionsDemo() {
  const [activeSubTab, setActiveSubTab] = useState('parameters'); // 'parameters', 'return-types', 'defaults'
  const [paramInput, setParamInput] = useState('Satya'); // 'Satya', '100', 'missing'
  const [phoneCheckbox, setPhoneCheckbox] = useState(false);
  const [paramOutput, setParamOutput] = useState(null);

  // Return type states
  const [expectedReturn, setExpectedReturn] = useState('number'); // 'number', 'string'
  const [actualReturn, setActualReturn] = useState('sum'); // 'sum', 'hello'
  const [returnOutput, setReturnOutput] = useState(null);

  // Default states
  const [defaultParam, setDefaultParam] = useState('Guest'); // 'Guest', 'Satya'
  const [defaultOutput, setDefaultOutput] = useState(null);

  const [log, setLog] = useState('Choose a function configuration to test compilation checks.');

  const handleSubTabSelect = (tab) => {
    setActiveSubTab(tab);
    setParamOutput(null);
    setReturnOutput(null);
    setDefaultOutput(null);
    setLog(`Switched validation desk to: ${tab}`);
  };

  const runParamTest = () => {
    if (paramInput === '100') {
      setParamOutput({
        error: true,
        msg: "❌ Compile Error: Argument of type 'number' is not assignable to parameter of type 'string'."
      });
      setLog('❌ Parameter mismatch: TypeScript rejected number input for string parameter.');
    } else if (paramInput === 'missing') {
      setParamOutput({
        error: true,
        msg: "❌ Compile Error: Expected 1-2 arguments, but got 0."
      });
      setLog('❌ Missing parameter: Required name argument was not provided.');
    } else {
      setParamOutput({
        error: false,
        msg: `✓ Compiled successfully!\nResult: "Welcome Satya${phoneCheckbox ? ' (Phone: Registered)' : ''}"`
      });
      setLog('✅ Function call matches parameter contract.');
    }
  };

  const runReturnTest = () => {
    const isError = (expectedReturn === 'number' && actualReturn === 'hello') || 
                    (expectedReturn === 'string' && actualReturn === 'sum');

    if (isError) {
      const actualType = actualReturn === 'sum' ? 'number' : 'string';
      setReturnOutput({
        error: true,
        msg: `❌ Compile Error: Type '${actualType}' is not assignable to type '${expectedReturn}'.`
      });
      setLog(`❌ Return mismatch: Function declared to return ${expectedReturn} but returned ${actualType}.`);
    } else {
      const resultVal = actualReturn === 'sum' ? '30' : '"Hello"';
      setReturnOutput({
        error: false,
        msg: `✓ Compiled successfully!\nFunction safely returns value: ${resultVal}`
      });
      setLog('✅ Return statement matches declared function signature.');
    }
  };

  const runDefaultTest = () => {
    const result = defaultParam === 'Guest' ? 'Hello Guest' : 'Hello Satya';
    setDefaultOutput({
      error: false,
      msg: `✓ Success! output log:\n"${result}"`
    });
    setLog(`✅ Called greet() with ${defaultParam === 'Guest' ? 'no arguments' : '"Satya"'}.`);
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Control Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">☎️ Reception desk check</h4>

            {/* Sub-tab selection */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Function Topic</span>
              <div className="flex flex-col gap-1.5">
                {[
                  { key: 'parameters', label: '☎️ Parameter Checking' },
                  { key: 'return-types', label: '📦 Return Type Guards' },
                  { key: 'defaults', label: '🏨 Optionals & Defaults' }
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => handleSubTabSelect(tab.key)}
                    className={`py-2 px-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                      activeSubTab === tab.key
                        ? 'bg-slate-900 border-slate-700 text-white font-bold'
                        : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Topic Specific Controls */}
            {activeSubTab === 'parameters' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Pass Name Argument</span>
                <div className="flex flex-col gap-2">
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setParamInput('Satya'); setParamOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                        paramInput === 'Satya' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                      }`}
                    >
                      "Satya" (string)
                    </button>
                    <button
                      onClick={() => { setParamInput('100'); setParamOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                        paramInput === '100' ? 'bg-red-950/20 border-red-500/40 text-red-400' : 'border-slate-800 text-slate-400'
                      }`}
                    >
                      100 (number)
                    </button>
                  </div>
                  <button
                    onClick={() => { setParamInput('missing'); setParamOutput(null); }}
                    className={`w-full py-1 text-[9px] rounded border cursor-pointer ${
                      paramInput === 'missing' ? 'bg-red-950/20 border-red-500/40 text-red-400' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    (No argument)
                  </button>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="phoneCheck"
                    checked={phoneCheckbox}
                    onChange={e => { setPhoneCheckbox(e.target.checked); setParamOutput(null); }}
                    className="rounded bg-slate-950 border-slate-900"
                  />
                  <label htmlFor="phoneCheck" className="text-[10px] text-slate-450 cursor-pointer">
                    Pass optional phone number
                  </label>
                </div>

                <button onClick={runParamTest} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Run welcome()
                </button>
              </div>
            )}

            {activeSubTab === 'return-types' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <div className="space-y-2">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Expected Return Type</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setExpectedReturn('number'); setReturnOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                        expectedReturn === 'number' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                      }`}
                    >
                      : number
                    </button>
                    <button
                      onClick={() => { setExpectedReturn('string'); setReturnOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                        expectedReturn === 'string' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                      }`}
                    >
                      : string
                    </button>
                  </div>
                </div>

                <div className="space-y-2">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Actual Returned Value</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setActualReturn('sum'); setReturnOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                        actualReturn === 'sum' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                      }`}
                    >
                      return 10 + 20;
                    </button>
                    <button
                      onClick={() => { setActualReturn('hello'); setReturnOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                        actualReturn === 'hello' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                      }`}
                    >
                      return "Hello";
                    </button>
                  </div>
                </div>

                <button onClick={runReturnTest} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Test Return Type
                </button>
              </div>
            )}

            {activeSubTab === 'defaults' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Call with argument</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => { setDefaultParam('Guest'); setDefaultOutput(null); }}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                      defaultParam === 'Guest' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    No args (greet())
                  </button>
                  <button
                    onClick={() => { setDefaultParam('Satya'); setDefaultOutput(null); }}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                      defaultParam === 'Satya' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    "Satya" (greet("Satya"))
                  </button>
                </div>
                <button onClick={runDefaultTest} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Execute greet()
                </button>
              </div>
            )}
          </div>

          <div className="text-[9px] text-slate-500 italic mt-4 font-sans">
            Correct parameters in ➔ Correct return type out.
          </div>
        </div>

        {/* Right Output Column */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* mock terminal header */}
            <div className="flex border-b border-slate-900 justify-between items-center pb-2">
              <span className="text-xs font-bold text-slate-400 font-sans">
                📄 receptionist-functions.ts
              </span>
              <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 uppercase">
                {activeSubTab} validation
              </span>
            </div>

            {/* Console output display */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[260px] flex flex-col justify-between">
              <div className="space-y-3">
                {/* Code definition preview */}
                <div className="text-slate-400 bg-slate-900/30 p-3 rounded-lg border border-slate-900 leading-normal">
                  {activeSubTab === 'parameters' && (
                    <>
                      <span className="text-purple-400">function</span> welcome(name: <span className="text-sky-400">string</span>, phone?: <span className="text-sky-400">string</span>): <span className="text-sky-400">string</span> {'{'}
                      <div className="pl-4">return "Welcome " + name;</div>
                      {'}'}
                      <div className="text-slate-500 mt-2">// Calling:</div>
                      <div className="mt-1 font-bold">
                        {paramInput === 'missing' ? (
                          <span>welcome();</span>
                        ) : (
                          <span>welcome({paramInput === '100' ? '100' : '"Satya"'}{phoneCheckbox ? ', "9876543210"' : ''});</span>
                        )}
                      </div>
                    </>
                  )}

                  {activeSubTab === 'return-types' && (
                    <>
                      <span className="text-purple-400">function</span> calculateSum(a: <span className="text-sky-400">number</span>, b: <span className="text-sky-400">number</span>): <span className="text-sky-450 font-bold">{expectedReturn}</span> {'{'}
                      <div className="pl-4 text-emerald-450">
                        {actualReturn === 'sum' ? 'return a + b;' : 'return "Hello";'}
                      </div>
                      {'}'}
                    </>
                  )}

                  {activeSubTab === 'defaults' && (
                    <>
                      <span className="text-purple-400">function</span> greet(name = <span className="text-amber-400">"Guest"</span>): <span className="text-sky-450">void</span> {'{'}
                      <div className="pl-4">console.log("Hello " + name);</div>
                      {'}'}
                      <div className="text-slate-500 mt-2">// Calling:</div>
                      <div className="mt-1 font-bold">
                        {defaultParam === 'Guest' ? 'greet();' : 'greet("Satya");'}
                      </div>
                    </>
                  )}
                </div>

                {/* Compile Diagnostics Console outputs */}
                {activeSubTab === 'parameters' && paramOutput && (
                  <div className={`p-3 border rounded-lg ${
                    paramOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {paramOutput.msg}
                  </div>
                )}

                {activeSubTab === 'return-types' && returnOutput && (
                  <div className={`p-3 border rounded-lg ${
                    returnOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {returnOutput.msg}
                  </div>
                )}

                {activeSubTab === 'defaults' && defaultOutput && (
                  <div className={`p-3 border rounded-lg ${
                    defaultOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {defaultOutput.msg}
                  </div>
                )}
              </div>

              {/* Memory Check */}
              <div className="text-[8px] text-slate-500 font-sans border-t border-slate-900 pt-3 flex justify-between">
                <span>⚡ Void means returning nothing; Optionals use "?" suffix.</span>
                <span>tsc version 5.0+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 99. TypeScript Classes & Access Modifiers Demo (Episode 99)
function TsClassesModifiersDemo() {
  const [activeSubTab, setActiveSubTab] = useState('modifiers'); // 'modifiers', 'getters-setters', 'constructor-syntax'
  
  // Access modifier states
  const [selectedProp, setSelectedProp] = useState('name'); // 'name', 'salary', 'department'
  const [accessTarget, setAccessTarget] = useState('inside'); // 'inside', 'subclass', 'outside'
  const [accessOutput, setAccessOutput] = useState(null);

  // Getter/setter states
  const [salaryInput, setSalaryInput] = useState('98000');
  const [getterOutput, setGetterOutput] = useState(null);

  // Syntax states
  const [syntaxStyle, setSyntaxStyle] = useState('short'); // 'long', 'short'

  const [log, setLog] = useState('Test properties access rules and constructor syntax configurations.');

  const handleSubTabSelect = (tab) => {
    setActiveSubTab(tab);
    setAccessOutput(null);
    setGetterOutput(null);
    setLog(`Switched blueprint designer to: ${tab}`);
  };

  const handleRunAccessTest = () => {
    let isError = false;
    let errorMsg = '';

    if (selectedProp === 'salary') {
      // private
      if (accessTarget !== 'inside') {
        isError = true;
        errorMsg = "❌ Compile Error: Property 'salary' is private and only accessible within class 'Employee'.";
      } else {
        isError = false;
        msg: `✓ Access Granted!\nInside Class Employee: this.salary = 98000`
      }
    } else if (selectedProp === 'department') {
      // protected
      if (accessTarget === 'outside') {
        isError = true;
        errorMsg = "❌ Compile Error: Property 'department' is protected and only accessible within class 'Employee' and its subclasses.";
      } else {
        isError = false;
      }
    } else {
      // public
      isError = false;
    }

    if (isError) {
      setAccessOutput({
        error: true,
        msg: errorMsg
      });
      setLog(`❌ Compilation failed: Access violation on ${selectedProp}.`);
    } else {
      let details = '';
      if (accessTarget === 'inside') details = `this.${selectedProp}`;
      else if (accessTarget === 'subclass') details = `super.${selectedProp}`;
      else details = `employee.${selectedProp}`;

      setAccessOutput({
        error: false,
        msg: `✓ Compiled successfully!\nAccess allowed: ${details} returns valid employee data.`
      });
      setLog(`✅ Access verified: ${selectedProp} can be read from ${accessTarget}.`);
    }
  };

  const handleUpdateSalary = () => {
    const val = Number(salaryInput);
    if (isNaN(val) || val <= 0) {
      setGetterOutput({
        error: true,
        msg: '❌ Error: Salary must be a positive number. Update rejected.'
      });
      setLog('❌ Setter validation failed: negative or invalid salary.');
    } else {
      setGetterOutput({
        error: false,
        msg: `✓ Setter executed successfully!\ngetSalary() output: $${val.toLocaleString()}`
      });
      setLog(`✅ Salary updated to $${val.toLocaleString()} via controlled setter.`);
    }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Control Panel */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🏢 Blueprint Designer</h4>

            {/* Sub-tab list */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Class Feature</span>
              <div className="flex flex-col gap-1.5">
                {[
                  { key: 'modifiers', label: '🔐 Access Modifiers' },
                  { key: 'getters-setters', label: '📥 Getters & Setters' },
                  { key: 'constructor-syntax', label: '⚡ Parameter Properties' }
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => handleSubTabSelect(tab.key)}
                    className={`py-2 px-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                      activeSubTab === tab.key
                        ? 'bg-slate-900 border-slate-700 text-white font-bold'
                        : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Sub-tab Controls */}
            {activeSubTab === 'modifiers' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Target Property</span>
                  <div className="flex gap-1.5">
                    {['name', 'salary', 'department'].map(prop => (
                      <button
                        key={prop}
                        onClick={() => { setSelectedProp(prop); setAccessOutput(null); }}
                        className={`flex-1 py-1 text-[9px] font-mono rounded border cursor-pointer transition ${
                          selectedProp === prop ? 'bg-sky-955/20 border-primary text-primary font-bold' : 'border-slate-850 text-slate-450'
                        }`}
                      >
                        {prop === 'name' ? 'public' : prop === 'salary' ? 'private' : 'protected'}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Access From</span>
                  <select
                    value={accessTarget}
                    onChange={e => { setAccessTarget(e.target.value); setAccessOutput(null); }}
                    className="w-full bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1.5 text-[10px] text-white cursor-pointer"
                  >
                    <option value="inside">Inside Class Employee</option>
                    <option value="subclass">Subclass (Class Manager)</option>
                    <option value="outside">Outside (employeeInstance.prop)</option>
                  </select>
                </div>

                <button onClick={handleRunAccessTest} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Run Access Test
                </button>
              </div>
            )}

            {activeSubTab === 'getters-setters' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Input New Salary</span>
                <div className="flex gap-2">
                  <input
                    type="number"
                    value={salaryInput}
                    onChange={e => { setSalaryInput(e.target.value); setGetterOutput(null); }}
                    className="flex-1 bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1.5 text-[10px] text-white"
                    placeholder="Enter salary"
                  />
                  <button
                    onClick={handleUpdateSalary}
                    className="py-1.5 px-3 bg-primary text-slate-950 font-bold text-[10px] rounded-lg hover:bg-sky-400 cursor-pointer"
                  >
                    Set
                  </button>
                </div>
              </div>
            )}

            {activeSubTab === 'constructor-syntax' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Select Syntax Type</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setSyntaxStyle('long')}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                      syntaxStyle === 'long' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    Standard (Long)
                  </button>
                  <button
                    onClick={() => setSyntaxStyle('short')}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                      syntaxStyle === 'short' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                    }`}
                  >
                    Parameter Prop (Short)
                  </button>
                </div>
              </div>
            )}
          </div>

          <div className="text-[9px] text-slate-500 italic mt-4 font-sans">
            Public = Reception; Private = Locker; Protected = Manager Cabin.
          </div>
        </div>

        {/* Right Output Column */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* Header */}
            <div className="flex border-b border-slate-900 justify-between items-center pb-2">
              <span className="text-xs font-bold text-slate-400 font-sans">
                📄 employee-blueprint.ts
              </span>
              <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 uppercase">
                {activeSubTab} sandbox
              </span>
            </div>

            {/* Diagnostic Console Panel */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[260px] flex flex-col justify-between">
              <div className="space-y-3">
                {/* Code Preview */}
                <div className="text-slate-400 bg-slate-900/30 p-3 rounded-lg border border-slate-900 leading-normal">
                  {activeSubTab === 'modifiers' && (
                    <>
                      <span className="text-purple-400">class</span> Employee {'{'}
                      <div className="pl-4 text-emerald-450">public name: string;</div>
                      <div className="pl-4 text-red-400">private salary: number;</div>
                      <div className="pl-4 text-amber-400">protected department: string;</div>
                      {'}'}
                      <div className="text-slate-500 mt-2">// Simulation:</div>
                      <div>
                        {accessTarget === 'inside' && <span>// Inside class Employee: this.{selectedProp}</span>}
                        {accessTarget === 'subclass' && <span>// Inside subclass Manager: this.{selectedProp}</span>}
                        {accessTarget === 'outside' && <span>// Outside instance: employeeInstance.{selectedProp}</span>}
                      </div>
                    </>
                  )}

                  {activeSubTab === 'getters-setters' && (
                    <>
                      <span className="text-purple-400">class</span> Employee {'{'}
                      <div className="pl-4">private _salary: number = 98000;</div>
                      <div className="pl-4 mt-1">
                        <span className="text-purple-400">get</span> salary() {'{'} return this._salary; {'}'}
                      </div>
                      <div className="pl-4">
                        <span className="text-purple-400">set</span> salary(val: number) {'{'}
                        <div className="pl-4">if (val &gt; 0) this._salary = val;</div>
                        {'}'}
                      </div>
                      {'}'}
                    </>
                  )}

                  {activeSubTab === 'constructor-syntax' && (
                    <>
                      {syntaxStyle === 'long' ? (
                        <>
                          <span className="text-purple-400">class</span> Employee {'{'}
                          <div className="pl-4">public name: string;</div>
                          <div className="pl-4">constructor(name: string) {'{'}</div>
                          <div className="pl-8 text-sky-400">this.name = name; // Redundant</div>
                          <div className="pl-4">{'}'}</div>
                          {'}'}
                        </>
                      ) : (
                        <>
                          <span className="text-purple-400">class</span> Employee {'{'}
                          <div className="pl-4 text-sky-450">// TS Parameter Properties:</div>
                          <div className="pl-4">
                            constructor(<span className="text-purple-400">public</span> name: string) {'{}'}
                          </div>
                          {'}'}
                        </>
                      )}
                    </>
                  )}
                </div>

                {/* Compile Diagnostics Console outputs */}
                {activeSubTab === 'modifiers' && accessOutput && (
                  <div className={`p-3 border rounded-lg whitespace-pre-wrap ${
                    accessOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {accessOutput.msg}
                  </div>
                )}

                {activeSubTab === 'getters-setters' && getterOutput && (
                  <div className={`p-3 border rounded-lg ${
                    getterOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {getterOutput.msg}
                  </div>
                )}
              </div>

              {/* Memory Aid */}
              <div className="text-[8px] text-slate-500 font-sans border-t border-slate-900 pt-3 flex justify-between">
                <span>⚡ Private properties cannot be accessed outside the declaring class.</span>
                <span>tsc version 5.0+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 100. TypeScript Inheritance & Polymorphism Demo (Episode 100)
function TsInheritanceDemo() {
  const [activeTab, setActiveTab] = useState('super'); // 'super', 'polymorphism'
  const [selectedSubclass, setSelectedSubclass] = useState('Developer'); // 'Developer', 'Tester', 'Manager'
  const [empName, setEmpName] = useState('Satya');
  const [extraArg, setExtraArg] = useState('TypeScript'); // Language or teamSize
  const [superOutput, setSuperOutput] = useState(null);
  const [polyOutput, setPolyOutput] = useState([]);

  const [log, setLog] = useState('Instantiate inherits or trigger polymorphic loop calculations.');

  const handleTabToggle = (tab) => {
    setActiveTab(tab);
    setSuperOutput(null);
    setPolyOutput([]);
    setLog(`Switched validation desk to: ${tab}`);
  };

  const handleInstantiate = () => {
    if (!empName.trim()) {
      setSuperOutput({
        error: true,
        msg: "❌ Compile Error: Constructor argument 'name' cannot be empty."
      });
      setLog('❌ Validation failed: empty employee name.');
      return;
    }

    if (selectedSubclass === 'Developer') {
      setSuperOutput({
        error: false,
        msg: `✓ Constructor Success! Called super("${empName}")\nDeveloper instantiated:\n- Name: "${empName}" (inherited from Employee)\n- Language: "${extraArg}"`
      });
      setLog(`✅ Developer ${empName} instantiated successfully.`);
    } else if (selectedSubclass === 'Tester') {
      setSuperOutput({
        error: false,
        msg: `✓ Constructor Success! Called super("${empName}")\nTester instantiated:\n- Name: "${empName}" (inherited from Employee)`
      });
      setLog(`✅ Tester ${empName} instantiated successfully.`);
    } else {
      setSuperOutput({
        error: false,
        msg: `✓ Constructor Success! Called super("${empName}")\nManager instantiated:\n- Name: "${empName}" (inherited from Employee)\n- Team Size: ${extraArg} members`
      });
      setLog(`✅ Manager ${empName} instantiated successfully.`);
    }
  };

  const runPolymorphicLoop = () => {
    const list = [
      { role: 'Developer', name: 'Satya', action: 'Writing Code 💻' },
      { role: 'Tester', name: 'Rahul', action: 'Testing 🧪' },
      { role: 'Manager', name: 'Ravi', action: 'Managing Team 👨‍💼' }
    ];

    setPolyOutput(list);
    setLog('✅ Polymorphic loop complete. Each class executed its overridden work() method.');
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🧬 Hierarchy Terminal</h4>

            {/* Tab selection */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Simulator Mode</span>
              <div className="flex gap-2">
                <button
                  onClick={() => handleTabToggle('super')}
                  className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                    activeTab === 'super' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                  }`}
                >
                  🧬 super() & extends
                </button>
                <button
                  onClick={() => handleTabToggle('polymorphism')}
                  className={`flex-1 py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition ${
                    activeTab === 'polymorphism' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-800 text-slate-400'
                  }`}
                >
                  🎭 Polymorphism
                </button>
              </div>
            </div>

            {/* Context controls */}
            {activeTab === 'super' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Choose Subclass</span>
                  <div className="flex gap-1.5">
                    {['Developer', 'Tester', 'Manager'].map(role => (
                      <button
                        key={role}
                        onClick={() => {
                          setSelectedSubclass(role);
                          setSuperOutput(null);
                          if (role === 'Developer') setExtraArg('TypeScript');
                          else if (role === 'Manager') setExtraArg('8');
                        }}
                        className={`flex-1 py-1 text-[8px] font-bold rounded border cursor-pointer ${
                          selectedSubclass === role ? 'border-primary text-primary bg-sky-955/10' : 'border-slate-800 text-slate-550'
                        }`}
                      >
                        {role}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[8px] text-slate-450 block">Name Parameter</span>
                  <input
                    type="text"
                    value={empName}
                    onChange={e => { setEmpName(e.target.value); setSuperOutput(null); }}
                    className="w-full bg-slate-950 border border-slate-900 rounded px-2 py-1 text-[9px] text-white"
                  />
                </div>

                {selectedSubclass === 'Developer' && (
                  <div className="space-y-1">
                    <span className="text-[8px] text-slate-450 block">Programming Language</span>
                    <input
                      type="text"
                      value={extraArg}
                      onChange={e => { setExtraArg(e.target.value); setSuperOutput(null); }}
                      className="w-full bg-slate-950 border border-slate-900 rounded px-2 py-1 text-[9px] text-white"
                    />
                  </div>
                )}

                {selectedSubclass === 'Manager' && (
                  <div className="space-y-1">
                    <span className="text-[8px] text-slate-450 block">Team Size</span>
                    <input
                      type="number"
                      value={extraArg}
                      onChange={e => { setExtraArg(e.target.value); setSuperOutput(null); }}
                      className="w-full bg-slate-950 border border-slate-900 rounded px-2 py-1 text-[9px] text-white"
                    />
                  </div>
                )}

                <button onClick={handleInstantiate} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Instantiate Class
                </button>
              </div>
            )}

            {activeTab === 'polymorphism' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Polymorphic employees list</span>
                <div className="bg-slate-955/20 border border-slate-900 rounded-lg p-3 text-[9px] space-y-1 text-slate-400 font-mono">
                  <div>1. Developer ("Satya")</div>
                  <div>2. Tester ("Rahul")</div>
                  <div>3. Manager ("Ravi")</div>
                </div>
                <button onClick={runPolymorphicLoop} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Run work() loop
                </button>
              </div>
            )}
          </div>

          <div className="text-[9px] text-slate-555 italic mt-4 font-sans">
            extends: inheritance; super(): calls parent; override: unique logic.
          </div>
        </div>

        {/* Right Console Output */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* mock editor header */}
            <div className="flex border-b border-slate-900 justify-between items-center pb-2">
              <span className="text-xs font-bold text-slate-400 font-sans">
                📄 {activeTab === 'super' ? 'subclass-extends.ts' : 'polymorphism-run.ts'}
              </span>
              <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 uppercase">
                {activeTab} evaluation
              </span>
            </div>

            {/* Diagnostic Console Panel */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[260px] flex flex-col justify-between">
              <div className="space-y-3">
                {/* Code Preview */}
                <div className="text-slate-400 bg-slate-900/30 p-3 rounded-lg border border-slate-900 leading-normal">
                  {activeTab === 'super' && (
                    <>
                      <span className="text-purple-400">class</span> Employee {'{'}
                      <div className="pl-4">constructor(public name: string) {'{}'}</div>
                      {'}'}
                      <div className="mt-2"><span className="text-purple-400">class</span> {selectedSubclass} <span className="text-purple-400">extends</span> Employee {'{'}</div>
                      {selectedSubclass === 'Developer' && (
                        <div className="pl-4">
                          constructor(name: string, public language: string) {'{'}
                          <div className="pl-4 text-sky-450 font-bold">super(name); // Call Parent</div>
                          {'}'}
                        </div>
                      )}
                      {selectedSubclass === 'Tester' && (
                        <div className="pl-4">
                          // Tester automatically inherits parent constructor!
                        </div>
                      )}
                      {selectedSubclass === 'Manager' && (
                        <div className="pl-4">
                          constructor(name: string, public teamSize: number) {'{'}
                          <div className="pl-4 text-sky-450 font-bold">super(name); // Call Parent</div>
                          {'}'}
                        </div>
                      )}
                      <div>{'}'}</div>
                    </>
                  )}

                  {activeTab === 'polymorphism' && (
                    <>
                      <span className="text-purple-400">const</span> employees: Employee[] = [<br />
                      &nbsp;&nbsp;<span className="text-purple-450">new</span> Developer("Satya"),<br />
                      &nbsp;&nbsp;<span className="text-purple-450">new</span> Tester("Rahul"),<br />
                      &nbsp;&nbsp;<span className="text-purple-450">new</span> Manager("Ravi")<br />
                      ];
                      <div className="mt-2 text-purple-400">for (const emp of employees) {'{'}</div>
                      <div className="pl-4 text-sky-400 font-bold">emp.work(); // Polymorphic Call</div>
                      <div>{'}'}</div>
                    </>
                  )}
                </div>

                {/* Compile Diagnostics Console outputs */}
                {activeTab === 'super' && superOutput && (
                  <div className={`p-3 border rounded-lg whitespace-pre-wrap ${
                    superOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {superOutput.msg}
                  </div>
                )}

                {activeTab === 'polymorphism' && polyOutput.length > 0 && (
                  <div className="p-3 border border-emerald-500/20 bg-emerald-950/10 rounded-lg text-emerald-450 space-y-1">
                    <div className="text-[9px] text-slate-400 font-sans border-b border-emerald-500/20 pb-1 mb-1 font-bold">Terminal logs:</div>
                    {polyOutput.map((item, idx) => (
                      <div key={idx}>
                        [Employee {idx + 1}] {item.role} {item.name} says: <span className="font-bold">"{item.action}"</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Memory Aid */}
              <div className="text-[8px] text-slate-500 font-sans border-t border-slate-900 pt-3 flex justify-between">
                <span>⚡ Polymorphism runs subclass implementations using the parent reference.</span>
                <span>tsc version 5.0+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 101. TypeScript any vs unknown vs never Demo (Episode 101)
function TsAnyUnknownNeverDemo() {
  const [selectedType, setSelectedType] = useState('unknown'); // 'any', 'unknown', 'never'
  const [visitorPayload, setVisitorPayload] = useState('string'); // 'string', 'number'
  const [hasTypeGuard, setHasTypeGuard] = useState(false);
  const [compileOutput, setCompileOutput] = useState(null);

  // Crash simulator states
  const [crashLogs, setCrashLogs] = useState([]);
  const [log, setLog] = useState('Select a security gate type and execute compiler checks.');

  const handleTypeSelect = (type) => {
    setSelectedType(type);
    setCompileOutput(null);
    setLog(`Security guard mode set to: ${type}`);
  };

  const runCompileTest = () => {
    if (selectedType === 'any') {
      setCompileOutput({
        error: false,
        msg: `✓ Compiled Successfully! (Warning: Skipped type check)\nCalling: value.toUpperCase();\nRuntime value: "${visitorPayload === 'string' ? 'SATYA' : '💥 Crash: toUpperCase is not a function on Number!'}"`
      });
      setLog('⚠️ gate allows anything, but can crash at runtime.');
    } else if (selectedType === 'unknown') {
      if (hasTypeGuard) {
        if (visitorPayload === 'string') {
          setCompileOutput({
            error: false,
            msg: `✓ Compiled Successfully!\nInside guard (typeof value === "string"):\nvalue.toUpperCase() returns "SATYA"`
          });
          setLog('✅ Type Guard successfully verified string identity.');
        } else {
          setCompileOutput({
            error: false,
            msg: `✓ Compiled Successfully! (Skipped block)\nGuard failed because value is number. safely bypassed method call.`
          });
          setLog('✅ Type Guard successfully prevented calling string method on number.');
        }
      } else {
        setCompileOutput({
          error: true,
          msg: `❌ Compile Error: Object is of type 'unknown'.\n\nCannot invoke '.toUpperCase()' without verifying its type first.`
        });
        setLog('❌ unknown requires explicit type assertion or narrowing check.');
      }
    } else {
      // never
      setCompileOutput({
        error: true,
        msg: `❌ Compile Error: Type '${visitorPayload}' is not assignable to type 'never'.\n\nVariables of type 'never' can never hold values.`
      });
      setLog('❌ never cannot be assigned any value at all.');
    }
  };

  const simulateCrash = (funcType) => {
    const time = new Date().toLocaleTimeString();
    if (funcType === 'void') {
      setCrashLogs(prev => [
        ...prev,
        `[${time}] Calling logger(): void ➔ Prints to console ➔ Function successfully exited.`
      ]);
      setLog('✅ void function executed and returned control.');
    } else {
      setCrashLogs(prev => [
        ...prev,
        `[${time}] Calling throwError(): never ➔ 💥 Error Thrown! ➔ Control NEVER returns.`
      ]);
      setLog('💥 never function terminates execution path completely.');
    }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[440px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🎭 Security Gate Config</h4>

            {/* Type selector */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Security Guard</span>
              <div className="flex flex-col gap-1.5">
                {[
                  { key: 'any', label: '🚪 any (No Guard)' },
                  { key: 'unknown', label: '🪪 unknown (ID Check)' },
                  { key: 'never', label: '🚫 never (Exit Only)' }
                ].map(type => (
                  <button
                    key={type.key}
                    onClick={() => handleTypeSelect(type.key)}
                    className={`py-2 px-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                      selectedType === type.key
                        ? 'bg-slate-900 border-slate-700 text-white font-bold'
                        : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    {type.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Value payload selector */}
            <div className="space-y-3 pt-3 border-t border-slate-900">
              <div className="space-y-1">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Visitor Payload</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => { setVisitorPayload('string'); setCompileOutput(null); }}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded border cursor-pointer transition ${
                      visitorPayload === 'string' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-850 text-slate-400'
                    }`}
                  >
                    "Satya" (string)
                  </button>
                  <button
                    onClick={() => { setVisitorPayload('number'); setCompileOutput(null); }}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded border cursor-pointer transition ${
                      visitorPayload === 'number' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-850 text-slate-400'
                    }`}
                  >
                    100 (number)
                  </button>
                </div>
              </div>

              {selectedType === 'unknown' && (
                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="typeGuardCheck"
                    checked={hasTypeGuard}
                    onChange={e => { setHasTypeGuard(e.target.checked); setCompileOutput(null); }}
                    className="rounded bg-slate-950 border-slate-900"
                  />
                  <label htmlFor="typeGuardCheck" className="text-[10px] text-slate-450 cursor-pointer">
                    Verify ID (Type Guard)
                  </label>
                </div>
              )}

              <button onClick={runCompileTest} className="w-full py-2.5 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                Run Compiler Check
              </button>
            </div>
          </div>

          <div className="text-[9px] text-slate-500 italic mt-4 font-sans">
            any skips safety; unknown forces checking; never returns nothing.
          </div>
        </div>

        {/* Right Output Console Columns */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[440px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            <div className="flex border-b border-slate-900 justify-between items-center pb-2">
              <span className="text-xs font-bold text-slate-400 font-sans">
                📄 gate-guard.ts
              </span>
              <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 uppercase">
                {selectedType} Sandbox
              </span>
            </div>

            {/* Diagnostic Console Panel */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[280px] flex flex-col justify-between">
              <div className="space-y-3">
                {/* Code Preview */}
                <div className="text-slate-400 bg-slate-900/30 p-3 rounded-lg border border-slate-900 leading-normal">
                  <span className="text-purple-400">let</span> data: <span className="text-sky-450 font-bold">{selectedType}</span>;
                  <div>data = {visitorPayload === 'string' ? '"Satya"' : '100'};</div>
                  <div className="mt-2 text-slate-500">// Operation:</div>
                  {selectedType === 'unknown' && hasTypeGuard ? (
                    <>
                      <span className="text-purple-450">if</span> (<span className="text-purple-400">typeof</span> data === <span className="text-amber-400">"string"</span>) {'{'}
                      <div className="pl-4">data.toUpperCase(); <span className="text-slate-550">// Safe Narrowed</span></div>
                      {'}'}
                    </>
                  ) : (
                    <div>data.toUpperCase(); {selectedType === 'unknown' ? <span className="text-red-500">// 💥 ERROR</span> : ''}</div>
                  )}
                </div>

                {/* Compile Diagnostics Console outputs */}
                {compileOutput && (
                  <div className={`p-3 border rounded-lg whitespace-pre-wrap ${
                    compileOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {compileOutput.msg}
                  </div>
                )}
              </div>

              {/* Function crash triggers */}
              <div className="border-t border-slate-900 pt-3 space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-[9px] text-slate-500 font-sans">Compare Void vs Never execution paths:</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => simulateCrash('void')}
                      className="py-1 px-2.5 bg-slate-900 text-slate-300 rounded border border-slate-800 hover:border-slate-700 text-[9px] cursor-pointer"
                    >
                      Call void
                    </button>
                    <button
                      onClick={() => simulateCrash('never')}
                      className="py-1 px-2.5 bg-red-950/20 text-red-450 rounded border border-red-950 hover:border-red-900 text-[9px] cursor-pointer"
                    >
                      Call never
                    </button>
                  </div>
                </div>

                {crashLogs.length > 0 && (
                  <div className="bg-slate-900/30 border border-slate-900 rounded p-2 text-[9px] text-slate-400 space-y-1">
                    {crashLogs.slice(-2).map((lg, i) => (
                      <div key={i}>{lg}</div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 102. TypeScript Generics Demo (Episode 102)
function TsGenericsDemo() {
  const [activeSubTab, setActiveSubTab] = useState('functions'); // 'functions', 'api-response'
  const [machineMode, setMachineMode] = useState('generic'); // 'string-only', 'generic'
  const [productPayload, setProductPayload] = useState('laptop'); // 'laptop', 'id', 'object'
  
  // API response state
  const [dataType, setDataType] = useState('User'); // 'User', 'Product'

  const [machineOutput, setMachineOutput] = useState(null);
  const [apiOutput, setApiOutput] = useState(null);
  const [log, setLog] = useState('Choose a machine type and click feed to run generics validation.');

  const handleSubTabSelect = (tab) => {
    setActiveSubTab(tab);
    setMachineOutput(null);
    setApiOutput(null);
    setLog(`Switched validation desk to: ${tab}`);
  };

  const handleFeedMachine = () => {
    if (machineMode === 'string-only') {
      if (productPayload !== 'laptop') {
        const typeStr = productPayload === 'id' ? 'number' : 'object';
        setMachineOutput({
          error: true,
          msg: `❌ Compile Error: Argument of type '${typeStr}' is not assignable to parameter of type 'string'.`
        });
        setLog(`❌ Type mismatch: Non-generic machine rejected ${typeStr} product.`);
      } else {
        setMachineOutput({
          error: false,
          msg: `✓ Success! Product: "Laptop"\nType: string\n(Non-generic string machine works)`
        });
        setLog('✅ String product successfully processed by String machine.');
      }
    } else {
      // generic
      let typeLabel = '';
      let returnVal = '';
      if (productPayload === 'laptop') {
        typeLabel = 'string';
        returnVal = '"Laptop"';
      } else if (productPayload === 'id') {
        typeLabel = 'number';
        returnVal = '1001';
      } else {
        typeLabel = '{ name: string; version: number }';
        returnVal = 'Object { name: "Next.js Box", version: 14 }';
      }

      setMachineOutput({
        error: false,
        msg: `✓ Success! Universal Machine <T> inferred type:\nT = ${typeLabel}\n\nReturned value: ${returnVal}`
      });
      setLog(`✅ Generic machine dynamically mapped <T> to ${typeLabel}.`);
    }
  };

  const runApiTest = () => {
    let mockResponse = '';
    if (dataType === 'User') {
      mockResponse = '{\n  data: { name: "Satya", role: "Developer" },\n  success: true\n}';
    } else {
      mockResponse = '{\n  data: { productId: 4004, name: "Vite Router" },\n  success: true\n}';
    }

    setApiOutput({
      error: false,
      msg: `✓ Success! Type check verified API structure:\nApiResponse<${dataType}>\n\nResponse details:\n${mockResponse}`
    });
    setLog(`✅ API Response validated under type ApiResponse<${dataType}>.`);
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🏭 Reusable Machine</h4>

            {/* Sub tab */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Mode</span>
              <div className="flex flex-col gap-1.5">
                {[
                  { key: 'functions', label: '📦 Universal pack<T>()' },
                  { key: 'api-response', label: '🌐 ApiResponse<T>' }
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => handleSubTabSelect(tab.key)}
                    className={`py-2 px-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                      activeSubTab === tab.key
                        ? 'bg-slate-900 border-slate-700 text-white font-bold'
                        : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Config options */}
            {activeSubTab === 'functions' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Machine Type</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setMachineMode('string-only'); setMachineOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded border cursor-pointer transition ${
                        machineMode === 'string-only' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-850 text-slate-455'
                      }`}
                    >
                      String-Only
                    </button>
                    <button
                      onClick={() => { setMachineMode('generic'); setMachineOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded border cursor-pointer transition ${
                        machineMode === 'generic' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-855 text-slate-455'
                      }`}
                    >
                      Generic &lt;T&gt;
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Product Payload</span>
                  <select
                    value={productPayload}
                    onChange={e => { setProductPayload(e.target.value); setMachineOutput(null); }}
                    className="w-full bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1.5 text-[10px] text-white cursor-pointer"
                  >
                    <option value="laptop">"Laptop" (string)</option>
                    <option value="id">1001 (number)</option>
                    <option value="object">{"{ name: 'Next.js Box', version: 14 }"} (object)</option>
                  </select>
                </div>

                <button onClick={handleFeedMachine} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Feed Machine
                </button>
              </div>
            )}

            {activeSubTab === 'api-response' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Generic Data Type</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setDataType('User'); setApiOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded border cursor-pointer transition ${
                        dataType === 'User' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-850 text-slate-450'
                      }`}
                    >
                      &lt;User&gt;
                    </button>
                    <button
                      onClick={() => { setDataType('Product'); setApiOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded border cursor-pointer transition ${
                        dataType === 'Product' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-855 text-slate-450'
                      }`}
                    >
                      &lt;Product&gt;
                    </button>
                  </div>
                </div>

                <button onClick={runApiTest} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Validate API Response
                </button>
              </div>
            )}
          </div>

          <div className="text-[9px] text-slate-500 italic mt-4 font-sans">
            Generic machine allows one code template for any variable type.
          </div>
        </div>

        {/* Right Output Console Columns */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* Header */}
            <div className="flex border-b border-slate-900 justify-between items-center pb-2">
              <span className="text-xs font-bold text-slate-400 font-sans">
                📄 {activeSubTab === 'functions' ? 'universal-packing.ts' : 'api-client.ts'}
              </span>
              <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 uppercase">
                {activeSubTab} sandbox
              </span>
            </div>

            {/* Diagnostic Console Panel */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[260px] flex flex-col justify-between">
              <div className="space-y-3">
                {/* Code Preview */}
                <div className="text-slate-400 bg-slate-900/30 p-3 rounded-lg border border-slate-900 leading-normal">
                  {activeSubTab === 'functions' ? (
                    <>
                      {machineMode === 'string-only' ? (
                        <>
                          <span className="text-purple-400">function</span> pack(item: <span className="text-sky-455 font-bold">string</span>) {'{'}
                          <div className="pl-4">return item;</div>
                          {'}'}
                        </>
                      ) : (
                        <>
                          <span className="text-purple-400">function</span> pack&lt;<span className="text-amber-450 font-bold">T</span>&gt;(item: <span className="text-amber-455 font-bold">T</span>): <span className="text-amber-455 font-bold">T</span> {'{'}
                          <div className="pl-4">return item;</div>
                          {'}'}
                        </>
                      )}
                      <div className="text-slate-555 mt-2">// Invoking:</div>
                      <div>
                        {productPayload === 'laptop' && <span>pack("Laptop");</span>}
                        {productPayload === 'id' && <span>pack(1001);</span>}
                        {productPayload === 'object' && <span>pack({'{ name: "Next.js Box", version: 14 }'});</span>}
                      </div>
                    </>
                  ) : (
                    <>
                      <span className="text-purple-400">interface</span> ApiResponse&lt;<span className="text-amber-450 font-bold">T</span>&gt; {'{'}
                      <div className="pl-4">data: <span className="text-amber-455 font-bold">T</span>;</div>
                      <div className="pl-4">success: boolean;</div>
                      {'}'}
                      <div className="text-slate-555 mt-2">// Requesting Response:</div>
                      <div>
                        <span className="text-purple-400">const</span> res: ApiResponse&lt;<span className="text-sky-450 font-bold">{dataType}</span>&gt;;
                      </div>
                    </>
                  )}
                </div>

                {/* Outputs */}
                {activeSubTab === 'functions' && machineOutput && (
                  <div className={`p-3 border rounded-lg whitespace-pre-wrap ${
                    machineOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {machineOutput.msg}
                  </div>
                )}

                {activeSubTab === 'api-response' && apiOutput && (
                  <div className="p-3 border border-emerald-500/20 bg-emerald-950/10 rounded-lg text-emerald-455 whitespace-pre-wrap">
                    {apiOutput.msg}
                  </div>
                )}
              </div>

              {/* Memory Aid */}
              <div className="text-[8px] text-slate-500 font-sans border-t border-slate-900 pt-3 flex justify-between">
                <span>⚡ T is a placeholder type label that resolves upon invocation.</span>
                <span>tsc version 5.0+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 103. TypeScript Utility Types Demo (Episode 103)
function TsUtilityTypesDemo() {
  const [selectedUtility, setSelectedUtility] = useState('Partial'); // 'Partial', 'Readonly', 'Pick', 'Omit', 'Record'
  const [mutateField, setMutateField] = useState('name'); // 'name', 'password'
  const [payloadKeys, setPayloadKeys] = useState({ id: true, name: true, email: true, password: true });
  
  // Record states
  const [selectedLang, setSelectedLang] = useState('te');
  
  const [compileOutput, setCompileOutput] = useState(null);
  const [log, setLog] = useState('Select a utility tool and trigger compilations.');

  const handleUtilitySelect = (utility) => {
    setSelectedUtility(utility);
    setCompileOutput(null);
    setLog(`Switched utility compiler to: ${utility}`);
  };

  const handleToggleKey = (key) => {
    setPayloadKeys(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
    setCompileOutput(null);
  };

  const runCompileTest = () => {
    if (selectedUtility === 'Partial') {
      setCompileOutput({
        error: false,
        msg: `✓ Compiled successfully!\nPartial<User> allows partial updates.\nPayload sent: { ${Object.keys(payloadKeys).filter(k => payloadKeys[k]).map(k => `${k}: ...`).join(', ')} }`
      });
      setLog('✅ Partial makes all properties optional.');
    } else if (selectedUtility === 'Readonly') {
      setCompileOutput({
        error: true,
        msg: `❌ Compile Error: Cannot assign to '${mutateField}' because it is a read-only property.\n\nReadonly<User> prevents all mutations after instantiation.`
      });
      setLog('❌ Readonly properties cannot be written to.');
    } else if (selectedUtility === 'Pick') {
      const hasInvalidKey = payloadKeys.password || payloadKeys.id;
      if (hasInvalidKey) {
        setCompileOutput({
          error: true,
          msg: `❌ Compile Error: Object literal may only specify known properties.\n\nType Pick<User, "name" | "email"> does not contain 'id' or 'password'.`
        });
        setLog('❌ Pick allows ONLY the selected subset of properties.');
      } else {
        setCompileOutput({
          error: false,
          msg: `✓ Compiled successfully!\nPick<User, "name" | "email"> allows: name, email.\nPayload verified.`
        });
        setLog('✅ Pick filtered out unselected properties safely.');
      }
    } else if (selectedUtility === 'Omit') {
      const hasPassword = payloadKeys.password;
      if (hasPassword) {
        setCompileOutput({
          error: true,
          msg: `❌ Compile Error: Property 'password' does not exist on type 'Omit<User, "password">'.`
        });
        setLog('❌ Omit strictly removed password from the type.');
      } else {
        setCompileOutput({
          error: false,
          msg: `✓ Compiled successfully!\nOmit<User, "password"> allows id, name, email.\nPayload sent safely without confidential password.`
        });
        setLog('✅ Omit successfully filtered password from the model.');
      }
    } else {
      // Record
      const langNames = { en: 'Hello', te: 'Namaskaram', hi: 'Namaste' };
      setCompileOutput({
        error: false,
        msg: `✓ Compiled successfully!\nRecord<"en" | "te" | "hi", string> verified:\n\nDictionary value for "${selectedLang}": "${langNames[selectedLang]}"`
      });
      setLog('✅ Record enforces strict key-value pairs mapping.');
    }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[440px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🧰 Developer Toolbox</h4>

            {/* Utility buttons */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Transform Tool</span>
              <div className="grid grid-cols-2 gap-1.5">
                {['Partial', 'Readonly', 'Pick', 'Omit', 'Record'].map(util => (
                  <button
                    key={util}
                    onClick={() => handleUtilitySelect(util)}
                    className={`py-1.5 text-[9px] font-bold rounded-lg border cursor-pointer transition text-center ${
                      selectedUtility === util ? 'bg-slate-900 border-slate-700 text-white font-bold' : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    {util === 'Record' ? '🗂️ Record' : util === 'Readonly' ? '🔒 Readonly' : util === 'Pick' ? '✂️ Pick' : util === 'Omit' ? '🗑️ Omit' : '📝 Partial'}
                  </button>
                ))}
              </div>
            </div>

            {/* Sub-controls */}
            {selectedUtility === 'Partial' && (
              <div className="space-y-2 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Toggle payload fields</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {['id', 'name', 'email', 'password'].map(k => (
                    <button
                      key={k}
                      onClick={() => handleToggleKey(k)}
                      className={`py-1 text-[8px] font-mono rounded border cursor-pointer ${
                        payloadKeys[k] ? 'bg-emerald-950/20 border-emerald-500 text-emerald-450' : 'border-slate-850 text-slate-550'
                      }`}
                    >
                      {k}: {payloadKeys[k] ? 'included' : 'omitted'}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedUtility === 'Readonly' && (
              <div className="space-y-2 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Mutate Field</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => setMutateField('name')}
                    className={`flex-1 py-1 text-[9px] font-mono rounded border cursor-pointer ${
                      mutateField === 'name' ? 'bg-red-955/10 border-red-500 text-red-400' : 'border-slate-850 text-slate-450'
                    }`}
                  >
                    user.name = "Rahul"
                  </button>
                  <button
                    onClick={() => setMutateField('password')}
                    className={`flex-1 py-1 text-[9px] font-mono rounded border cursor-pointer ${
                      mutateField === 'password' ? 'bg-red-955/10 border-red-500 text-red-400' : 'border-slate-850 text-slate-450'
                    }`}
                  >
                    user.password = "***"
                  </button>
                </div>
              </div>
            )}

            {selectedUtility === 'Pick' && (
              <div className="space-y-2 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Send Payload Keys</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {['id', 'name', 'email', 'password'].map(k => (
                    <button
                      key={k}
                      onClick={() => handleToggleKey(k)}
                      className={`py-1 text-[8px] font-mono rounded border cursor-pointer ${
                        payloadKeys[k] ? 'bg-sky-955/10 border-primary text-primary' : 'border-slate-850 text-slate-550'
                      }`}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedUtility === 'Omit' && (
              <div className="space-y-2 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Send Payload Keys</span>
                <div className="grid grid-cols-2 gap-1.5">
                  {['id', 'name', 'email', 'password'].map(k => (
                    <button
                      key={k}
                      onClick={() => handleToggleKey(k)}
                      className={`py-1 text-[8px] font-mono rounded border cursor-pointer ${
                        payloadKeys[k] ? 'bg-sky-955/10 border-primary text-primary' : 'border-slate-850 text-slate-555'
                      }`}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedUtility === 'Record' && (
              <div className="space-y-2 pt-3 border-t border-slate-900">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Read dictionary translation</span>
                <div className="flex gap-1.5">
                  {['en', 'te', 'hi'].map(lang => (
                    <button
                      key={lang}
                      onClick={() => setSelectedLang(lang)}
                      className={`flex-1 py-1 text-[9px] font-bold rounded border cursor-pointer ${
                        selectedLang === lang ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-850 text-slate-500'
                      }`}
                    >
                      {lang === 'en' ? 'English' : lang === 'te' ? 'Telugu' : 'Hindi'}
                    </button>
                  ))}
                </div>
              </div>
            )}

            <button onClick={runCompileTest} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
              Compile Transformed Type
            </button>
          </div>

          <div className="text-[9px] text-slate-555 italic mt-4 font-sans">
            Transform existing interfaces; don't recreate them.
          </div>
        </div>

        {/* Right Output Console Column */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[440px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* Header */}
            <div className="flex border-b border-slate-900 justify-between items-center pb-2">
              <span className="text-xs font-bold text-slate-400 font-sans">
                📄 user-transform.ts
              </span>
              <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 uppercase">
                {selectedUtility} sandbox
              </span>
            </div>

            {/* Diagnostic Console Panel */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[280px] flex flex-col justify-between">
              <div className="space-y-3">
                {/* Code Preview */}
                <div className="text-slate-400 bg-slate-900/30 p-3 rounded-lg border border-slate-900 leading-normal">
                  <span className="text-purple-400">interface</span> User {'{'}
                  <div className="pl-4">id: number;</div>
                  <div className="pl-4">name: string;</div>
                  <div className="pl-4">email: string;</div>
                  <div className="pl-4">password: string;</div>
                  {'}'}
                  <div className="mt-2 text-slate-500">// Transformation:</div>
                  <div className="text-sky-400">
                    {selectedUtility === 'Partial' && <span>type UpdateUser = Partial&lt;User&gt;;</span>}
                    {selectedUtility === 'Readonly' && <span>type SecureUser = Readonly&lt;User&gt;;</span>}
                    {selectedUtility === 'Pick' && <span>type Profile = Pick&lt;User, "name" | "email"&gt;;</span>}
                    {selectedUtility === 'Omit' && <span>type PublicUser = Omit&lt;User, "password"&gt;;</span>}
                    {selectedUtility === 'Record' && <span>type Labels = Record&lt;"en" | "te" | "hi", string&gt;;</span>}
                  </div>
                </div>

                {/* Compile Diagnostics Console outputs */}
                {compileOutput && (
                  <div className={`p-3 border rounded-lg whitespace-pre-wrap ${
                    compileOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {compileOutput.msg}
                  </div>
                )}
              </div>

              {/* Memory Aid */}
              <div className="text-[8px] text-slate-500 font-sans border-t border-slate-900 pt-3 flex justify-between">
                <span>⚡ Utility types transform compiler shapes without affecting JS runtime.</span>
                <span>tsc version 5.0+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 104. TypeScript keyof & typeof & Indexed Access Demo (Episode 104)
function TsKeyofTypeofDemo() {
  const [activeSubTab, setActiveSubTab] = useState('keyof-typeof'); // 'keyof-typeof', 'indexed-access'
  const [selectedKey, setSelectedKey] = useState('name'); // 'id', 'name', 'salary', 'phone'
  const [useKeyof, setUseKeyof] = useState(true);
  
  // Indexed Access states
  const [indexedProperty, setIndexedProperty] = useState('name'); // 'id', 'name', 'salary'

  const [compileOutput, setCompileOutput] = useState(null);
  const [log, setLog] = useState('Select an operation parameter and compile.');

  const handleSubTabSelect = (tab) => {
    setActiveSubTab(tab);
    setCompileOutput(null);
    setLog(`Switched validation desk to: ${tab}`);
  };

  const handleCompile = () => {
    if (activeSubTab === 'keyof-typeof') {
      if (useKeyof) {
        if (selectedKey === 'phone') {
          setCompileOutput({
            error: true,
            msg: `❌ Compile Error: Argument of type '"phone"' is not assignable to parameter of type '"id" | "name" | "email" | "salary"'.`
          });
          setLog('❌ keyof constraint blocked passing invalid property key "phone".');
        } else {
          const values = { id: 1, name: '"Satya"', salary: '98000' };
          setCompileOutput({
            error: false,
            msg: `✓ Compiled successfully!\nFunction: getValue(user, "${selectedKey}");\nReturns runtime value: ${values[selectedKey]}`
          });
          setLog(`✅ getValue successfully verified key "${selectedKey}" against User schema.`);
        }
      } else {
        // any key allowed (like JS)
        const values = { id: 1, name: '"Satya"', salary: '98000', phone: 'undefined' };
        setCompileOutput({
          error: false,
          msg: `✓ Compiled (Warning: bypassed key check!)\nFunction: getValue(user, "${selectedKey}");\nReturns runtime value: ${values[selectedKey]}`
        });
        setLog('⚠️ Bypassed compile check. Can return undefined at runtime.');
      }
    } else {
      // Indexed Access
      const typeMapping = { id: 'number', name: 'string', salary: 'number' };
      setCompileOutput({
        error: false,
        msg: `✓ Inferred Type: User["${indexedProperty}"] ➔ ${typeMapping[indexedProperty]}`
      });
      setLog(`✅ Indexed access lookup completed for "${indexedProperty}".`);
    }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🔑 Master Key Panel</h4>

            {/* Sub Tabs */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Introspection Mode</span>
              <div className="flex flex-col gap-1.5">
                {[
                  { key: 'keyof-typeof', label: '🔑 keyof / typeof' },
                  { key: 'indexed-access', label: '🎯 Indexed Access Types' }
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => handleSubTabSelect(tab.key)}
                    className={`py-2 px-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                      activeSubTab === tab.key
                        ? 'bg-slate-900 border-slate-700 text-white font-bold'
                        : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Configs */}
            {activeSubTab === 'keyof-typeof' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Property Key</span>
                  <select
                    value={selectedKey}
                    onChange={e => { setSelectedKey(e.target.value); setCompileOutput(null); }}
                    className="w-full bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1.5 text-[10px] text-white cursor-pointer"
                  >
                    <option value="id">"id" (valid)</option>
                    <option value="name">"name" (valid)</option>
                    <option value="salary">"salary" (valid)</option>
                    <option value="phone">"phone" (invalid!)</option>
                  </select>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <input
                    type="checkbox"
                    id="useKeyofCheck"
                    checked={useKeyof}
                    onChange={e => { setUseKeyof(e.target.checked); setCompileOutput(null); }}
                    className="rounded bg-slate-950 border-slate-900"
                  />
                  <label htmlFor="useKeyofCheck" className="text-[10px] text-slate-450 cursor-pointer">
                    Enforce keyof constraint
                  </label>
                </div>

                <button onClick={handleCompile} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Compile getValue()
                </button>
              </div>
            )}

            {activeSubTab === 'indexed-access' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Access Property</span>
                  <div className="flex flex-col gap-1.5">
                    {['id', 'name', 'salary'].map(prop => (
                      <button
                        key={prop}
                        onClick={() => { setIndexedProperty(prop); setCompileOutput(null); }}
                        className={`py-1.5 px-3 text-left font-mono text-[10px] rounded border cursor-pointer transition ${
                          indexedProperty === prop ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-850 text-slate-450'
                        }`}
                      >
                        User["{prop}"]
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={handleCompile} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Query Property Type
                </button>
              </div>
            )}
          </div>

          <div className="text-[9px] text-slate-500 italic mt-4 font-sans">
            keyof generates a union of object keys. typeof extracts models.
          </div>
        </div>

        {/* Right Output Console Columns */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* Header */}
            <div className="flex border-b border-slate-900 justify-between items-center pb-2">
              <span className="text-xs font-bold text-slate-400 font-sans">
                📄 introspection.ts
              </span>
              <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 uppercase">
                {activeSubTab} sandbox
              </span>
            </div>

            {/* Diagnostic Console Panel */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[260px] flex flex-col justify-between">
              <div className="space-y-3">
                {/* Code Preview */}
                <div className="text-slate-400 bg-slate-900/30 p-3 rounded-lg border border-slate-900 leading-normal">
                  {activeSubTab === 'keyof-typeof' ? (
                    <>
                      <span className="text-purple-400 font-bold">const</span> user = {'{'} id: 1, name: "Satya", salary: 98000 {'}'};
                      <div className="mt-1"><span className="text-purple-400 font-bold">type</span> User = <span className="text-purple-450">typeof</span> user;</div>
                      <div className="mt-2 text-slate-555">// getValue definition:</div>
                      {useKeyof ? (
                        <>
                          <span className="text-purple-400">function</span> getValue&lt;<span className="text-amber-450">T</span>, <span className="text-amber-450">K</span> <span className="text-purple-400">extends</span> <span className="text-purple-400">keyof</span> <span className="text-amber-450">T</span>&gt;(obj: T, key: K) {'{'}
                          <div className="pl-4">return obj[key];</div>
                          {'}'}
                        </>
                      ) : (
                        <>
                          <span className="text-purple-400">function</span> getValue(obj: any, key: <span className="text-sky-450 font-bold">string</span>) {'{'}
                          <div className="pl-4">return obj[key];</div>
                          {'}'}
                        </>
                      )}
                      <div className="text-slate-555 mt-2">// Invoking:</div>
                      <div>getValue(user, <span className="text-amber-400">"{selectedKey}"</span>);</div>
                    </>
                  ) : (
                    <>
                      <span className="text-purple-400 font-bold">interface</span> User {'{'}
                      <div className="pl-4">id: number;</div>
                      <div className="pl-4">name: string;</div>
                      <div className="pl-4">salary: number;</div>
                      {'}'}
                      <div className="text-slate-555 mt-2">// Indexed Lookup:</div>
                      <div>
                        <span className="text-purple-400">type</span> TargetType = User[<span className="text-amber-400">"{indexedProperty}"</span>];
                      </div>
                    </>
                  )}
                </div>

                {/* Outputs */}
                {compileOutput && (
                  <div className={`p-3 border rounded-lg whitespace-pre-wrap ${
                    compileOutput.error
                      ? 'border-red-500/20 bg-red-950/10 text-red-400'
                      : 'border-emerald-500/20 bg-emerald-950/10 text-emerald-450'
                  }`}>
                    {compileOutput.msg}
                  </div>
                )}
              </div>

              {/* Memory Aid */}
              <div className="text-[8px] text-slate-500 font-sans border-t border-slate-900 pt-3 flex justify-between">
                <span>🔑 keyof gets union of keys; typeof takes a photo of type shape.</span>
                <span>tsc version 5.0+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 105. TypeScript Conditional & Mapped Types Demo (Episode 105)
function TsConditionalMappedDemo() {
  const [activeSubTab, setActiveSubTab] = useState('mapped'); // 'mapped', 'conditional'
  const [selectedTransform, setSelectedTransform] = useState('Nullable'); // 'Nullable', 'Optional', 'Locked'
  
  // Conditional states
  const [roleInput, setRoleInput] = useState('Developer'); // 'Developer', 'Tester'
  const [cleanTypeVal, setCleanTypeVal] = useState('string'); // 'string', 'null', 'undefined'

  const [compileOutput, setCompileOutput] = useState(null);
  const [log, setLog] = useState('Choose a shifter transform and run compilation checks.');

  const handleSubTabSelect = (tab) => {
    setActiveSubTab(tab);
    setCompileOutput(null);
    setLog(`Switched shifter desk to: ${tab}`);
  };

  const runShifterTest = () => {
    if (activeSubTab === 'mapped') {
      let outputStr = '';
      if (selectedTransform === 'Nullable') {
        outputStr = 'type Nullable<User> = {\n  id: number | null;\n  name: string | null;\n  email: string | null;\n};';
      } else if (selectedTransform === 'Optional') {
        outputStr = 'type Optional<User> = {\n  id?: number;\n  name?: string;\n  email?: string;\n};';
      } else {
        outputStr = 'type Locked<User> = {\n  readonly id: number;\n  readonly name: string;\n  readonly email: string;\n};';
      }

      setCompileOutput({
        error: false,
        msg: `✓ Shifted Type output:\n${outputStr}`
      });
      setLog(`✅ Mapped Type loop generated ${selectedTransform} schema successfully.`);
    } else {
      // conditional
      const deviceStr = roleInput === 'Developer' ? '"Laptop"' : '"Desktop"';
      const cleanTypeStr = cleanTypeVal === 'string' ? 'string' : 'never';
      setCompileOutput({
        error: false,
        msg: `✓ Evaluated Conditional Types:\n\n1. Device<"${roleInput}"> ➔ ${deviceStr}\n2. Clean<${cleanTypeVal}> ➔ ${cleanTypeStr}`
      });
      setLog(`✅ Conditional type evaluated rule check: T extends ... ? X : Y.`);
    }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Left Column Controls */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 min-h-[420px] md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🎭 Shape Shifter</h4>

            {/* Sub Tabs */}
            <div className="space-y-1">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Shifter Mode</span>
              <div className="flex flex-col gap-1.5">
                {[
                  { key: 'mapped', label: '🪄 Mapped Types' },
                  { key: 'conditional', label: '🎭 Conditional Types' }
                ].map(tab => (
                  <button
                    key={tab.key}
                    onClick={() => handleSubTabSelect(tab.key)}
                    className={`py-2 px-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                      activeSubTab === tab.key
                        ? 'bg-slate-900 border-slate-700 text-white font-bold'
                        : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Config options */}
            {activeSubTab === 'mapped' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Transform Target</span>
                  <div className="flex flex-col gap-1.5">
                    {['Nullable', 'Optional', 'Locked'].map(mode => (
                      <button
                        key={mode}
                        onClick={() => { setSelectedTransform(mode); setCompileOutput(null); }}
                        className={`py-1.5 px-3 text-left text-xs rounded border cursor-pointer transition ${
                          selectedTransform === mode ? 'bg-sky-955/20 border-primary text-primary font-bold' : 'border-slate-850 text-slate-450'
                        }`}
                      >
                        {mode === 'Nullable' ? 'Nullable<User>' : mode === 'Optional' ? 'Optional<User>' : 'Locked (Readonly)'}
                      </button>
                    ))}
                  </div>
                </div>

                <button onClick={runShifterTest} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Shift Shape
                </button>
              </div>
            )}

            {activeSubTab === 'conditional' && (
              <div className="space-y-3 pt-3 border-t border-slate-900">
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Evaluate Device Assignment</span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => { setRoleInput('Developer'); setCompileOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded border cursor-pointer transition ${
                        roleInput === 'Developer' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-850 text-slate-450'
                      }`}
                    >
                      "Developer"
                    </button>
                    <button
                      onClick={() => { setRoleInput('Tester'); setCompileOutput(null); }}
                      className={`flex-1 py-1.5 text-[9px] font-bold rounded border cursor-pointer transition ${
                        roleInput === 'Tester' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-855 text-slate-450'
                      }`}
                    >
                      "Tester"
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Clean nullable type</span>
                  <select
                    value={cleanTypeVal}
                    onChange={e => { setCleanTypeVal(e.target.value); setCompileOutput(null); }}
                    className="w-full bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1.5 text-[10px] text-white cursor-pointer"
                  >
                    <option value="string">string (valid)</option>
                    <option value="null">null (cleared to never)</option>
                    <option value="undefined">undefined (cleared to never)</option>
                  </select>
                </div>

                <button onClick={runShifterTest} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                  Evaluate Conditional
                </button>
              </div>
            )}
          </div>

          <div className="text-[9px] text-slate-500 italic mt-4 font-sans">
            Mapped types iterate fields. Conditional types create branches.
          </div>
        </div>

        {/* Right Output Console Columns */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 min-h-[420px] flex flex-col justify-between">
          <div className="space-y-4 flex-1 flex flex-col">
            {/* Header */}
            <div className="flex border-b border-slate-900 justify-between items-center pb-2">
              <span className="text-xs font-bold text-slate-400 font-sans">
                📄 shifter.ts
              </span>
              <span className="text-[8px] font-bold px-2 py-0.5 rounded bg-sky-500/20 text-sky-400 uppercase">
                {activeSubTab} sandbox
              </span>
            </div>

            {/* Diagnostic Console Panel */}
            <div className="flex-1 bg-slate-950 border border-slate-900 rounded-xl p-4 font-mono text-[10px] min-h-[260px] flex flex-col justify-between">
              <div className="space-y-3">
                {/* Code Preview */}
                <div className="text-slate-400 bg-slate-900/30 p-3 rounded-lg border border-slate-900 leading-normal">
                  {activeSubTab === 'mapped' ? (
                    <>
                      <span className="text-purple-400 font-bold">interface</span> User {'{'} id: number; name: string; email: string; {'}'}
                      <div className="mt-2 text-slate-555">// Mapped Type Definition:</div>
                      {selectedTransform === 'Nullable' && (
                        <span>type Nullable&lt;T&gt; = {'{'} [K in keyof T]: T[K] | null; {'}'};</span>
                      )}
                      {selectedTransform === 'Optional' && (
                        <span>type Optional&lt;T&gt; = {'{'} [K in keyof T]?: T[K]; {'}'};</span>
                      )}
                      {selectedTransform === 'Locked' && (
                        <span>type Locked&lt;T&gt; = {'{'} readonly [K in keyof T]: T[K]; {'}'};</span>
                      )}
                    </>
                  ) : (
                    <>
                      <span className="text-purple-400 font-bold">type</span> Device&lt;T&gt; = T <span className="text-purple-400">extends</span> "Developer" ? "Laptop" : "Desktop";
                      <div className="mt-1">
                        <span className="text-purple-400 font-bold">type</span> Clean&lt;T&gt; = T <span className="text-purple-400">extends</span> null | undefined ? never : T;
                      </div>
                    </>
                  )}
                </div>

                {/* Outputs */}
                {compileOutput && (
                  <div className="p-3 border border-emerald-500/20 bg-emerald-950/10 rounded-lg text-emerald-455 whitespace-pre-wrap">
                    {compileOutput.msg}
                  </div>
                )}
              </div>

              {/* Memory Aid */}
              <div className="text-[8px] text-slate-500 font-sans border-t border-slate-900 pt-3 flex justify-between">
                <span>🎭 Mapped types loop properties; Conditional types branch outputs.</span>
                <span>tsc version 5.0+</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 106. AI Introduction Demo (Episode 106)
function AiIntroDemo() {
  const [selectedTask, setSelectedTask] = useState('Write Email');
  const [activeTab, setActiveTab] = useState('compare'); // 'compare', 'hierarchy'
  
  // Hierarchy state
  const [selectedNode, setSelectedNode] = useState('ChatGPT');

  const [compareResult, setCompareResult] = useState(null);
  const [log, setLog] = useState('Trigger task comparison to see Search vs GenAI.');

  const handleTaskSelect = (task) => {
    setSelectedTask(task);
    setCompareResult(null);
  };

  const handleRunTask = () => {
    let google = '';
    let ai = '';

    if (selectedTask === 'Write Email') {
      google = '🔍 Links found:\n1. templates.com/leave-emails (Link)\n2. how-to-write-sick-leave.html (Link)\nSnippet: "Dear Boss, I am sick..."';
      ai = '🤖 Generated Email:\n\nSubject: Sick Leave Request - Satya\n\nDear Manager,\n\nI am writing to inform you that I am unwell and unable to attend work today. I will keep you updated on my recovery.\n\nBest regards,\nSatya';
    } else if (selectedTask === 'Explain React') {
      google = '🔍 Links found:\n1. react.dev (Official Docs)\n2. wikipedia.org/wiki/React_(software) (Link)\nSnippet: "React is a free front-end JavaScript library..."';
      ai = '🤖 AI Explanation:\n\nReact is like a LEGO set for web apps. Instead of rebuilding the entire house when you change a window, React only updates that single component using the Virtual DOM.';
    } else if (selectedTask === 'Fix Bug') {
      google = '🔍 Links found:\n1. stackoverflow.com/questions/cannot-read-properties-of-undefined (Link)\nSnippet: "You can fix this by using optional chaining (?.)..."';
      ai = '🤖 AI Fix:\n\nOriginal: user.profile.name\nFixed: user?.profile?.name\n\nWhy: Added optional chaining to prevent runtime crashes if profile is undefined.';
    } else {
      google = '🔍 Links found:\n1. translate.google.com/?text=Hello (Link)\n2. dictionary.telugu/namaskaram (Link)\nSnippet: "Hello in Telugu is Namaskaram."';
      ai = '🤖 AI Contextual Translation:\n\nEnglish: "Hello, how are you?"\nTelugu: "నమస్కారం, మీరు ఎలా ఉన్నారు?"\n\nNote: Translated with appropriate formal respect.';
    }

    setCompareResult({ google, ai });
    setLog(`Compared Search vs AI for task: ${selectedTask}`);
  };

  const hierarchyNodes = {
    AI: { title: 'Artificial Intelligence', desc: 'The entire planet. Any machine performing human-like tasks (decision making, vision, translation).' },
    ML: { title: 'Machine Learning', desc: 'The country. Algorithms that learn from data patterns without explicit rule programming.' },
    DL: { title: 'Deep Learning', desc: 'The state. Multilayer neural networks mimicking the human brain (deep representations).' },
    LLM: { title: 'Large Language Models', desc: 'The city. Models trained on billions of parameters to comprehend and write human language.' },
    ChatGPT: { title: 'ChatGPT', desc: 'The house. A specific user assistant app built on top of GPT models.' }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      {/* Selector Tabs */}
      <div className="flex border-b border-slate-900 pb-2 gap-2">
        <button
          onClick={() => setActiveTab('compare')}
          className={`py-1.5 px-3 text-xs font-bold rounded-lg cursor-pointer ${
            activeTab === 'compare' ? 'bg-primary text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          🔍 Search vs AI Employee
        </button>
        <button
          onClick={() => setActiveTab('hierarchy')}
          className={`py-1.5 px-3 text-xs font-bold rounded-lg cursor-pointer ${
            activeTab === 'hierarchy' ? 'bg-primary text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          🌍 The AI Family hierarchy
        </button>
      </div>

      {activeTab === 'compare' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-1 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🤖 Task Manager</h4>
              <div className="flex flex-col gap-1.5">
                {['Write Email', 'Explain React', 'Fix Bug', 'Translate Telugu'].map(task => (
                  <button
                    key={task}
                    onClick={() => handleTaskSelect(task)}
                    className={`py-2 px-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                      selectedTask === task ? 'bg-slate-900 border-slate-700 text-white font-bold' : 'border-slate-800 text-slate-450 hover:border-slate-750'
                    }`}
                  >
                    {task === 'Write Email' ? '📧 Write Email' : task === 'Explain React' ? '⚛️ Explain React' : task === 'Fix Bug' ? '🐛 Fix Bug' : '🌍 Translate Telugu'}
                  </button>
                ))}
              </div>
              <button onClick={handleRunTask} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                Submit to Workspace
              </button>
            </div>
            <div className="text-[9px] text-slate-555 mt-4">
              AI generates synthesised responses from pattern learning; Google retrieves links.
            </div>
          </div>

          {/* Side-by-Side Outputs */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {/* Google Search Column */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">🔍 Google Search Output</span>
                <div className="bg-slate-950 border border-slate-900 rounded-lg p-3.5 font-mono text-[10px] text-slate-400 min-h-[220px] whitespace-pre-wrap leading-relaxed">
                  {compareResult ? compareResult.google : 'Waiting for query submission...'}
                </div>
              </div>

              {/* Generative AI Column */}
              <div className="space-y-2">
                <span className="text-[10px] font-bold text-primary uppercase tracking-wider block">🤖 AI Employee Output</span>
                <div className="bg-slate-950 border border-slate-900 rounded-lg p-3.5 font-mono text-[10px] text-emerald-400 min-h-[220px] whitespace-pre-wrap leading-relaxed">
                  {compareResult ? compareResult.ai : 'Waiting for query submission...'}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'hierarchy' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Hierarchy map */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-1 space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🌍 Family Hierarchy</h4>
            <div className="flex flex-col gap-1.5">
              {['AI', 'ML', 'DL', 'LLM', 'ChatGPT'].map(node => (
                <button
                  key={node}
                  onClick={() => setSelectedNode(node)}
                  className={`py-2 px-3 text-left text-xs rounded-lg border cursor-pointer transition ${
                    selectedNode === node ? 'bg-slate-900 border-slate-700 text-white font-bold' : 'border-slate-800 text-slate-450 hover:border-slate-750'
                  }`}
                >
                  {node === 'AI' ? '🪐 Artificial Intelligence' : node === 'ML' ? '🌍 Machine Learning' : node === 'DL' ? '🗺️ Deep Learning' : node === 'LLM' ? '🏙️ Large Language Model' : '🏡 ChatGPT (Application)'}
                </button>
              ))}
            </div>
          </div>

          {/* Node detail display */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
            <div className="space-y-3">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Scope Analysis</span>
              <div className="bg-slate-950 border border-slate-900 rounded-lg p-5 min-h-[200px] flex flex-col justify-center">
                <h3 className="text-lg font-bold text-primary mb-1">{hierarchyNodes[selectedNode].title}</h3>
                <p className="text-slate-400 text-xs leading-relaxed">{hierarchyNodes[selectedNode].desc}</p>
              </div>
            </div>
            <div className="text-[9px] text-slate-500 italic mt-4">
              *ChatGPT is one product, not the entire field of AI.
            </div>
          </div>
        </div>
      )}

      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 107. AI Hierarchy Demo (Episode 107)
function AiHierarchyDemo() {
  const [activeSubTab, setActiveSubTab] = useState('elevator'); // 'elevator', 'rules-vs-ml'
  const [currentFloor, setCurrentFloor] = useState(5); // 1, 2, 3, 4, 5
  
  // Rules vs ML states
  const [inputEmail, setInputEmail] = useState('Congratulations! You won a $1,000,000 lottery today!');
  const [processingMode, setProcessingMode] = useState('traditional'); // 'traditional', 'ml'
  const [diagnostics, setDiagnostics] = useState(null);

  const [log, setLog] = useState('Welcome to CodeVerse AI Division. Take the elevator!');

  const handleFloorSelect = (floor) => {
    setCurrentFloor(floor);
    setLog(`Elevator arrived at Floor ${floor}.`);
  };

  const handleTestEmail = () => {
    if (processingMode === 'traditional') {
      // simple keyword check
      const isSpam = inputEmail.toLowerCase().includes('lottery');
      setDiagnostics({
        rulesUsed: 'if (text.includes("lottery")) return "SPAM"; else return "INBOX";',
        result: isSpam ? '🚨 SPAM DETECTED' : '✓ INBOX (Bypassed static keyword check)',
        note: isSpam 
          ? 'Passed: Blocked because of keyword "lottery".' 
          : '⚠️ Missed: If sender wrote "l0tt3ry", traditional rules will bypass it!'
      });
      setLog('Evaluated traditional static rule check.');
    } else {
      // ML pattern check
      const spamTokens = ['lottery', 'won', 'congratulations', '$', 'free'];
      let matches = 0;
      inputEmail.toLowerCase().split(/\s+/).forEach(word => {
        if (spamTokens.some(t => word.includes(t))) matches++;
      });
      const score = Math.min(100, Math.round((matches / 3) * 100));
      setDiagnostics({
        rulesUsed: 'Model learns probability vectors from thousands of sample spam emails.',
        result: score > 50 ? `🚨 SPAM (Probability: ${score}%)` : `✓ INBOX (Probability: ${score}%)`,
        note: 'ML model learns semantic relationship patterns (like "won", "$", etc.) rather than a single static word.'
      });
      setLog('Evaluated Machine Learning probability pattern recognition.');
    }
  };

  const floorData = {
    5: { name: 'Floor 5: ChatGPT Team', role: 'Application layer (built on LLMs). WhatsApp of AI models.', focus: 'User Experience, APIs, Prompt Engineering' },
    4: { name: 'Floor 4: Large Language Models (LLMs)', role: 'Language specialists. Trained on massive text corpuses.', focus: 'Transformer architecture, next-token prediction, context windows' },
    3: { name: 'Floor 3: Deep Learning Division', role: 'Neural networks mimicking brain structures.', focus: 'Backpropagation, deep layers, image/speech arrays' },
    2: { name: 'Floor 2: Machine Learning Division', role: 'Data + Answers ➔ Model learns rules.', focus: 'Pattern recognition, supervised/unsupervised training' },
    1: { name: 'Floor 1: Artificial Intelligence (AI)', role: 'Broadest umbrella. Machines doing smart tasks.', focus: 'Search algorithms, chess heuristics, natural language processing' }
  };

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      {/* Sub Tabs */}
      <div className="flex border-b border-slate-900 pb-2 gap-2">
        <button
          onClick={() => { setActiveSubTab('elevator'); setDiagnostics(null); }}
          className={`py-1.5 px-3 text-xs font-bold rounded-lg cursor-pointer ${
            activeSubTab === 'elevator' ? 'bg-primary text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          🏢 Corporate elevator
        </button>
        <button
          onClick={() => { setActiveSubTab('rules-vs-ml'); setDiagnostics(null); }}
          className={`py-1.5 px-3 text-xs font-bold rounded-lg cursor-pointer ${
            activeSubTab === 'rules-vs-ml' ? 'bg-primary text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          ⚙️ Rules vs Machine Learning
        </button>
      </div>

      {activeSubTab === 'elevator' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Elevator Panel */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-1 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🏢 Elevator Console</h4>
              <div className="flex flex-col gap-2">
                {[5, 4, 3, 2, 1].map(floor => (
                  <button
                    key={floor}
                    onClick={() => handleFloorSelect(floor)}
                    className={`py-2.5 px-4 text-left text-xs font-mono rounded-lg border cursor-pointer transition ${
                      currentFloor === floor 
                        ? 'bg-primary border-primary text-slate-950 font-bold' 
                        : 'border-slate-800 text-slate-400 hover:border-slate-750'
                    }`}
                  >
                    L{floor} - {floor === 5 ? 'ChatGPT Application' : floor === 4 ? 'LLM Models' : floor === 3 ? 'Deep Learning' : floor === 2 ? 'Machine Learning' : 'AI Umbrella'}
                  </button>
                ))}
              </div>
            </div>
            <div className="text-[9px] text-slate-500 italic mt-4">
              Each floor is a subset of the floor below it.
            </div>
          </div>

          {/* Department Floor details */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[300px]">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Floor Status Indicator</span>
              <div className="bg-slate-950 border border-slate-900 rounded-lg p-6">
                <h3 className="text-lg font-bold text-primary mb-1">{floorData[currentFloor].name}</h3>
                <div className="text-xs text-slate-400 mt-2 font-mono">{floorData[currentFloor].role}</div>
                <div className="text-[10px] text-sky-400 font-sans mt-4 bg-sky-955/10 border border-sky-900/30 p-2.5 rounded">
                  <strong>Focus Areas:</strong> {floorData[currentFloor].focus}
                </div>
              </div>
            </div>
            <div className="text-[9px] text-slate-555 mt-4">
              CodeVerse Division Network • Floor {currentFloor} Security Level verified.
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'rules-vs-ml' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Inputs Column */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-1 flex flex-col justify-between">
            <div className="space-y-4">
              <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">⚙️ Spam Classifier Config</h4>
              
              <div className="space-y-1">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Email Text</span>
                <textarea
                  value={inputEmail}
                  onChange={e => { setInputEmail(e.target.value); setDiagnostics(null); }}
                  rows={3}
                  className="w-full bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1.5 text-[10px] text-white font-mono"
                  placeholder="Enter email to test..."
                />
              </div>

              <div className="space-y-1">
                <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Processing Engine</span>
                <div className="flex gap-2">
                  <button
                    onClick={() => { setProcessingMode('traditional'); setDiagnostics(null); }}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded border cursor-pointer transition ${
                      processingMode === 'traditional' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-850 text-slate-450'
                    }`}
                  >
                    Static Rules
                  </button>
                  <button
                    onClick={() => { setProcessingMode('ml'); setDiagnostics(null); }}
                    className={`flex-1 py-1.5 text-[9px] font-bold rounded border cursor-pointer transition ${
                      processingMode === 'ml' ? 'bg-sky-955/20 border-primary text-primary' : 'border-slate-850 text-slate-450'
                    }`}
                  >
                    ML Classifier
                  </button>
                </div>
              </div>

              <button onClick={handleTestEmail} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
                Evaluate Email
              </button>
            </div>
            <div className="text-[9px] text-slate-555 mt-4">
              Spam classification models demonstrate pattern-matching vs keyword-matching.
            </div>
          </div>

          {/* Output Results Column */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[300px]">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Classification Console</span>
              <div className="bg-slate-950 border border-slate-900 rounded-lg p-5 font-mono text-[10px] text-slate-400 min-h-[200px] flex flex-col justify-between">
                {diagnostics ? (
                  <div className="space-y-3">
                    <div>
                      <span className="text-slate-500 font-bold">Ruleset Pattern:</span>
                      <div className="text-slate-300 bg-slate-900/40 p-2 rounded border border-slate-900 mt-1">{diagnostics.rulesUsed}</div>
                    </div>
                    <div>
                      <span className="text-slate-500 font-bold">Result:</span>
                      <div className="text-lg font-bold mt-0.5 text-white">{diagnostics.result}</div>
                    </div>
                    <div className="text-[9px] text-sky-400/80 bg-sky-955/5 p-2 rounded border border-sky-950/20">
                      {diagnostics.note}
                    </div>
                  </div>
                ) : (
                  <div className="text-slate-500 italic flex items-center justify-center h-48">
                    Submit an email to view classifier execution steps...
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 108. AI Tokens Demo (Episode 108)
function AiTokensDemo() {
  const [activeSubTab, setActiveSubTab] = useState('tokenizer'); // 'tokenizer', 'predictor'
  const [customText, setCustomText] = useState('I love TypeScript and ChatGPT!');
  
  // Predictor states
  const [currentPromptKey, setCurrentPromptKey] = useState('React'); // 'React', 'France'
  const [generationSteps, setGenerationSteps] = useState(['React', 'is', 'a']);
  const [selectedNextCandidate, setSelectedNextCandidate] = useState('library');

  const [log, setLog] = useState('Type text to watch it tokenize or switch tabs to predict.');

  const getTokens = (text) => {
    // Basic mock sub-word tokenizer splitter
    const rawWords = text.split(/(\s+)/);
    const result = [];
    rawWords.forEach(word => {
      if (word.trim() === '') {
        // space
        return;
      }
      // split complex words
      if (word.toLowerCase().includes('typescript')) {
        result.push('Type');
        result.push('Script');
      } else if (word.toLowerCase().includes('chatgpt')) {
        result.push('Chat');
        result.push('GPT');
      } else if (word.endsWith('!')) {
        result.push(word.slice(0, -1));
        result.push('!');
      } else {
        result.push(word);
      }
    });
    return result;
  };

  const getPredictorCandidates = () => {
    const fullText = generationSteps.join(' ').toLowerCase();
    if (fullText.includes('library') || fullText.includes('framework') || fullText.includes('tool')) {
      return [
        { token: 'for', prob: 65 },
        { token: 'developed', prob: 25 },
        { token: 'to', prob: 10 }
      ];
    }
    if (fullText.includes('paris')) {
      // France prompt complete
      return [
        { token: '.', prob: 80 },
        { token: ',', prob: 15 },
        { token: 'and', prob: 5 }
      ];
    }

    if (currentPromptKey === 'React') {
      return [
        { token: 'library', prob: 70 },
        { token: 'framework', prob: 20 },
        { token: 'tool', prob: 10 }
      ];
    } else {
      // France capital
      return [
        { token: 'Paris', prob: 95 },
        { token: 'London', prob: 3 },
        { token: 'Berlin', prob: 2 }
      ];
    }
  };

  const handleResetPredictor = (key) => {
    setCurrentPromptKey(key);
    if (key === 'React') {
      setGenerationSteps(['React', 'is', 'a']);
      setSelectedNextCandidate('library');
    } else {
      setGenerationSteps(['The', 'capital', 'of', 'France', 'is']);
      setSelectedNextCandidate('Paris');
    }
    setLog(`Reset predictor to prompt category: ${key}`);
  };

  const handleAppendToken = () => {
    const updated = [...generationSteps, selectedNextCandidate];
    setGenerationSteps(updated);
    
    // Auto-select top candidate from the new list
    const newCandidates = getPredictorCandidates();
    const topCand = newCandidates ? newCandidates[0].token : '.';
    setSelectedNextCandidate(topCand);

    setLog(`Appended token "${selectedNextCandidate}" to sequence context.`);
  };

  const tokens = getTokens(customText);
  const candidates = getPredictorCandidates();

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      {/* Sub Tabs */}
      <div className="flex border-b border-slate-900 pb-2 gap-2">
        <button
          onClick={() => setActiveSubTab('tokenizer')}
          className={`py-1.5 px-3 text-xs font-bold rounded-lg cursor-pointer ${
            activeSubTab === 'tokenizer' ? 'bg-primary text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          🧩 Tokenizer Visualizer
        </button>
        <button
          onClick={() => setActiveSubTab('predictor')}
          className={`py-1.5 px-3 text-xs font-bold rounded-lg cursor-pointer ${
            activeSubTab === 'predictor' ? 'bg-primary text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          🧱 Next Token Predictor
        </button>
      </div>

      {activeSubTab === 'tokenizer' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Inputs */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-1 space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🧩 Input Sentence</h4>
            <textarea
              value={customText}
              onChange={e => setCustomText(e.target.value)}
              rows={4}
              className="w-full bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1.5 text-xs text-white"
              placeholder="Type anything to see how it splits..."
            />
            <div className="text-[9px] text-slate-555">
              Notice how words like "TypeScript" split into separate tokens: [Type] and [Script].
            </div>
          </div>

          {/* Tokens Visualizer panel */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Token Block Stream ({tokens.length} tokens)</span>
              
              <div className="flex flex-wrap gap-2 bg-slate-950 border border-slate-900 rounded-lg p-5 min-h-[160px] items-start content-start">
                {tokens.map((token, idx) => {
                  const colors = [
                    'bg-sky-500/10 border-sky-400/30 text-sky-400',
                    'bg-emerald-500/10 border-emerald-400/30 text-emerald-400',
                    'bg-purple-500/10 border-purple-400/30 text-purple-400',
                    'bg-amber-500/10 border-amber-400/30 text-amber-400'
                  ];
                  const style = colors[idx % colors.length];
                  return (
                    <span key={idx} className={`px-2 py-1 text-xs font-mono rounded border ${style}`}>
                      {token}
                    </span>
                  );
                })}
              </div>
            </div>

            <div className="text-[9px] text-slate-500 italic mt-4">
              *Model tokenizers convert text to numerical IDs before processing.
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'predictor' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Controls */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-1 space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🧱 Predictor Console</h4>
            
            <div className="space-y-1">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Target Prompt</span>
              <div className="flex flex-col gap-1.5">
                <button
                  onClick={() => handleResetPredictor('React')}
                  className={`py-1.5 px-3 text-left text-xs rounded border cursor-pointer ${
                    currentPromptKey === 'React' ? 'bg-sky-955/20 border-primary text-primary font-bold' : 'border-slate-850 text-slate-450'
                  }`}
                >
                  "React is a..."
                </button>
                <button
                  onClick={() => handleResetPredictor('France')}
                  className={`py-1.5 px-3 text-left text-xs rounded border cursor-pointer ${
                    currentPromptKey === 'France' ? 'bg-sky-955/20 border-primary text-primary font-bold' : 'border-slate-850 text-slate-450'
                  }`}
                >
                  "The capital of France is..."
                </button>
              </div>
            </div>

            {/* Candidates */}
            <div className="space-y-2 pt-2 border-t border-slate-900">
              <span className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block">Select Next Token Candidate</span>
              <div className="space-y-1.5">
                {candidates.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedNextCandidate(item.token)}
                    className={`w-full p-2 text-left rounded border flex justify-between items-center cursor-pointer transition ${
                      selectedNextCandidate === item.token 
                        ? 'bg-emerald-955/20 border-emerald-500 text-emerald-400 font-bold' 
                        : 'border-slate-850 text-slate-400 hover:border-slate-800'
                    }`}
                  >
                    <span className="text-xs font-mono">"{item.token}"</span>
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-slate-900 text-slate-400">
                      {item.prob}%
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <button onClick={handleAppendToken} className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer">
              Append Chosen Token
            </button>
          </div>

          {/* Context Sequence Output */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[300px]">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Current Context Buffer (Incremental Generation)</span>
              
              <div className="bg-slate-950 border border-slate-900 rounded-lg p-5 font-mono min-h-[160px]">
                <div className="text-slate-450 leading-relaxed text-sm">
                  {generationSteps.map((word, idx) => (
                    <span key={idx} className="mr-1.5 text-white underline decoration-slate-800">
                      {word}
                    </span>
                  ))}
                  <span className="animate-pulse font-bold text-primary">_</span>
                </div>
              </div>
            </div>

            <div className="text-[9px] text-slate-500 italic mt-4">
              *The next word is predicted iteratively and appended back to the input prompt context window.
            </div>
          </div>
        </div>
      )}

      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 109. AI Context Window Demo (Episode 109)
function AiContextDemo() {
  const [messages, setMessages] = useState([
    { id: 1, text: 'User: My favorite language is C#.', tokens: 30 },
    { id: 2, text: 'AI: That is a great choice! C# is powerful.', tokens: 25 }
  ]);
  const [log, setLog] = useState('Workspace initialized. Context space is empty.');

  // Predefined next turns to add
  const pool = [
    { text: 'User: Explain dependency injection patterns.', tokens: 25 },
    { text: 'AI: DI is a design pattern that passes dependencies.', tokens: 30 },
    { text: 'User: Uploaded details.pdf (system architecture layout).', tokens: 40 },
    { text: 'User: Explain asynchronous programming rules.', tokens: 25 }
  ];

  const handleAddMessage = () => {
    const nextIdx = messages.filter(m => m.id > 2).length;
    if (nextIdx >= pool.length) {
      setLog('No more simulation turns available in pool. Reset to start over.');
      return;
    }
    const item = pool[nextIdx];
    const newMsg = {
      id: messages.length + 1,
      text: item.text,
      tokens: item.tokens
    };
    setMessages(prev => [...prev, newMsg]);
    setLog(`Added message: "${item.text.substring(0, 30)}..." (${item.tokens} tokens).`);
  };

  const handleReset = () => {
    setMessages([
      { id: 1, text: 'User: My favorite language is C#.', tokens: 30 },
      { id: 2, text: 'AI: That is a great choice! C# is powerful.', tokens: 25 }
    ]);
    setLog('Reset conversation context history to initial state.');
  };

  // Calculate limits (Max: 100 tokens)
  const LIMIT = 100;
  
  // Calculate which messages fit starting from the newest
  const processedMessages = [];
  let runningSum = 0;
  for (let i = messages.length - 1; i >= 0; i--) {
    const msg = messages[i];
    const fits = (runningSum + msg.tokens) <= LIMIT;
    if (fits) {
      runningSum += msg.tokens;
    }
    processedMessages.unshift({
      ...msg,
      active: fits
    });
  }

  const isFavLanguageActive = processedMessages.find(m => m.id === 1)?.active;

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Controls Column */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-1 flex flex-col justify-between">
          <div className="space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🏢 Meeting Room Controls</h4>
            <div className="space-y-3">
              <div>
                <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">Max capacity limit</span>
                <div className="h-2 bg-slate-900 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all duration-300 ${runningSum > LIMIT ? 'bg-red-500' : runningSum > 80 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                    style={{ width: `${Math.min(100, (runningSum / LIMIT) * 100)}%` }} 
                  />
                </div>
                <div className="flex justify-between text-[9px] text-slate-500 mt-1">
                  <span>Usage: {runningSum} / {LIMIT} Tokens</span>
                  <span>100% Max</span>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <button
                  onClick={handleAddMessage}
                  className="w-full py-2 bg-primary text-slate-950 font-bold text-xs rounded-lg hover:bg-sky-400 cursor-pointer"
                >
                  💬 Add Next Conversational Turn
                </button>
                <button
                  onClick={handleReset}
                  className="w-full py-2 bg-slate-900 border border-slate-800 text-slate-400 font-bold text-xs rounded-lg hover:text-white cursor-pointer"
                >
                  🔄 Reset History
                </button>
              </div>
            </div>
          </div>

          {/* Test query button and output simulation */}
          <div className="pt-4 border-t border-slate-900 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Ask AI: "What is Satya's favorite language?"</span>
            <div className="bg-slate-950 border border-slate-900 rounded-lg p-3 font-mono text-[10px] leading-relaxed">
              {isFavLanguageActive ? (
                <div className="text-emerald-400">
                  🤖 "Satya's favorite programming language is C#, as mentioned at the beginning of our chat."
                </div>
              ) : (
                <div className="text-amber-500">
                  🤖 "I don't know Satya's favorite language. That information is outside my current context window."
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Message Board visualizer */}
        <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Conversation Context Board</span>
              <span className="text-[9px] text-slate-555">Oldest top • Newest bottom</span>
            </div>

            <div className="space-y-2.5 bg-slate-950 border border-slate-900 rounded-lg p-4 min-h-[220px]">
              {processedMessages.map((msg) => (
                <div 
                  key={msg.id} 
                  className={`p-3 rounded-lg border transition ${
                    msg.active 
                      ? 'bg-slate-900/60 border-slate-800 text-slate-350' 
                      : 'bg-red-950/10 border-red-900/20 text-slate-600 line-through opacity-55'
                  }`}
                >
                  <div className="flex justify-between items-center text-[10px] font-mono mb-1">
                    <span className={msg.active ? 'text-primary font-bold' : 'text-red-800 font-bold'}>
                      {msg.active ? '✓ In Context' : '🪑 Evicted (No Seats)'}
                    </span>
                    <span className="text-slate-500">
                      {msg.tokens} tokens
                    </span>
                  </div>
                  <p className="text-[11px] font-sans break-words">{msg.text}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-[9px] text-slate-555">
            *Once total tokens cross 100, the oldest message block gets evicted from the context window, shifting memory.
          </div>
        </div>
      </div>

      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}

// 110. AI Embeddings Demo (Episode 110)
function AiEmbeddingsDemo() {
  const [activeSubTab, setActiveSubTab] = useState('generator'); // 'generator', 'comparison'
  const [queryText, setQueryText] = useState('vacation rules');
  const [log, setLog] = useState('Type queries to calculate vectors and compare lookup models.');

  // Pre-calculated simulated mock embedding coordinates
  const getMockEmbedding = (text) => {
    const val = text.toLowerCase();
    if (val.includes('vacation') || val.includes('leave') || val.includes('holiday')) {
      return [0.82, -0.15, 0.44];
    }
    if (val.includes('react') || val.includes('program') || val.includes('code') || val.includes('ts')) {
      return [0.12, 0.91, -0.32];
    }
    if (val.includes('car') || val.includes('lease') || val.includes('vehicle') || val.includes('automobile')) {
      return [-0.75, -0.42, 0.51];
    }
    // general fallback
    return [0.05, 0.05, 0.05];
  };

  const currentVector = getMockEmbedding(queryText);

  // Database of documents
  const docDb = [
    { title: 'Leave Policy.pdf', keywordTags: ['leave', 'policy', 'hr'], vector: [0.85, -0.12, 0.40] },
    { title: 'React Coding Guidelines.pdf', keywordTags: ['react', 'coding', 'guidelines'], vector: [0.10, 0.88, -0.35] },
    { title: 'Car Lease Agreement.pdf', keywordTags: ['car', 'lease', 'agreement', 'finance'], vector: [-0.72, -0.45, 0.55] }
  ];

  // Helper to compute dot product
  const computeSimilarity = (v1, v2) => {
    const dot = v1[0]*v2[0] + v1[1]*v2[1] + v1[2]*v2[2];
    const mag1 = Math.sqrt(v1[0]*v1[0] + v1[1]*v1[1] + v1[2]*v1[2]);
    const mag2 = Math.sqrt(v2[0]*v2[0] + v2[1]*v2[1] + v2[2]*v2[2]);
    if (mag1 === 0 || mag2 === 0) return 0;
    const score = dot / (mag1 * mag2);
    return Math.max(0, Math.min(100, Math.round(score * 100)));
  };

  // Keyword lookup results
  const getKeywordResults = () => {
    const terms = queryText.toLowerCase().split(/\s+/);
    return docDb.filter(doc => 
      terms.some(t => doc.keywordTags.includes(t) || doc.title.toLowerCase().includes(t))
    );
  };

  // Semantic results
  const getSemanticResults = () => {
    return docDb.map(doc => {
      const similarity = computeSimilarity(currentVector, doc.vector);
      return {
        ...doc,
        similarity
      };
    }).sort((a, b) => b.similarity - a.similarity);
  };

  const keywordMatches = getKeywordResults();
  const semanticMatches = getSemanticResults();

  return (
    <div className="space-y-6 mt-6 text-left font-sans">
      {/* Sub Tabs */}
      <div className="flex border-b border-slate-900 pb-2 gap-2">
        <button
          onClick={() => setActiveSubTab('generator')}
          className={`py-1.5 px-3 text-xs font-bold rounded-lg cursor-pointer ${
            activeSubTab === 'generator' ? 'bg-primary text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          🔢 Embedding Vector Generator
        </button>
        <button
          onClick={() => setActiveSubTab('comparison')}
          className={`py-1.5 px-3 text-xs font-bold rounded-lg cursor-pointer ${
            activeSubTab === 'comparison' ? 'bg-primary text-slate-950 font-bold' : 'text-slate-400 hover:text-white'
          }`}
        >
          🧲 Keyword vs Semantic Search
        </button>
      </div>

      {activeSubTab === 'generator' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Query input */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-1 space-y-4">
            <h4 className="text-xs font-bold text-primary font-heading uppercase tracking-wider">🧲 Text Input</h4>
            <div className="space-y-3">
              <div>
                <label className="text-[9px] text-slate-555 font-bold uppercase tracking-wider block mb-1">Enter Phrase</label>
                <input
                  type="text"
                  value={queryText}
                  onChange={e => {
                    setQueryText(e.target.value);
                    setLog(`Recomputed embedding vector coordinates for "${e.target.value}".`);
                  }}
                  className="w-full bg-slate-950 border border-slate-900 rounded-lg px-2.5 py-1.5 text-xs text-white"
                  placeholder="e.g. vacation rules"
                />
              </div>
              
              <div className="bg-slate-950 border border-slate-900 rounded-lg p-3 font-mono text-[10px] text-slate-400">
                <span className="text-slate-500 font-bold">Try typing:</span>
                <ul className="list-disc list-inside mt-1.5 space-y-1 text-slate-400">
                  <li><button onClick={() => { setQueryText('holiday rules'); setLog('Coordinates updated.'); }} className="text-sky-400 hover:underline cursor-pointer">holiday rules</button></li>
                  <li><button onClick={() => { setQueryText('javascript compiler'); setLog('Coordinates updated.'); }} className="text-sky-400 hover:underline cursor-pointer">javascript compiler</button></li>
                  <li><button onClick={() => { setQueryText('automobile lease'); setLog('Coordinates updated.'); }} className="text-sky-400 hover:underline cursor-pointer">automobile lease</button></li>
                </ul>
              </div>
            </div>
          </div>

          {/* Coordinate Vector output visualizer */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 md:col-span-2 flex flex-col justify-between min-h-[250px]">
            <div className="space-y-4">
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">Embedding Vector Output (3-Dimensional representation)</span>
              
              <div className="grid grid-cols-3 gap-3 bg-slate-950 border border-slate-900 rounded-lg p-5">
                {currentVector.map((val, idx) => (
                  <div key={idx} className="bg-slate-900 border border-slate-800 p-4 rounded-lg text-center">
                    <span className="text-[9px] text-slate-500 font-mono block uppercase">Dim {idx + 1}</span>
                    <span className="text-base font-bold font-mono text-primary">{val.toFixed(2)}</span>
                  </div>
                ))}
              </div>

              {/* Graphical semantic placement representation */}
              <div className="p-3 bg-sky-955/5 border border-sky-900/30 rounded-lg text-[10px] text-sky-400/90 leading-relaxed font-sans">
                💡 <strong>Vector Placement:</strong> This coordinate locates the phrase's meaning. If coordinates are close, it tells the model they represent the same concept (like "holiday" and "vacation").
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'comparison' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Keyword Search Matches */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 space-y-4 flex flex-col justify-between min-h-[300px]">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Traditional Keyword Search</span>
                <span className="text-[9px] text-red-500 font-mono">Regex Match</span>
              </div>

              <div className="bg-slate-950 border border-slate-900 rounded-lg p-4 space-y-2 min-h-[160px]">
                <div className="text-[10px] text-slate-500 italic mb-2">Query: "{queryText}"</div>
                {keywordMatches.length > 0 ? (
                  keywordMatches.map((doc, idx) => (
                    <div key={idx} className="p-2.5 rounded bg-slate-900 border border-slate-850 flex justify-between items-center">
                      <span className="text-xs text-white font-mono">{doc.title}</span>
                      <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-bold uppercase">Match</span>
                    </div>
                  ))
                ) : (
                  <div className="text-slate-600 italic text-[10px] text-center pt-8">
                    ❌ No matches found. Exact keywords not in database!
                  </div>
                )}
              </div>
            </div>
            <p className="text-[9px] text-slate-500 italic">
              Searches for direct word matches. Bypasses synonyms like "holiday" or "vacation".
            </p>
          </div>

          {/* Semantic Search Matches */}
          <div className="bg-[#0B0F19] border border-border rounded-xl p-5 space-y-4 flex flex-col justify-between min-h-[300px]">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Semantic Vector Similarity</span>
                <span className="text-[9px] text-emerald-500 font-mono">Cosine Match</span>
              </div>

              <div className="bg-slate-950 border border-slate-900 rounded-lg p-4 space-y-2.5 min-h-[160px]">
                <div className="text-[10px] text-slate-500 italic mb-2">Query Vector: [{currentVector.join(', ')}]</div>
                {semanticMatches.map((doc, idx) => {
                  const isActive = doc.similarity > 70;
                  return (
                    <div 
                      key={idx} 
                      className={`p-2.5 rounded border transition flex justify-between items-center ${
                        isActive 
                          ? 'bg-emerald-955/10 border-emerald-500/30 text-emerald-400' 
                          : 'bg-slate-900/60 border-slate-850 text-slate-500'
                      }`}
                    >
                      <span className="text-xs font-mono">{doc.title}</span>
                      <span className="text-[9px] font-bold font-mono">
                        {doc.similarity}% Similarity
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
            <p className="text-[9px] text-slate-500 italic">
              Measures similarity of coordinates. Successfully pairs "vacation rules" with "Leave Policy.pdf" (85%+ Match).
            </p>
          </div>
        </div>
      )}

      <div className="text-[10px] text-slate-400 bg-slate-950 p-2.5 rounded-lg border border-slate-900 flex items-center gap-1.5 mt-2">
        <Info className="h-3.5 w-3.5 text-accent shrink-0" />
        <span>{log}</span>
      </div>
    </div>
  );
}








