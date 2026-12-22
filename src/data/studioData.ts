import type {
  AiTopicOption,
  DailyChallenge,
  ShowcaseItem,
  ToolItem,
  VideoTutorial,
  WorkflowGuide,
} from '../types/studio';

export const STUDIO_IMAGES = {
  heroSculpt: '/src/assets/images/hero_neon_sculpt_1797739529511.jpg',
  vfxExplosion: '/src/assets/images/gallery_vfx_explosion_1797739528629.jpg',
  cyberpunkAlley: '/src/assets/images/gallery_cyberpunk_alley_1797739531229.jpg',
  ue5Monolith: '/src/assets/images/gallery_ue5_monolith_1797739529962.jpg',
  abstractMotion: '/src/assets/images/gallery_abstract_motion_1797739531066.jpg',
  clayViewport: '/src/assets/images/guide_clay_viewport_1797739532325.jpg',
} as const;

export const AI_TOPICS: AiTopicOption[] = [
  {
    id: 'general',
    label: 'All Graphics',
    hint: '3D, VFX, design, lighting, tools & workflows',
  },
  {
    id: '3d-blender',
    label: '3D & Blender',
    hint: 'Modeling, Geometry Nodes, UVs & Cycles',
  },
  {
    id: 'vfx-compositing',
    label: 'VFX & Compositing',
    hint: 'Houdini pyro, Resolve Fusion & tracking',
  },
  {
    id: 'shaders-lighting',
    label: 'Shaders & Lighting',
    hint: 'PBR glass, caustics, fog & look-dev',
  },
  {
    id: 'graphic-design',
    label: 'Graphic Design',
    hint: 'Logos, posters, typography & color theory',
  },
  {
    id: 'unreal-engine',
    label: 'Unreal Engine 5',
    hint: 'Lumen GI, Nanite & Niagara particles',
  },
];

export const AI_STARTER_QUESTIONS: {
  label: string;
  topic: AiTopicOption['id'];
  question: string;
}[] = [
  {
    label: 'Glass & Caustics in Blender',
    topic: 'shaders-lighting',
    question:
      'How do I create realistic translucent glass with cyan and purple light caustics in Blender Cycles without noisy renders?',
  },
  {
    label: 'Learn 3D & VFX From Zero',
    topic: 'general',
    question:
      'I am a total beginner—what free software and 4-week practice plan should I follow to learn 3D graphics and VFX?',
  },
  {
    label: 'Composite VFX Explosions',
    topic: 'vfx-compositing',
    question:
      'How do I composite plasma explosions and smoke over live-action footage cleanly in DaVinci Resolve Fusion?',
  },
  {
    label: 'UE5 Lumen & Fog Setup',
    topic: 'unreal-engine',
    question:
      'What are the best Unreal Engine 5 Lumen and Exponential Height Fog settings for a dramatic dark sci-fi night scene?',
  },
  {
    label: 'Fix Render Noise & Speed',
    topic: '3d-blender',
    question:
      'Why does my 3D glass render look grainy and slow, and how can I make it crisp and clean much faster?',
  },
  {
    label: 'Color & Typography Tips',
    topic: 'graphic-design',
    question:
      'How do I choose high-contrast neon colors and modern font pairings for futuristic posters and thumbnails?',
  },
];

