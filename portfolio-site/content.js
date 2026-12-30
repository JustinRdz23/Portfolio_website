/* ============================================================
   YOUR PROJECTS. This is the file to edit.
   Open it in any text editor (VS Code is a good free one),
   change the words between the quotes, save, refresh the page.

   Rules that keep it working:
   - Keep the quotes and the commas.
   - An apostrophe inside '...' needs a backslash: 'I\'m'
   - To remove a project, delete from its { to its },
   - To reorder projects, move whole { ... }, blocks.

   color:  night, teal, violet, moss, bark, wine
   layout: text-left, text-right, narrow-text, wide
   ============================================================ */
const PROJECTS = [
{
  id: 'haptics',
  color: 'night',
  layout: 'wide',
  title: 'Simulation-Based Haptic Teleoperation for a Dual-Arm UR3e Surgical Robotics Platform',
  role: 'Project Lead, Medical Automation and Robotic Surgery',
  objective: 'Develop a dual-arm UR3e teleoperation testbed that couples robot motion to a MuJoCo surgical-style simulation and renders the simulated contact back to the operator through the robot arms.',
  media: 'haptics',
  caption: 'Tap the video to watch it full size with narration, in Spanish.',
  link: 'https://github.com/JustinRdz23/ur3e-surgical-device',
  keywords: 'UR3e, MuJoCo, Unity, ROS2, MoveIt2, RTDE, God Object Proxy, Virtual Coupling, Python',
  details: [
    ['Teleoperation & Simulation', [
      'Robot poses are read over RTDE and mapped into the MuJoCo world frame; an inverse-kinematics solver drives each simulated instrument.',
      'MuJoCo computes all physics and contact, and Unity renders the scene.',
    ]],
    ['Haptic Feedback', [
      'Two methods implemented: direct transfer of MuJoCo contact forces, and a god-object proxy with spring–damper feedback and virtual coupling.',
      'Forces are scaled, limited and sent to the arms in force mode, with a nominal 2 ms control period.',
    ]],
    ['Haptic Handle', [
      'CAD design for a handle mounted on the UR3e: Maxon DCX 22 L motor, Teensy 4.1, MT6701 encoder, load cell and a cord transmission.',
    ]],
    ['Status', [
      'Working prototype by a multidisciplinary team of engineering and medical students. Experimental evaluation is the next step, so no performance results are claimed yet.',
    ]],
  ],
},
{
  id: 'fred',
  color: 'teal',
  layout: 'text-left',
  title: 'FrED Factory, MIT Collaboration (2024–2026)',
  role: 'Manufacturing Process Design',
  objective: 'Turn the assembly of FrED, a desktop fiber extrusion device from MIT, and its ViLMA spooler into a line that robots can run. I led the mechanical redesign of ViLMA and simulated both lines to find what was slowing them down.',
  media: 'fred',
  moreMedia: 'fredline',
  compare: [['ViLMA parts', 133, 39], ['ViLMA bolts', 40, 12]], // label, before, after
  video: 'https://www.youtube.com/watch?v=H1UZ8ZSvXuU',
  videoText: 'Watch a FrED production test on YouTube',
  keywords: 'Design for Manufacture, Digital Twin, Process Simulation, Robotic Assembly, Fixtures, End Effectors, BOM, KUKA, ABB, Epson, xArm',
  details: [
    ['ViLMA Spooler Redesign', [
      'Led the mechanical redesign, eliminating all heat inserts through press-fit and slider mechanisms to enable fully autonomous robotic assembly.',
      'Authored the complete ViLMA BOM.',
      'Designed fixtures and end effectors across all stations.',
    ]],
    ['Digital Twin & Process', [
      'Built a digital twin of the FrED and ViLMA assembly lines.',
      'Identified Spooling as the critical bottleneck: average cycle time of 3,804 s, against 1,286 s at the next station.',
      'Validated corrective actions through simulation experiments that confirmed throughput gains.',
    ]],
    ['Line Layout & Team', [
      'Restructured both lines from 6 serial stations to 2 parallel lines of 3.',
      'Standardized components across 6 robot stations (KUKA, ABB, Epson, xArm).',
      'Co-managed a team of mechanical students.',
    ]],
  ],
},
{
  id: 'larc',
  color: 'moss',
  layout: 'text-left',
  title: 'Vision-Guided Omnidirectional Robot, IEEE LARC Open International Champion (2025)',
  role: 'Project Manager + Mechanical Design + Systems Integration',
  objective: 'Develop a fully autonomous, vision sorting robot capable of navigating, collecting, and sorting coffee beans with high precision, resulting in a 1st Place win at IEEE LARC Open International 2025.',
  media: 'larc',
  moreMedia: 'larcrun',
  keywords: 'SolidWorks, FEA, Omnidirectional Drivetrain, Mechanisms, Embedded Systems, CNC, 3D Printing',
  details: [
    ['Mechanical & Systems Design', [
      'Designed the full mechanical architecture: omnidirectional drivetrain, chassis, elevator, intake, and sorting modules.',
      'Performed FEA and topological optimization to reduce weight and improve stiffness.',
      'Produced complete assemblies and manufacturing drawings in SolidWorks, ensuring fit, tolerances, and maintainability.',
    ]],
    ['Fabrication & Prototyping', [
      'Led fabrication using CNC milling, laser cutting, and 3D printing, correcting tolerances during assembly.',
      'Developed lightweight, modular components for rapid iteration and field reliability.',
    ]],
    ['Project Management & Leadership', [
      'Built and executed a Gantt-based project plan with clear milestones and integration checkpoints.',
      'Led weekly subsystem meetings and ensured alignment across mechanical, electronics, and controls teams.',
      'Resolved team conflicts, clarified responsibilities, and kept progress consistent during the 3-month international phase.',
    ]],
    ['Results', [
      'Achieved smooth, precise omnidirectional motion and reliable object manipulation.',
      'Delivered consistent detection, collection, and sorting performance during competition runs.',
      '1st Place – IEEE LARC Open National 2025 and 1st Place – IEEE LARC Open International 2025.',
      'Recognized for structural robustness, subsystem synergy, and reliability.',
    ]],
  ],
},
{
  id: 'lexium',
  color: 'teal',
  layout: 'text-right',
  title: 'Lexium Collaborative Robot, ROS2 Integration & Gazebo Digital Twin (2026)',
  role: 'Robotics Software: Industrial Protocol Integration, ROS2 & Gazebo Digital Twin',
  objective: 'Interface a Lexium (Schneider Electric) collaborative robot arm with ROS2 without proprietary software, achieving real-time joint state streaming and digital twin visualization through direct Modbus TCP communication, with MoveIt2 motion planning developed for trajectory control.',
  media: 'lexium',
  link: 'https://github.com/JustinRdz23/lexium_digital_twin',
  keywords: 'ROS2, Modbus TCP, pymodbus, MoveIt2, Gazebo, Digital Twin, Python',
  details: [
    ['Protocol Analysis & Driver Development', [
      'Located the correct communication port and joint position registers in the Schneider Electric documentation to establish a direct connection to the robot controller.',
      'Decoded the format in which the controller encodes joint angles and wrote a conversion function to translate them into standard ROS2 units (radians).',
      'Wrote a ROS2 Python node that reads all 6 joint positions from the robot at 20 Hz and publishes them to the standard ROS2 robot state topic (/joint_states).',
    ]],
    ['ROS2 Integration & Digital Twin', [
      'Built a Gazebo digital twin of the Lexium arm synchronized via /joint_states, tracking physical robot motion in real time.',
      'Developed MoveIt2 motion planning configuration for joint-space trajectory generation; bidirectional Modbus command integration scoped as next step.',
    ]],
    ['Results', [
      'Achieved real-time joint state streaming from the physical Lexium arm into ROS2 at 20 Hz with no proprietary software dependency.',
      'Gazebo digital twin tracked physical motion live via the ROS2 topic bridge.',
      'MoveIt2 planning pipeline established and ready for Modbus write integration.',
    ]],
  ],
},
{
  id: 'salvator',
  color: 'wine',
  layout: 'salvator',
  title: 'Salvator, Double Delta Surgical Robot (IEEE Rastec Cadathon, 1st Place, 2026)',
  role: 'Mechanical Design + Embedded Systems + Biomedical Engineering',
  objective: 'Design a low-cost 5-DOF surgical robot capable of competing with the da Vinci ($250K) and UR5e-based platforms ($50–80K) at a university-buildable budget of ~$190 USD. Developed in 24 hours as part of the IEEE Rastec Cadathon, sponsored by DigiKey.',
  media: 'salv',
  keywords: 'SolidWorks, Double Delta Mechanism, DFM, Biocompatible Materials, BOM, RCM, NEMA 23, DigiKey',
  details: [
    ['Technical Contributions', [
      'Designed a double delta parallel mechanism providing 3 translational DOF per sub-platform and 2 rotational DOF (pitch and yaw) via an upper parallelogram linkage, achieving 5 DOF total.',
      'Implemented a software-based programmable RCM (Remote Center of Motion), dynamically adjustable in real time without mechanical fixation, improving safety and flexibility over rigid RCM designs.',
      'Designed a soft-rigid hybrid end effector: rigid PLA/Al 6061 skeleton for positional precision, medical-grade silicone contact surface for needle alignment, and intrinsic 3 N force limit to prevent needle bending.',
      'Selected biocompatible materials throughout: Al 6061 structural links, PMC-780 polyurethane elastomer for tissue-contact surfaces, Task-9 polyurethane for load-bearing segments.',
      'Produced a complete BOM specifying NEMA 23 closed-loop motors, AS5048A encoders, and CL57T drivers; evaluated against da Vinci tracking error benchmarks (<1.02 mm tip error).',
    ]],
    ['Results', [
      'Achieved ~$190 USD total BOM for the full mechanical and actuation system, over 1,300x cheaper than the da Vinci platform.',
      'Won 1st Place at the IEEE Rastec Cadathon 2026 (DigiKey sponsored, 24-hour competition).',
      'Demonstrated that a university-buildable surgical robot with programmable RCM and biocompatible materials is technically and economically feasible.',
    ]],
  ],
},
{
  id: 'tractor',
  color: 'bark',
  layout: 'narrow-text',
  title: 'Autonomous Tractor Replica',
  role: 'Mechanical + Electronics + Control Systems',
  objective: 'Develop a functional scaled-down tractor capable of steering, velocity control, and telemetry-based testing to validate agricultural automation concepts.',
  media: 'tractor',
  moreMedia: 'tractorrun',
  keywords: 'SolidWorks, STM32, PID, MATLAB, Trapezoidal Profiles, Telemetry',
  details: [
    ['Technical Contributions', [
      'Codesigned the mechanical architecture (Ackermann steering, suspension, cabin).',
      'Developed trapezoidal motion profiles and PID position/velocity control using STM32 and HAL libraries.',
      'Modeled and 3D-printed custom components for rapid iteration.',
      'Developed the connection schematics.',
      'Integrated sensor feedback (ultrasonic, encoders).',
      'Built a MATLAB monitoring app for real-time plotting and debugging.',
    ]],
    ['Results', [
      'Achieved smooth remote-controlled navigation with stable PID response.',
      'Teleoperated communication through the MATLAB app, for remote control.',
    ]],
  ],
},
{
  id: 'frida',
  color: 'violet',
  layout: 'text-right',
  title: 'FRIDA (Friendly Robotic Interactive Domestic Assistant), Robocup@Home 2026',
  role: 'Control Systems + ROS2 Integration + Mechanical Design',
  objective: 'Codesign and integrate a high-performance omnidirectional mobile base for FRIDA, multi-sensor perception, and robotic arm coordination within a ROS2 architecture.',
  media: 'frida',
  keywords: 'SolidWorks, Aluminum Profiles, ODrive, BLDC Motors, Mecanum Wheels, PRBS, ARX, ROS2, LiDAR, xArm',
  details: [
    ['Mechanical Design & Fabrication', [
      'Codesigned the full base geometry using aluminum structural profiles; fabricated custom mounting brackets for ODrive motor controllers and mecanum wheels.',
      'Adapted geometry to integrate multiple LiDAR sensors and an xArm control box into the platform without compromising structural integrity or mobility.',
    ]],
    ['System Identification & Control', [
      'Applied a complete PRBS excitation pipeline to characterize the ODrive BLDC motors: designed binary sequences based on measured motor rise time, collected velocity response data, and fit discrete ARX models per motor using least squares with train/validation split.',
      'Developed velocity controllers from the identified models; began implementing a cascade control architecture in ROS2 for position and velocity regulation of the base.',
    ]],
    ['Results', [
      'Delivered a fully assembled, mechanically integrated omnidirectional base with ODrive BLDC actuation and mecanum wheels ready for control validation.',
      'Established a data-driven system identification pipeline applicable to future mobile base development.',
    ]],
  ],
},
];