export const SHOWCASE_ITEMS: ShowcaseItem[] = [
  {
    id: 'kinetic-core',
    title: 'Kinetic Glass Turbine',
    category: '3D Render',
    image: STUDIO_IMAGES.heroSculpt,
    aspectClass: 'aspect-[16/9]',
    engine: 'Octane · Path Traced',
    resolution: '3840 × 2160',
    breakdownNote:
      'Layered dark titanium rings surround a refractive glass core. Separating roughness between brushed metal (0.32) and crisp optical glass (0.04) lets the emissive cyan core light read sharply against the deep obsidian backdrop.',
    lightingRecipe: 'Tight cyan area rim (5200K shifted) + soft violet bounce card + subtle volumetric haze',
  },
  {
    id: 'skybridge-midnight',
    title: 'Midnight Skybridge Passage',
    category: 'Cyberpunk',
    image: STUDIO_IMAGES.cyberpunkAlley,
    aspectClass: 'aspect-[3/4]',
    engine: 'UE5 · Lumen GI',
    resolution: '2160 × 2880',
    breakdownNote:
      'Wet basalt ground roughness maps drive reflections down the foreground walkway, pulling the eye toward the vertical glass monoliths in the midground.',
    lightingRecipe: 'Lumen emissive strip lights + low-density height fog + cool indigo skylight fill',
  },
  {
    id: 'plasma-fracture',
    title: 'Obsidian Plasma Fracture',
    category: 'VFX',
    image: STUDIO_IMAGES.vfxExplosion,
    aspectClass: 'aspect-[4/3]',
    engine: 'Houdini Pyro · Karma',
    resolution: '3200 × 2400',
    breakdownNote:
      'Rigid-body Voronoi fractures are timed two frames ahead of the high-velocity pyro burst so sharp foreground shards silhouette against bright cyan plasma.',
    lightingRecipe: 'Blackbody emission ramp (cyan → violet) + deep matte obsidian smoke density',
  },
  {
    id: 'ribbon-dispersion',
    title: 'Chromatic Silk Spiral',
    category: 'Abstract',
    image: STUDIO_IMAGES.abstractMotion,
    aspectClass: 'aspect-square',
    engine: 'Redshift · Dispersion',
    resolution: '2560 × 2560',
    breakdownNote:
      'Sweeping NURBS spline ribbons use subtle Abbe dispersion inside a thin-walled frosted glass shader to split grazing highlights into cyan and ultraviolet bands.',
    lightingRecipe: 'Two opposing strip softboxes + dark studio cyclorama + chromatic dispersion pass',
  },
  {
    id: 'obsidian-portal',
    title: 'Crater Lake Monolith Gate',
    category: 'Unreal Engine 5',
    image: STUDIO_IMAGES.ue5Monolith,
    aspectClass: 'aspect-[16/9]',
    engine: 'UE5 · Nanite + Raytrace',
    resolution: '3840 × 2160',
    breakdownNote:
      'Centered monolith framing over a near-zero roughness water plane doubles visual scale automatically by turning the lake into a vertical light mirror.',
    lightingRecipe: 'Cyan portal core emissive + distant dusk rim fog + planar raytraced reflections',
  },
  {
    id: 'clay-study',
    title: 'Portal Blockout Pass',
    category: '3D Render',
    image: STUDIO_IMAGES.clayViewport,
    aspectClass: 'aspect-[16/9]',
    engine: 'Blender 4 · Clay AO',
    resolution: '2560 × 1440',
    breakdownNote:
      'Before shading or materials begin, pure clay ambient occlusion verifies silhouette spacing, camera focal length, and horizon placement.',
    lightingRecipe: 'Uniform neutral clay AO pass + wireframe topology overlay at 12% opacity',
  },
];

export const WORKFLOW_GUIDES: WorkflowGuide[] = [
  {
    id: 'clay-to-vfx-portal',
    number: '01',
    title: 'From Raw Clay Blockout to Final UE5 VFX Shot',
    category: '3D & Environment Pipeline',
    duration: '25 min',
    difficulty: 'Intermediate',
    summary:
      'Turn a fast grey clay silhouette from Blender into a fully lit cinematic environment render using structured material contrast, dual-tone lighting, and look-dev passes.',
    beforeImage: STUDIO_IMAGES.clayViewport,
    afterImage: STUDIO_IMAGES.ue5Monolith,
    beforeLabel: 'Clay Wireframe Blockout',
    afterLabel: 'Final Lit VFX Render',
    pipelineRecipe:
      '1) Lock 35mm–50mm camera in pure clay AO\n2) Assign matte dark basalt (Roughness 0.78) + mirror water plane (Roughness 0.03)\n3) Key with narrow electric cyan emissive + fill with soft violet dusk fog\n4) Export 16-bit EXR or PNG for subtle bloom & filmic ACES grading',
    aiQuestion:
      'Walk me through converting a grey clay 3D blockout in Blender or Unreal Engine 5 into a lit cinematic environment with water reflections and atmospheric fog.',
    steps: [
      {
        id: 'p-step-1',
        title: 'Lock camera & silhouette in clay mode',
        detail:
          'Block out only primary masses (hero ring, floating shards, lake plane, distant mountain silhouette). Disable textures and enable ambient occlusion so lighting direction and scale read instantly.',
        tip: 'Keep your focal hero centered at 35mm–50mm focal length for monumental scale.',
      },
      {
        id: 'p-step-2',
        title: 'Pair matte and reflective surface roughness',
        detail:
          'Assign high roughness (0.75–0.85) to stone and terrain, paired with low roughness (0.02–0.08) on water or polished glass. Specular contrast makes scenes feel grounded and cinematic.',
        tip: 'Never make every surface shiny—let one hero surface carry the clean reflections.',
      },
      {
        id: 'p-step-3',
        title: 'Layer dual-tone atmospheric lighting',
        detail:
          'Assign one tight emissive key (electric cyan core) and one broad environmental fill (violet dusk fog). This cyan/violet separation immediately creates depth between foreground and mountains.',
        tip: 'Use Exponential Height Fog with low scattering anisotropy for soft horizon glow.',
      },
      {
        id: 'p-step-4',
        title: 'Finish with ACES tone mapping & subtle bloom',
        detail:
          'Switch color management to AgX or ACEScg so bright cyan highlights roll off smoothly toward white without clipping, then add a gentle 3–5% optical glare pass in compositing.',
        tip: 'Avoid heavy vignette—keep outer shadows rich obsidian rather than crushed pure zero.',
      },
    ],
  },
  {
    id: 'pyro-vfx-plates',
    number: '02',
    title: 'Designing & Compositing Plasma VFX Explosions',
    category: 'VFX Compositing',
    duration: '18 min',
    difficulty: 'Beginner',
    summary:
      'Learn how to stage clean black-background VFX shockwaves and blend sparks, volumetric smoke, and interactive light wrap inside DaVinci Resolve Fusion or After Effects.',
    beforeImage: STUDIO_IMAGES.clayViewport,
    afterImage: STUDIO_IMAGES.vfxExplosion,
    beforeLabel: 'Scene Geometry Stage',
    afterLabel: 'Composited Plasma Plate',
    pipelineRecipe:
      '1) Render debris + pyro pass over pure dark background with alpha/luma clean edges\n2) Composite spark & plasma layer using Screen / Add blend mode\n3) Add directional motion blur + subtle radial heat displacement warp\n4) Paint interactive cyan/violet bounce light onto nearby foreground subjects',
    aiQuestion:
      'Explain step by step how to composite a glowing VFX plasma explosion over footage using Screen/Add blending, optical glow, and interactive rim lighting.',
    steps: [
      {
        id: 'v-step-1',
        title: 'Separate debris and additive glow passes',
        detail:
          'Render solid fractured shards with an alpha channel, and keep sparks/plasma energy on a dark studio pass so additive blending preserves bright highlights cleanly.',
        tip: 'Keep smoke midtones darker than your glowing core for stronger depth.',
      },
      {
        id: 'v-step-2',
        title: 'Add directional velocity & motion blur',
        detail:
          'Give foreground embers longer motion-blur streaks than background smoke so the camera shutter feels physical and explosive.',
        tip: 'Slightly varying particle sizes prevents repetitive CG patterns.',
      },
      {
        id: 'v-step-3',
        title: 'Sell the shot with interactive light wrap',
        detail:
          'Composite optical glow and cast matching cyan/violet light onto nearby walls, ground planes, or characters—that interactive bounce is what makes VFX look real.',
        tip: 'Add a subtle 1-frame camera shake right on frame 1 of the impact.',
      },
    ],
  },
  {
    id: 'glass-caustic-shaders',
    number: '03',
    title: 'Crafting Iridescent Glass & Caustic Shaders',
    category: 'Shaders & Look-Dev',
    duration: '15 min',
    difficulty: 'Pro',
    summary:
      'Build gallery-grade translucent glass ribbons and refractive studio sculptures with clean spectral dispersion and noise-free highlights.',
    beforeImage: STUDIO_IMAGES.clayViewport,
    afterImage: STUDIO_IMAGES.abstractMotion,
    beforeLabel: 'Base Form Guide',
    afterLabel: 'Spectral Dispersion Pass',
    pipelineRecipe:
      '1) Keep ribbon geometry cleanly subdivided with smooth normals\n2) Set Transmission = 1.0, IOR = 1.48–1.54, Roughness mapped 0.04–0.18\n3) Add subtle RGB IOR offset or thin-film iridescence for cyan/violet edge splits\n4) Use 2 elongated area strip lights + Denoiser for glass-smooth gradients',
    aiQuestion:
      'How do I build an iridescent frosted glass shader with chromatic dispersion in Blender or Redshift while keeping render noise low?',
    steps: [
      {
        id: 'g-step-1',
        title: 'Keep silhouette curves clean and continuous',
        detail:
          'Use NURBS curves or high-subdivision sweep modifiers with uniform thickness so light refracts smoothly instead of pinching across uneven polygons.',
        tip: 'Always apply scale and add a tiny bevel on sharp glass edges.',
      },
      {
        id: 'g-step-2',
        title: 'Balance frosted edge roughness with clear cores',
        detail:
          'Blend subtle noise into the roughness slot (0.04 to 0.16) and tune IOR near 1.50 so internal reflections catch electric cyan and royal violet rim lights.',
        tip: 'Use Light Path > Is Shadow Ray tricks in Cycles to let light pass cleanly through glass.',
      },
      {
        id: 'g-step-3',
        title: 'Light with strip softboxes on dark backdrops',
        detail:
          'Two narrow rectangular area lights placed at grazing 60° angles produce crisp studio specular ribbons without flooding the dark background.',
        tip: 'Turn on OpenImageDenoise (Albedo + Normal pass) for crystal-clear results.',
      },
    ],
  },
];