/* ============================================================
   PHOTO AND VIDEO COLLAGES. A project's "media" names one of these.
   First line: the area, [left, top, right, bottom].
   Then one line per item: [file, left, top, width, height, description, style]
   - 'fred' means img/fred.webp      - 'v:lexium' means v/lexium.mp4 (cover: v/lexium.webp)
   - style is optional: 'w' = white background, 'fit' = show the whole picture
   Easiest way to change a picture: replace the file in img/ and keep its name.
   ============================================================ */
const MEDIA = {
larcwin: [[6.2,20.4,43.6,71.2], [
  ['8', 6.2, 20.4, 21.1, 50.8, 'robot and LARC trophy'],
  ['3', 27.5, 20.4, 16.1, 50.8, 'Justino with the robot outdoors'],
]],
expo: [[47.6,18,95.8,72.6], [
  ['6', 47.6, 18, 18.3, 54.6, 'award moment on stage'],
  ['v:expo', 66.1, 18, 29.7, 26.8, 'receiving the Expoingenierías award'],
  ['7', 66.1, 45.2, 15.1, 27.4, 'the team with their certificate'],
  ['5', 81.4, 45.2, 14.4, 27.4, 'first place certificate'],
]],
haptics: [[0,0,100,122], [
  ['v:haptics', 0, 0, 100, 99.4, 'narrated tour of the haptic teleoperation project'],
  ['15', 0, 100.6, 30.5, 21.4, 'CAD of the haptic handle'],
  ['14', 30.8, 100.6, 69.2, 21.4, 'robot and instrument reference frames', 'w'],
]],
larc: [[0,0,100,241.4], [
  ['16', 0, 0, 43.5, 83.2, 'robot render beside the coffee tree', 'w'],
  ['larc-picker', 44.5, 0, 55.5, 83.2, 'picking arms reaching the beans'],
  ['larc-sorter', 0, 85, 49.5, 69.3, 'sorting drum between the uprights'],
  ['larc-sorter-top', 50.5, 85, 49.5, 69.3, 'sorting drum from above'],
  ['8', 0, 156.1, 36, 85.3, 'robot and LARC trophy'],
  ['17', 37, 156.1, 63, 85.3, 'the winning team'],
]],
larcrun: [[0,0,100,102], [
  ['v:larc1', 0, 0, 33.1, 102, 'robot approaching the coffee tree in competition'],
  ['v:larc2', 33.4, 0, 33.1, 102, 'robot lining up on the field'],
  ['v:larc3', 66.8, 0, 33.2, 102, 'gripper picking a bean, close up'],
]],
lexium: [[3.2,0,45.2,94.6], [
  ['23', 3.2, 0, 21.3, 43.8, 'CAD of the Lexium work cell', 'w fit'],
  ['25', 24.8, 0, 20.4, 24.6, 'arm in simulation'],
  ['27', 24.8, 25.2, 11.5, 18.6, 'arm reaching into the cell'],
  ['26', 36.6, 25.2, 8.6, 18.6, 'inside of the simulated cell'],
  ['v:lexium', 3.2, 44.6, 42, 50, 'real arm and digital twin moving together'],
]],
salv: [[38.8,0,99.4,40], [
  ['30', 38.8, 0, 29.5, 40, 'Justino presenting at the Cadathon'],
  ['29', 68.6, 0, 30.8, 40, 'double delta mechanism, close up', 'w'],
]],
tractor: [[36.8,0,99.4,100.4], [
  ['31', 36.8, 0, 31.6, 60.2, 'the built tractor'],
  ['32', 36.8, 60.7, 31.6, 39.7, 'connection schematic', 'w'],
  ['33', 68.8, 0, 30.6, 49.8, 'tractor render', 'w'],
  ['34', 68.8, 50.4, 30.6, 50, 'underside render', 'w'],
]],
tractorrun: [[0,0,100,112], [
  ['v:tractor1', 0, 0, 49.8, 112, 'tractor driving outdoors'],
  ['v:tractor3', 50.2, 0, 49.8, 55.8, 'MATLAB app controlling the tractor'],
  ['v:tractor2', 50.2, 56.2, 49.8, 55.8, 'live telemetry plots in MATLAB'],
]],
frida: [[3,6,48.4,94], [
  ['f1', 3, 6, 25.4, 88, 'bare mobile base in the lab'],
  ['f2', 28.8, 6, 19.6, 42.6, 'CAD of FRIDA', 'fit w'],
  ['f3', 28.8, 49.2, 19.6, 44.8, 'assembled FRIDA robot'],
]],
fred: [[0,0,100,266.3], [
  ['vilma', 0, 0, 100, 128.2, 'CAD of the redesigned ViLMA spooler'],
  ['fred', 0, 130, 100, 136.3, 'Justino presenting the ViLMA redesign on stage'],
]],
fredline: [[0,0,100,56.3], [
  ['fred-station', 0, 0, 42.4, 56.3, 'robot station with fixtures and a feeding ramp'],
  ['fred-cell', 43.1, 0, 38.7, 56.3, 'CAD of the new factory layout with two parallel lines'],
  ['fred-fixtures', 82.5, 0, 17.5, 56.3, 'part racks and ramp'],
]],
deere: [[0,0,100,155.1], [
  ['jd-workshop1', 0, 0, 100, 100, 'workshop session, blurred'],
  ['jd-engine', 0, 101.8, 49.5, 53.3, 'diesel engine, blurred'],
  ['jd-workshop2', 50.5, 101.8, 49.5, 53.3, 'second workshop session, blurred'],
]],
};