export const AI_TOOLS: ToolItem[] = [
  {
    id: 'blender',
    name: 'Blender',
    maker: 'Blender Foundation',
    pricing: 'Open Source',
    categories: ['3D', 'VFX'],
    description:
      'Full 3D creation suite covering modeling, Geometry Nodes, sculpting, fluid/pyro sims, Cycles raytracing, and built-in compositing.',
    bestFor: 'Complete 3D scenes & VFX pipelines',
    platform: 'Windows · macOS · Linux',
    url: 'https://www.blender.org/',
    accent: 'cyan',
  },
  {
    id: 'spline',
    name: 'Spline',
    maker: 'Spline Inc.',
    pricing: 'Freemium',
    categories: ['3D', '2D & Design'],
    description:
      'Browser-first collaborative 3D design tool with interactive web exports, glass/matcap materials, physics, and clean scene lighting.',
    bestFor: 'Interactive web 3D & hero visuals',
    platform: 'Web · macOS · Windows',
    url: 'https://spline.design/',
    accent: 'purple',
  },
  {
    id: 'unreal-engine',
    name: 'Unreal Engine 5',
    maker: 'Epic Games',
    pricing: 'Free',
    categories: ['3D', 'VFX'],
    description:
      'Real-time 3D powerhouse featuring Lumen dynamic global illumination, Nanite virtualized geometry, and the Niagara particle VFX system.',
    bestFor: 'Real-time worlds & Niagara VFX',
    platform: 'Windows · macOS · Linux',
    url: 'https://www.unrealengine.com/',
    accent: 'cyan',
  },
  {
    id: 'houdini',
    name: 'Houdini Apprentice',
    maker: 'SideFX',
    pricing: 'Free',
    categories: ['VFX', '3D'],
    description:
      'Free non-commercial edition of the film-industry standard procedural VFX suite for explosions, destruction, liquids, and crowd simulations.',
    bestFor: 'Feature-film pyro & destruction sims',
    platform: 'Windows · macOS · Linux',
    url: 'https://www.sidefx.com/products/houdini-apprentice/',
    accent: 'purple',
  },
  {
    id: 'davinci',
    name: 'DaVinci Resolve',
    maker: 'Blackmagic Design',
    pricing: 'Free',
    categories: ['VFX', 'Video'],
    description:
      'Hollywood-grade editing, color grading, and node-based Fusion VFX compositing platform available completely free with no watermarks.',
    bestFor: 'Color grading & Fusion VFX compositing',
    platform: 'Windows · macOS · Linux',
    url: 'https://www.blackmagicdesign.com/products/davinciresolve',
    accent: 'cyan',
  },
  {
    id: 'figma',
    name: 'Figma',
    maker: 'Figma Inc.',
    pricing: 'Freemium',
    categories: ['2D & Design'],
    description:
      'Collaborative vector graphics, UI layout, typography, poster, and icon design platform running straight inside any browser.',
    bestFor: 'UI graphics, posters & vector design',
    platform: 'Web · macOS · Windows',
    url: 'https://www.figma.com/',
    accent: 'purple',
  },
  {
    id: 'krita',
    name: 'Krita',
    maker: 'Krita Foundation',
    pricing: 'Open Source',
    categories: ['2D & Design'],
    description:
      'Free professional digital painting, illustration, concept art, and frame-by-frame 2D animation studio with custom brush engines.',
    bestFor: 'Digital painting, textures & concept art',
    platform: 'Windows · macOS · Linux · Android',
    url: 'https://krita.org/',
    accent: 'cyan',
  },
  {
    id: 'inkscape',
    name: 'Inkscape',
    maker: 'Inkscape Project',
    pricing: 'Open Source',
    categories: ['2D & Design'],
    description:
      'Open-source vector graphics editor for crisp SVG logos, emblems, technical illustrations, and scalable typography.',
    bestFor: 'Logos, SVG icons & vector art',
    platform: 'Windows · macOS · Linux',
    url: 'https://inkscape.org/',
    accent: 'purple',
  },
  {
    id: 'natron',
    name: 'Natron',
    maker: 'Natron Community',
    pricing: 'Open Source',
    categories: ['VFX', 'Video'],
    description:
      'Node-based open-source VFX compositor built for rotoscoping, keying, planar tracking, and multi-pass EXR film compositing.',
    bestFor: 'Node-based VFX compositing & keying',
    platform: 'Windows · macOS · Linux',
    url: 'https://natrongithub.github.io/',
    accent: 'cyan',
  },
  {
    id: 'gimp',
    name: 'GIMP',
    maker: 'GIMP Team',
    pricing: 'Open Source',
    categories: ['2D & Design'],
    description:
      'Versatile open-source raster photo editor and graphic manipulation tool for retouching, texture editing, and poster compositing.',
    bestFor: 'Photo editing & texture preparation',
    platform: 'Windows · macOS · Linux',
    url: 'https://www.gimp.org/',
    accent: 'purple',
  },
  {
    id: 'armorpaint',
    name: 'ArmorPaint / Material Maker',
    maker: 'Open 3D Community',
    pricing: 'Open Source',
    categories: ['3D', '2D & Design'],
    description:
      'Procedural PBR material and texture authoring tools for creating tileable metals, stone, glass roughness, and normal maps for free.',
    bestFor: 'Procedural PBR textures & materials',
    platform: 'Windows · macOS · Linux',
    url: 'https://www.materialmaker.org/',
    accent: 'cyan',
  },
  {
    id: 'cascadeur',
    name: 'Cascadeur',
    maker: 'Nekki',
    pricing: 'Freemium',
    categories: ['3D', 'Video'],
    description:
      'AI-assisted physics-based 3D keyframe animation software that helps animators pose believable weight, jumps, and character motion.',
    bestFor: 'Physics-assisted 3D character animation',
    platform: 'Windows · macOS · Linux',
    url: 'https://cascadeur.com/',
    accent: 'purple',
  },
];

export const VIDEO_TUTORIALS: VideoTutorial[] = [
  {
    id: 'blender-donut',
    youtubeId: 'tBpnKTAc5Eo',
    title: 'Blender 4.0 Complete Beginner Tutorial',
    channel: 'Blender Guru',
    track: 'Beginner',
    topic: 'Blender 3D',
    duration: '14 min intro',
    recommendedApp: 'Blender 4 (Free)',
    summary:
      'Master viewport navigation, mesh modeling, shaders, lighting, and rendering from zero experience in modern Blender 4.',
    keyTakeaways: [
      'Navigate 3D space with Middle Mouse, G/R/S transforms, and Edit Mode',
      'Build clean bevels, Subdivision Surface, and procedural roughness shaders',
      'Set up studio area lights and Cycles denoising for crisp renders',
    ],
    aiQuestion:
      'I am starting the Blender 4 beginner tutorial—what are the top 10 essential keyboard shortcuts and beginner mistakes I should avoid?',
    searchUrl: 'https://www.youtube.com/watch?v=tBpnKTAc5Eo',
    thumbnailFallback: STUDIO_IMAGES.clayViewport,
  },
  {
    id: 'spline-crash-course',
    youtubeId: '7vMRRT6nhKI',
    title: 'Spline 3D Interactive Scene Crash Course',
    channel: 'Spline & Web 3D',
    track: 'Beginner',
    topic: 'Spline 3D',
    duration: 'Full walkthrough',
    recommendedApp: 'Spline (Free Web)',
    summary:
      'Create glossy glass materials, studio lights, and smooth interactive 3D scenes right in your browser without heavy installs.',
    keyTakeaways: [
      'Combine frosted glass layers, fresnel rim glow, and matcap shading',
      'Animate hover and click states cleanly for interactive web hero sections',
      'Keep polygon counts light so 3D scenes run smoothly at 60 FPS',
    ],
    aiQuestion:
      'How do I build a glowing glass 3D scene in Spline and optimize it so it runs smoothly in a web browser?',
    searchUrl: 'https://www.youtube.com/watch?v=7vMRRT6nhKI',
    thumbnailFallback: STUDIO_IMAGES.abstractMotion,
  },
  {
    id: 'geometry-nodes',
    youtubeId: '2xgW4Odq35c',
    title: 'Beginner Geometry Nodes Environment',
    channel: 'Polygon Runway',
    track: 'Intermediate',
    topic: 'Procedural 3D',
    duration: 'Project tutorial',
    recommendedApp: 'Blender 4 (Free)',
    summary:
      'Build modular architectural forms using node-based scattering, random transforms, and clean non-destructive modifiers.',
    keyTakeaways: [
      'Use Distribute Points on Faces + Instance on Points for modular worlds',
      'Drive scale and rotation variation with noise and random value nodes',
      'Keep scenes non-destructive so layouts update in seconds',
    ],
    aiQuestion:
      'Explain how Geometry Nodes instancing works in Blender and give me a simple node setup to scatter rocks or floating crystals cleanly.',
    searchUrl: 'https://www.youtube.com/watch?v=2xgW4Odq35c',
    thumbnailFallback: STUDIO_IMAGES.heroSculpt,
  },
  {
    id: 'davinci-fusion-vfx',
    youtubeId: 'hl7kwMwkLJU',
    title: 'Node-Based VFX & Shader Graph Thinking',
    channel: 'Node Workflow Lab',
    track: 'Intermediate',
    topic: 'Node Workflows',
    duration: 'Guided lab',
    recommendedApp: 'DaVinci Resolve / Blender',
    summary:
      'Understand how node graphs connect masks, color transforms, glows, and compositing passes cleanly without destructive edits.',
    keyTakeaways: [
      'Read node flow left-to-right from background plate to foreground merge',
      'Control optical bloom, chromatic edge glow, and color balance non-destructively',
      'Organize reusable node groups for faster VFX iterations',
    ],
    aiQuestion:
      'How do node-based VFX compositors like DaVinci Resolve Fusion work compared to timeline layers, and what nodes should I learn first?',
    searchUrl: 'https://www.youtube.com/watch?v=hl7kwMwkLJU',
    thumbnailFallback: STUDIO_IMAGES.cyberpunkAlley,
  },
  {
    id: 'ue5-niagara',
    youtubeId: 'cPwcOPEX9C4',
    title: 'Unreal Engine 5 Niagara VFX Fundamentals',
    channel: 'UE5 VFX Lab',
    track: 'Pro',
    topic: 'Real-Time VFX',
    duration: 'Deep dive',
    recommendedApp: 'Unreal Engine 5 (Free)',
    summary:
      'Design real-time particle sparks, volumetric smoke plumes, and glowing magic emitters inside UE5 Niagara from scratch.',
    keyTakeaways: [
      'Configure Emitter Spawn Rate, Curl Noise Force, and Velocity cones',
      'Drive particle emissive brightness over particle normalized age',
      'Balance GPU sprite counts for smooth real-time 60 FPS playback',
    ],
    aiQuestion:
      'How do I build a glowing electric spark and magic energy emitter in Unreal Engine 5 Niagara step by step?',
    searchUrl: 'https://www.youtube.com/watch?v=cPwcOPEX9C4',
    thumbnailFallback: STUDIO_IMAGES.ue5Monolith,
  },
  {
    id: 'houdini-starter',
    youtubeId: '-0U9KYI1wKY',
    title: 'Houdini Starter Guide for VFX Artists',
    channel: 'Rebelway',
    track: 'Pro',
    topic: 'Houdini FX',
    duration: '3 hr course',
    recommendedApp: 'Houdini Apprentice (Free)',
    summary:
      'Understand SOP networks, attributes, procedural workflows, and simulation fundamentals used across feature film VFX studios.',
    keyTakeaways: [
      'Think in point/primitive attributes (@P, @v, @pscale) instead of manual edits',
      'Build procedural Voronoi fractures before feeding geometry into DOP sims',
      'Cache heavy pyro and smoke VDB volumes cleanly for fast Karma lighting',
    ],
    aiQuestion:
      'Explain Houdini point attributes and how procedural SOP networks feed into Pyro or RBD destruction simulations for beginners.',
    searchUrl: 'https://www.youtube.com/watch?v=-0U9KYI1wKY',
    thumbnailFallback: STUDIO_IMAGES.vfxExplosion,
  },
];

export const DAILY_CHALLENGES: DailyChallenge[] = [
  {
    id: 'challenge-01',
    dayLabel: 'Today’s Practice Brief',
    title: 'Refractive Relic on Obsidian Mirror',
    brief:
      'Build or sketch a hovering geometric artifact made of frosted glass and dark brushed metal inside Blender or Spline. Limit your light colors to one electric cyan rim light and one soft violet bounce.',
    aiQuestion:
      'Give me a step-by-step lighting and shader plan in Blender to create a hovering frosted glass artifact above a dark mirror floor using only cyan and violet lights.',
    constraints: '2 light colors max · Frosted glass + brushed metal contrast · Clean dark stage',
  },
  {
    id: 'challenge-02',
    dayLabel: 'Bonus Look-Dev Study',
    title: '30-Minute Dramatic Silhouette Study',
    brief:
      'Pick any architectural shape or portal gate, place your camera at a low 35mm angle, and light ONLY the edges using atmospheric fog and a single directional rim light.',
    aiQuestion:
      'How do I set up dramatic silhouette lighting with volumetric fog and rim light in Blender or Unreal Engine 5?',
    constraints: 'Low 35mm lens · Volumetric mist · Clear readable silhouette',
  },
];
