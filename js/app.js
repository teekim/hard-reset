/* ===================== i18n =====================
   English is the source of truth and the key. Spanish lives in I18N.es.
   t() translates a whole string; wrap anything the user reads. State keys
   (exercise names etc.) stay English — only display goes through t(). */
const I18N = { es: {"Up next": "Siguiente", "Last exercise": "Último ejercicio", "Finish strong": "Termina fuerte", "All": "Ver", "This session": "Esta sesión", "Session queue": "Cola de la sesión", "Close": "Cerrar", "Height": "Altura", "Lean mass": "Masa magra", "Push + Quads": "Empuje + Cuádriceps", "Barbell bench press": "Press de banca con barra", "Chest": "Pecho", "Front delts": "Deltoide anterior", "Triceps": "Tríceps", "Shoulder blades pinned back and down into the bench. Bar to the lower chest, elbows about 45° from the torso — not flared straight out. Drive your feet into the floor.": "Escápulas retraídas y pegadas al banco. La barra baja al pecho bajo, codos a unos 45° del torso — no abiertos del todo. Empuja el suelo con los pies.", "Incline dumbbell press": "Press inclinado con mancuernas", "Upper chest": "Pecho superior", "Bench at 30°, no steeper, or it becomes a shoulder press. Start at chest level, press up and slightly inward. Do not clank the dumbbells at the top.": "Banco a 30°, no más, o se convierte en press de hombros. Empieza a la altura del pecho, empuja arriba y un poco hacia dentro. No choques las mancuernas arriba.", "Seated dumbbell shoulder press": "Press de hombros sentado con mancuernas", "Side delts": "Deltoide lateral", "Back flat against the pad. Press from ear height and stop just short of lockout so the delts hold the tension instead of the joints.": "Espalda plana contra el respaldo. Empuja desde la altura de la oreja y para justo antes de bloquear para que el deltoide mantenga la tensión y no la articulación.", "Cable lateral raise": "Elevación lateral en polea", "Cable running behind your body, lead with the elbow, stop at shoulder height. Light weight — if you are swinging, it is too heavy. This is the lift that widens your shoulders and narrows your waist by comparison.": "El cable pasa por detrás del cuerpo, guía con el codo, para a la altura del hombro. Peso ligero — si balanceas, es demasiado. Este es el ejercicio que ensancha los hombros y estrecha la cintura por comparación.", "Bulgarian split squat": "Sentadilla búlgara", "Quads": "Cuádriceps", "Glutes": "Glúteos", "Adductors": "Aductores", "Rear foot on the bench, front foot far enough forward that the shin stays roughly vertical. Drop straight down, drive through the front heel. Brutal, and the single best quad and glute builder in the programme.": "Pie trasero en el banco, pie delantero lo bastante adelante para que la espinilla quede casi vertical. Baja recto, empuja con el talón delantero. Brutal, y el mejor constructor de cuádriceps y glúteo del programa.", "Leg extension": "Extensión de cuádriceps", "Squeeze hard for a full second at the top, then lower over 2–3 seconds. The slow negative is where the quad growth comes from.": "Aprieta fuerte un segundo arriba, luego baja en 2–3 segundos. La negativa lenta es de donde sale el crecimiento del cuádriceps.", "Standing calf raise — heavy": "Elevación de talones de pie — pesado", "Gastrocnemius": "Gemelos", "Heaviest calf work of the week. Three-second pause at the very bottom with the heel dropped as far as it goes, then drive up and hold two seconds at the top. The loaded stretch is what builds them — bouncing is wasted effort.": "El trabajo de gemelo más pesado de la semana. Pausa de tres segundos abajo del todo con el talón lo más bajo posible, luego sube y aguanta dos segundos arriba. El estiramiento con carga es lo que los construye — rebotar es esfuerzo perdido.", "Rope triceps pushdown": "Extensión de tríceps con cuerda", "Elbows locked to your sides the whole set. Spread the rope apart at the bottom, full stretch at the top.": "Codos pegados a los costados toda la serie. Separa la cuerda abajo, estira del todo arriba.", "Weighted hanging knee raise": "Elevación de rodillas colgado con peso", "Lower abs": "Abdominales inferiores", "Hip flexors": "Flexores de cadera", "Dumbbell held between the feet. Curl the pelvis up toward the ribs — if the legs are just swinging forward, you are using hip flexors, not abs.": "Mancuerna entre los pies. Enrolla la pelvis hacia las costillas — si las piernas solo se balancean hacia delante, estás usando los flexores de cadera, no el abdomen.", "Cable crunch": "Crunch en polea", "Upper abs": "Abdominales superiores", "Kneel, rope beside your ears, hips locked. Crunch the ribs toward the hips and let the spine round. If the hips move, it is a lat pulldown.": "De rodillas, cuerda junto a las orejas, caderas fijas. Lleva las costillas hacia la cadera y deja que la columna se redondee. Si la cadera se mueve, es un jalón dorsal.", "Treadmill 15 min, 10–12% incline, 5.5 km/h, hands off the rails": "Cinta 15 min, 10–12% de inclinación, 5,5 km/h, sin agarrarte", "Bike: 8 rounds of 30 s hard / 60 s easy. Hard means you could not talk": "Bici: 8 rondas de 30 s fuerte / 60 s suave. Fuerte significa que no podrías hablar", "Bike: 10 rounds of 30 s hard / 60 s easy": "Bici: 10 rondas de 30 s fuerte / 60 s suave", "Pull + Hamstrings": "Tirón + Isquios", "Pull-up or lat pulldown": "Dominadas o jalón al pecho", "Lats": "Dorsales", "Biceps": "Bíceps", "Mid back": "Espalda media", "Chest up, pull the elbows down and back toward the ribs rather than thinking hands-to-bar. Full stretch at the top of every rep. Lat width is what creates the V-taper.": "Pecho arriba, lleva los codos abajo y atrás hacia las costillas en vez de pensar en manos a la barra. Estiramiento completo arriba en cada repetición. La anchura dorsal es lo que crea la forma de V.", "Barbell or chest-supported row": "Remo con barra o con apoyo de pecho", "Rear delts": "Deltoide posterior", "Torso around 45°, pull to the belly button, hold a beat. If your lower back is jerking the weight, drop the load.": "Torso a unos 45°, tira hacia el ombligo, aguanta un instante. Si la lumbar tira del peso a tirones, baja la carga.", "Seated cable row": "Remo sentado en polea", "Neutral spine, do not lean back past vertical. Squeeze the shoulder blades together for a full second before letting the weight travel forward.": "Columna neutra, no te eches atrás más allá de la vertical. Junta las escápulas un segundo entero antes de dejar que el peso vuelva.", "Barbell hip thrust": "Hip thrust con barra", "Hamstrings": "Isquios", "Shoulder blades on the bench, chin tucked. Drive through the heels until hips are level with knees and shoulders, then squeeze hard. Use a pad or it will hurt.": "Escápulas en el banco, barbilla recogida. Empuja con los talones hasta que la cadera quede al nivel de rodillas y hombros, y aprieta fuerte. Usa una almohadilla o dolerá.", "Lying leg curl": "Curl femoral tumbado", "Hips pressed into the pad so they cannot lift. Curl fast, lower over 3 seconds. Pointed toes shift more work onto the hamstrings.": "Caderas pegadas al banco para que no se levanten. Sube rápido, baja en 3 segundos. Con los pies en punta trabajan más los isquios.", "Seated calf raise — volume": "Elevación de talones sentado — volumen", "Soleus": "Sóleo", "Bent knee targets the soleus underneath, which pushes the whole calf outward and adds width. Two-second pause at the bottom stretch, full squeeze at the top. It should burn badly.": "Con la rodilla doblada trabaja el sóleo, debajo, que empuja todo el gemelo hacia fuera y añade anchura. Pausa de dos segundos abajo, contracción completa arriba. Debe quemar mucho.", "Face pull": "Face pull", "Rotator cuff": "Manguito rotador", "Traps": "Trapecios", "Rope at eye height. Pull toward the forehead, rotate so knuckles finish facing backward. This one is for shoulder health — light and high-rep.": "Cuerda a la altura de los ojos. Tira hacia la frente y rota para que los nudillos acaben mirando atrás. Este es para la salud del hombro — ligero y de muchas repeticiones.", "Dumbbell curl": "Curl con mancuernas", "Elbows pinned to the ribs, zero swing. Turn the pinky up at the top for the full contraction.": "Codos pegados a las costillas, cero balanceo. Gira el meñique hacia arriba al final para la contracción completa.", "Hammer curl": "Curl martillo", "Brachialis": "Braquial", "Forearms": "Antebrazos", "Neutral grip, thumbs up throughout. Hits the brachialis under the biceps, which pushes the biceps up and thickens the arm from the side.": "Agarre neutro, pulgares arriba todo el rato. Trabaja el braquial bajo el bíceps, que lo empuja hacia arriba y engrosa el brazo visto de lado.", "Weighted decline sit-up": "Abdominales en banco declinado con peso", "Plate on the chest. Roll up one vertebra at a time rather than snapping up, and lower under control — do not drop back.": "Disco en el pecho. Sube vértebra a vértebra en vez de de golpe, y baja con control — no te dejes caer.", "Plank": "Plancha", "Deep core": "Core profundo", "Obliques": "Oblicuos", "Ribs down, glutes squeezed, one straight line head to heels. The moment the lower back sags, the set is over.": "Costillas abajo, glúteos apretados, una línea recta de la cabeza a los talones. En cuanto la lumbar se hunde, la serie ha terminado.", "Rower 15 min steady, 22–24 strokes per minute, conversational": "Remo 15 min constante, 22–24 paladas por minuto, a ritmo de conversación", "Rower 12 min: 40 s hard / 80 s easy": "Remo 12 min: 40 s fuerte / 80 s suave", "Rower 15 min: 40 s hard / 80 s easy": "Remo 15 min: 40 s fuerte / 80 s suave", "Legs — heavy": "Pierna — pesado", "Back squat": "Sentadilla con barra", "Core": "Core", "Bar on the rear delts, brace hard before unracking. Sit down and back, break parallel if mobility allows, knees tracking over the toes. Depth builds legs — half squats do not.": "Barra sobre el deltoide posterior, aprieta fuerte el core antes de sacarla. Siéntate hacia abajo y atrás, rompe el paralelo si la movilidad lo permite, rodillas siguiendo la punta del pie. La profundidad construye pierna — media sentadilla, media pierna.", "Romanian deadlift": "Peso muerto rumano", "Lower back": "Lumbar", "Soft knees, bar dragging close to the legs, hips pushed back until you feel a real hamstring stretch. Flat back throughout. Stop when the stretch runs out, not when the bar hits the floor.": "Rodillas blandas, la barra rozando las piernas, cadera atrás hasta notar un estiramiento real en los isquios. Espalda plana todo el rato. Para cuando se acabe el estiramiento, no cuando la barra toque el suelo.", "Leg press": "Prensa de piernas", "Feet mid-platform, shoulder-width. Lower until the hips start to tuck under, no further. Never lock the knees at the top.": "Pies a media plataforma, a la anchura de los hombros. Baja hasta que la cadera empiece a despegarse, no más. Nunca bloquees las rodillas arriba.", "Walking lunge": "Zancadas caminando", "Long stride, upright torso, back knee brushing the floor. Drive through the front heel. Add dumbbells once bodyweight feels easy.": "Paso largo, torso erguido, la rodilla trasera rozando el suelo. Empuja con el talón delantero. Añade mancuernas cuando el peso corporal se quede corto.", "Squeeze a full second at the top, lower over 2–3 seconds. The slow negative is the growth stimulus.": "Aprieta un segundo entero arriba, baja en 2–3 segundos. La negativa lenta es el estímulo de crecimiento.", "Standing calf raise": "Elevación de talones de pie", "Full stretch at the bottom, two-second pause at the top. Straight knee targets the gastrocnemius — the part that gives calves their shape.": "Estiramiento completo abajo, pausa de dos segundos arriba. Con la rodilla recta trabaja el gastrocnemio — la parte que da forma al gemelo.", "Seated calf raise": "Elevación de talones sentado", "Bent knee shifts work to the soleus, which adds width to the lower leg. Same rule: pause and squeeze at the top.": "Con la rodilla doblada el trabajo pasa al sóleo, que añade anchura a la pantorrilla. Misma regla: pausa y aprieta arriba.", "Ab wheel rollout": "Rueda abdominal", "Start from the knees. Tuck the pelvis, keep ribs down. Roll out only as far as you can without the lower back arching, then pull back with the abs.": "Empieza de rodillas. Recoge la pelvis, costillas abajo. Avanza solo hasta donde puedas sin que la lumbar se arquee, y vuelve tirando con el abdomen.", "Hanging leg raise": "Elevación de piernas colgado", "Legs straight if flexibility allows, bent if not. Curl the pelvis up at the top, control the descent, no swinging.": "Piernas rectas si la flexibilidad lo permite, dobladas si no. Enrolla la pelvis arriba, controla la bajada, sin balanceo.", "10 min easy walk to flush the legs": "10 min de paseo suave para soltar las piernas", "Sled push 10 × 20 m, or stair climber 10 min at a pace you can hold": "Trineo 10 × 20 m, o escaladora 10 min a un ritmo que aguantes", "Sled push 12 × 20 m, or stair climber 12 min": "Trineo 12 × 20 m, o escaladora 12 min", "Recovery + core": "Recuperación + core", "Easy movement 20–30 min": "Movimiento suave 20–30 min", "Aerobic base": "Base aeróbica", "Zone 2 — you should be able to hold a conversation throughout. This is recovery and fat loss, not a workout. Do not turn it into one.": "Zona 2 — deberías poder mantener una conversación todo el rato. Esto es recuperación y pérdida de grasa, no un entrenamiento. No lo conviertas en uno.", "Hollow hold": "Hollow hold", "Lower back pressed flat into the floor, arms overhead, legs extended, ribs pulled down. If the back lifts, bend the knees to shorten the lever.": "Lumbar pegada al suelo, brazos por encima de la cabeza, piernas extendidas, costillas abajo. Si la espalda se levanta, dobla las rodillas para acortar la palanca.", "Reverse crunch": "Crunch invertido", "Lift the hips off the floor toward the ceiling, not just the knees toward the chest. A small range done properly beats a big sloppy one.": "Levanta la cadera del suelo hacia el techo, no solo las rodillas hacia el pecho. Un rango corto bien hecho vale más que uno grande y sucio.", "Side plank": "Plancha lateral", "Feet stacked, hips pushed high, body in one line. Do not let the hips rotate forward or drift back.": "Pies apilados, cadera alta, cuerpo en una línea. No dejes que la cadera rote hacia delante ni se vaya atrás.", "Dead bug": "Dead bug", "Lower back glued to the floor throughout. Extend opposite arm and leg slowly, breathing out on the extension. Slow beats fast.": "Lumbar pegada al suelo todo el rato. Extiende brazo y pierna contrarios despacio, soltando el aire al extender. Lento gana a rápido.", "Return — full body": "Vuelta — cuerpo completo", "Light. Two warm-up sets with the bar, then three working sets at about 60% of your last logged weight. Full depth, controlled. The goal today is to remind the pattern, not to test it.": "Ligero. Dos series de calentamiento con la barra, luego tres series de trabajo al 60% de tu último peso registrado. Profundidad completa, controlado. Hoy el objetivo es recordar el patrón, no ponerlo a prueba.", "Around 60% of your last bench. Pause briefly on the chest. Leave three reps in the tank on every set — if you could not do three more, it is too heavy for a return day.": "Alrededor del 60% de tu último press. Pausa breve en el pecho. Deja tres repeticiones en la recámara en cada serie — si no podrías hacer tres más, es demasiado para un día de vuelta.", "Moderate weight, full squeeze at the top. Your back loses tightness fastest during a break; this wakes it up.": "Peso moderado, contracción completa arriba. La espalda es lo que antes pierde tensión en un parón; esto la despierta.", "Light and slow. The hamstrings will be the sorest thing tomorrow if you push this, so do not. Two sets, stop well short of a real stretch limit.": "Ligero y lento. Los isquios serán lo más dolorido mañana si fuerzas esto, así que no lo hagas. Dos series, para bastante antes del límite del estiramiento.", "Dumbbells you could press for fifteen. Shoulders are the joint most likely to complain after time off — keep it clean.": "Mancuernas que podrías empujar quince veces. El hombro es la articulación que más protesta tras un parón — hazlo limpio.", "Light. Three-second lowering.": "Ligero. Bajada de tres segundos.", "Moderate, full range, two-second pause at the top. Calves recover fast — these can be close to normal.": "Moderado, rango completo, pausa de dos segundos arriba. Los gemelos se recuperan rápido — estos pueden ir casi como siempre.", "Ribs down, glutes squeezed. If you shake, that is fine — it is day one.": "Costillas abajo, glúteos apretados. Si tiemblas, no pasa nada — es el primer día.", "Hanging knee raise": "Elevación de rodillas colgado", "Bodyweight only today.": "Solo peso corporal hoy.", "10 min easy walk": "10 min de paseo suave", "5 min bike or rower": "5 min de bici o remo", "Easy enough to talk. The job is a light sweat, nothing more.": "Lo bastante suave para hablar. El objetivo es un sudor ligero, nada más.", "Arm circles": "Círculos de brazos", "15 small forward, 15 small backward, then 10 big each way. Shoulders only, no shrugging.": "15 pequeños hacia delante, 15 hacia atrás, luego 10 grandes en cada sentido. Solo hombros, sin encoger.", "Band pull-apart": "Aperturas con banda", "20 reps, band at chest height, arms straight. Squeeze the shoulder blades at the end of each rep.": "20 repeticiones, banda a la altura del pecho, brazos rectos. Junta las escápulas al final de cada una.", "Scapular push-up": "Flexión escapular", "10 reps in a push-up position. Arms stay locked — only the shoulder blades move, together then apart.": "10 repeticiones en posición de flexión. Brazos bloqueados — solo se mueven las escápulas, juntas y separadas.", "Empty bar bench": "Press con barra vacía", "15 reps with the bar, same bar path you will use loaded. Pause on the chest for the last 5.": "15 repeticiones con la barra, mismo recorrido que usarás con carga. Pausa en el pecho en las últimas 5.", "Bodyweight squat": "Sentadilla sin peso", "10 slow reps, heels down, to full depth. Split squats come later and they will not forgive cold hips.": "10 repeticiones lentas, talones en el suelo, profundidad completa. Las búlgaras vienen después y no perdonan una cadera fría.", "Easy pace. Rower if there is one — it warms the back you are about to train.": "Ritmo suave. Remo si lo hay — calienta la espalda que vas a entrenar.", "Dead hang": "Colgarse de la barra", "30 s from the pull-up bar, shoulders relaxed. Decompresses the spine and wakes the grip.": "30 s colgado de la barra de dominadas, hombros relajados. Descomprime la columna y despierta el agarre.", "20 reps, straight arms, squeeze at the end.": "20 repeticiones, brazos rectos, aprieta al final.", "Scapular pull-up": "Dominada escapular", "10 reps hanging: pull the shoulder blades down and together without bending the elbows. This is the first inch of every pull-up.": "10 repeticiones colgado: lleva las escápulas abajo y juntas sin doblar los codos. Es el primer centímetro de cada dominada.", "Cat-cow": "Gato-vaca", "10 slow reps on all fours, moving one vertebra at a time.": "10 repeticiones lentas a cuatro patas, moviendo vértebra a vértebra.", "Glute bridge": "Puente de glúteo", "15 reps, 2 s squeeze at the top. Primes the hip thrusts so the first working set is not the warm-up.": "15 repeticiones, 2 s apretando arriba. Prepara los hip thrust para que la primera serie de trabajo no sea el calentamiento.", "5 min bike": "5 min de bici", "Easy pace. Do not skip this one — cold knees under a squat bar is how the plan ends.": "Ritmo suave. No te saltes este — rodillas frías bajo una barra de sentadilla es como se acaba el plan.", "Leg swings": "Balanceos de pierna", "10 per leg forward and back, then 10 per leg side to side. Hold something, stay tall.": "10 por pierna adelante y atrás, luego 10 por pierna de lado a lado. Agárrate a algo, mantente erguido.", "15 reps, each one a little deeper than the last. Knees out, chest up.": "15 repeticiones, cada una un poco más profunda que la anterior. Rodillas afuera, pecho arriba.", "10 per leg, no weight, back knee kissing the floor.": "10 por pierna, sin peso, la rodilla trasera rozando el suelo.", "Empty bar squat": "Sentadilla con barra vacía", "10 reps with the bar, then two ramp-up sets: about 50% × 5 and 75% × 3 before your first working set.": "10 repeticiones con la barra, luego dos series de aproximación: unas 50% × 5 y 75% × 3 antes de la primera serie de trabajo.", "Bodyweight calf raise": "Elevación de talones sin peso", "20 reps off a step, full stretch at the bottom, pause at the top.": "20 repeticiones en un escalón, estiramiento completo abajo, pausa arriba.", "8 min bike or rower": "8 min de bici o remo", "Longer than usual — you have been away and everything is stiff.": "Más largo de lo normal — has estado fuera y todo está rígido.", "10 slow reps.": "10 repeticiones lentas.", "10 per leg each direction.": "10 por pierna en cada sentido.", "20 reps.": "20 repeticiones.", "15 reps, going deeper each rep.": "15 repeticiones, cada vez más profundo.", "10 reps, then one ramp-up set at 50%.": "10 repeticiones, luego una serie de aproximación al 50%.", "15 reps.": "15 repeticiones.", "Hip flexor stretch": "Estiramiento de flexores de cadera", "45 s per side, back knee down, squeeze the glute of the kneeling leg. Counters the desk.": "45 s por lado, rodilla trasera en el suelo, aprieta el glúteo de la pierna de atrás. Deshace la silla.", "Thoracic rotation": "Rotación torácica", "10 per side on all fours, hand behind head, elbow to the ceiling.": "10 por lado a cuatro patas, mano tras la cabeza, codo hacia el techo.", "Protein hit": "Proteína cumplida", "175 g. Four palm-sized portions of meat, fish or eggs plus two shakes gets you there. This is the one number that never moves.": "175 g. Cuatro porciones del tamaño de la palma de carne, pescado o huevos más dos batidos te llevan ahí. Es el único número que nunca se mueve.", "Calories logged": "Calorías registradas", "2,450 today. Log everything — the oil in the pan, the bites while cooking, the handful of nuts.": "2.450 hoy. Registra todo — el aceite de la sartén, los bocados mientras cocinas, el puñado de frutos secos.", "2,050 today. Log everything — the oil in the pan, the bites while cooking, the handful of nuts.": "2.050 hoy. Registra todo — el aceite de la sartén, los bocados mientras cocinas, el puñado de frutos secos.", "3 L water": "3 L de agua", "A 1 L bottle emptied three times. First one gone before lunch.": "Una botella de 1 L vaciada tres veces. La primera, antes de comer.", "Steps target": "Objetivo de pasos", "8,000 steps. Walk home from the station, take the stairs, one call on foot. Rest days are where this matters most.": "8.000 pasos. Vuelve andando desde la estación, sube escaleras, una llamada caminando. Los días de descanso es donde más cuenta.", "10,000 steps. Walk home from the station, take the stairs, one call on foot. Rest days are where this matters most.": "10.000 pasos. Vuelve andando desde la estación, sube escaleras, una llamada caminando. Los días de descanso es donde más cuenta.", "12,000 steps. Walk home from the station, take the stairs, one call on foot. Rest days are where this matters most.": "12.000 pasos. Vuelve andando desde la estación, sube escaleras, una llamada caminando. Los días de descanso es donde más cuenta.", "Abs done": "Abdomen hecho", "Covered in tonight’s session — the two ab moves at the end of the list. Do not skip them because the lifts are finished.": "Cubierto en la sesión de esta noche — los dos ejercicios de abdomen al final de la lista. No te los saltes porque los levantamientos ya estén hechos.", "10 min at home: hollow hold 3 × 30 s, reverse crunch 3 × 15, side plank 3 × 30 s each side, dead bug 3 × 10 each side. They are in the Session card below with cues.": "10 min en casa: hollow hold 3 × 30 s, crunch invertido 3 × 15, plancha lateral 3 × 30 s por lado, dead bug 3 × 10 por lado. Están en la tarjeta de Sesión más abajo, con indicaciones.", "7–8 h sleep": "7–8 h de sueño", "Lights out 23:30. Phone charging outside the bedroom. Sleep is where the muscle is actually kept.": "Luces fuera a las 23:30. El móvil cargando fuera del dormitorio. Dormir es donde se conserva el músculo.", "Lights out 22:45. Phone charging outside the bedroom. Sleep is where the muscle is actually kept.": "Luces fuera a las 22:45. El móvil cargando fuera del dormitorio. Dormir es donde se conserva el músculo.", "Zero liquid calories": "Cero calorías líquidas", "Water, black coffee, tea. No juice, no sugared coffee, no beer. Through week 12 — then we talk.": "Agua, café solo, té. Sin zumo, sin café con azúcar, sin cerveza. Hasta la semana 12 — luego hablamos.", "70 g oats in milk, 1 scoop whey, banana, 15 g peanut butter": "70 g de avena con leche, 1 cacito de whey, plátano, 15 g de crema de cacahuete", "180 g chicken breast, 150 g rice, peppers, kimchi": "180 g de pechuga de pollo, 150 g de arroz, pimientos, kimchi", "180 g lean beef, 150 g potatoes, spinach — straight after the gym": "180 g de ternera magra, 150 g de patata, espinacas — justo después del gimnasio", "4-egg omelette, spinach, 2 slices wholegrain toast": "Tortilla de 4 huevos, espinacas, 2 tostadas integrales", "180 g ground chicken, 150 g rice, cabbage, ginger + soy": "180 g de pollo picado, 150 g de arroz, col, jengibre + soja", "200 g cod, 150 g rice, broccoli, sesame — straight after the gym": "200 g de bacalao, 150 g de arroz, brócoli, sésamo — justo después del gimnasio", "70 g oats in milk, 1 scoop whey, banana, 20 g walnuts": "70 g de avena con leche, 1 cacito de whey, plátano, 20 g de nueces", "180 g lean beef, 150 g rice, onion + peppers": "180 g de ternera magra, 150 g de arroz, cebolla + pimientos", "200 g roast chicken, 180 g potatoes, roasted vegetables — straight after the gym": "200 g de pollo asado, 180 g de patata, verduras asadas — justo después del gimnasio", "3 eggs in tomato + pepper sauce, 1 slice wholegrain": "3 huevos en salsa de tomate y pimiento, 1 tostada integral", "150 g salmon, 120 g rice, edamame, cucumber": "150 g de salmón, 120 g de arroz, edamame, pepino", "Free meal — under 800 kcal, protein in it, no alcohol": "Comida libre — menos de 800 kcal, con proteína, sin alcohol", "3 eggs + 2 whites, 1 slice wholegrain toast, ½ avocado": "3 huevos + 2 claras, 1 tostada integral, ½ aguacate", "180 g chicken breast, big salad, 100 g chickpeas, olive oil + lemon": "180 g de pechuga de pollo, ensalada grande, 100 g de garbanzos, aceite de oliva + limón", "170 g salmon, broccoli + mushrooms, 120 g sweet potato": "170 g de salmón, brócoli + champiñones, 120 g de boniato", "250 g Greek yogurt, 30 g granola, blueberries": "250 g de yogur griego, 30 g de granola, arándanos", "2 tins tuna, 1 slice wholegrain, cucumber + tomato salad": "2 latas de atún, 1 tostada integral, ensalada de pepino y tomate", "200 g chicken thigh (skin off), roasted cauliflower, 100 g quinoa": "200 g de contramuslo de pollo (sin piel), coliflor asada, 100 g de quinoa", "Smoothie: 1 scoop whey, 250 ml milk, blueberries, spinach, 15 g oats": "Batido: 1 cacito de whey, 250 ml de leche, arándanos, espinacas, 15 g de avena", "Leftover chicken 180 g, big salad, 100 g lentils": "180 g de pollo de ayer, ensalada grande, 100 g de lentejas", "200 g turkey or chicken meatballs, courgette noodles, tomato sauce": "200 g de albóndigas de pavo o pollo, espaguetis de calabacín, salsa de tomate", "200 g Greek yogurt + 10 g almonds": "200 g de yogur griego + 10 g de almendras", "Apple + 3 rice cakes with honey — fuel for the session": "Manzana + 3 tortitas de arroz con miel — combustible para la sesión", "150 g cottage cheese, then lights out": "150 g de queso cottage, y a dormir", "1 scoop whey in water + apple": "1 cacito de whey en agua + manzana", "2 boiled eggs, or 150 g edamame": "2 huevos cocidos, o 150 g de edamame", "Casein or whey in water": "Caseína o whey en agua", "Breakfast": "Desayuno", "Mid-morning": "Media mañana", "Lunch": "Comida", "Mid-afternoon": "Media tarde", "Dinner": "Cena", "Evening": "Noche", "Back": "Espalda", "Shoulders": "Hombros", "Arms": "Brazos", "Hams / Glutes": "Isquios / Glúteos", "Calves": "Gemelos", "Conditioning": "Cardio", "Chest thickness and the line down the middle of the pecs. The strength lift for the upper body — when this goes up, everything pressing goes up.": "Grosor de pecho y la línea central entre los pectorales. El levantamiento de fuerza del tren superior — cuando sube, sube todo lo que empuja.", "Upper chest, the shelf under the collarbones. Without it a chest looks bottom-heavy.": "Pecho superior, la repisa bajo las clavículas. Sin él, un pecho parece cargado hacia abajo.", "Front and side delts — the cap that makes shoulders look wider than the waist.": "Deltoide anterior y lateral — la cúpula que hace que los hombros parezcan más anchos que la cintura.", "Side delts only. The single biggest lever on the V-taper; narrow waist plus capped shoulders is the whole look.": "Solo deltoide lateral. La palanca más grande de la forma de V; cintura estrecha más hombros redondeados es todo el look.", "Quads and glutes one leg at a time. Fixes the size difference between legs and builds the teardrop above the knee.": "Cuádriceps y glúteo, una pierna cada vez. Corrige la diferencia entre piernas y construye la lágrima sobre la rodilla.", "Quad isolation, especially the teardrop. Where quad definition comes from once fat is off.": "Aislamiento de cuádriceps, sobre todo la lágrima. De aquí sale la definición cuando la grasa se va.", "Gastrocnemius — the diamond shape of the calf. Needs heavy load and a full stretch.": "Gastrocnemio — la forma de diamante del gemelo. Necesita carga pesada y estiramiento completo.", "Soleus, under the gastroc. Pushes the whole calf outward and adds width from the side.": "Sóleo, bajo el gastrocnemio. Empuja todo el gemelo hacia fuera y añade anchura de lado.", "Lateral head of the triceps — the horseshoe on the outside of the arm. Triceps are two-thirds of arm size.": "Cabeza lateral del tríceps — la herradura por fuera del brazo. El tríceps es dos tercios del tamaño del brazo.", "Lower abs and the deep core. The bottom two of the six-pack, the last to show.": "Abdominales inferiores y core profundo. Los dos de abajo del six-pack, los últimos en aparecer.", "Lower abs under more load than knee raises. Builds the thickness that shows through at 11%.": "Abdominales inferiores con más carga que las elevaciones de rodilla. Construye el grosor que se nota al 11%.", "Upper abs with weight. Loaded abs grow thicker and show through earlier than high-rep bodyweight work.": "Abdominales superiores con peso. El abdomen cargado se hace más grueso y se marca antes que el trabajo sin peso de muchas repeticiones.", "Lat width — the V. Back width is what makes the waist look small from the front.": "Anchura dorsal — la V. La anchura de espalda es lo que hace que la cintura parezca pequeña de frente.", "Mid-back thickness, rear delts, lats. The back you see from the side and the posture that makes a chest look bigger.": "Grosor de espalda media, deltoide posterior, dorsales. La espalda que se ve de lado y la postura que hace que el pecho parezca más grande.", "Lats and mid-back with constant tension. Detail between the shoulder blades.": "Dorsales y espalda media con tensión constante. Detalle entre las escápulas.", "Glutes, directly. The strongest glute builder there is and it protects the lower back on squats.": "Glúteos, directamente. El mejor constructor de glúteo que existe y protege la lumbar en la sentadilla.", "Hamstring isolation. Hamstrings are half the leg from the side and most people never train them.": "Aislamiento de isquios. Los isquios son la mitad de la pierna vista de lado y casi nadie los entrena.", "Rear delts and rotator cuff. Keeps the shoulders healthy under pressing and rounds out the delt from behind.": "Deltoide posterior y manguito rotador. Mantiene el hombro sano bajo los press y redondea el deltoide por detrás.", "Biceps peak. Turn the pinky up at the top for the full contraction.": "Pico del bíceps. Gira el meñique arriba al final para la contracción completa.", "Brachialis and forearms. The brachialis sits under the biceps and pushes it up — thicker arm from the side.": "Braquial y antebrazos. El braquial está bajo el bíceps y lo empuja hacia arriba — brazo más grueso de lado.", "Upper abs under load through a long range. Builds the top four.": "Abdominales superiores con carga y rango largo. Construye los cuatro de arriba.", "Deep core and the ability to stay rigid under a bar. Does not build visible abs on its own; it builds the base.": "Core profundo y la capacidad de mantenerte rígido bajo una barra. No construye abdomen visible por sí solo; construye la base.", "Quads, glutes, core. The leg builder. Depth is non-negotiable — half squats build half legs.": "Cuádriceps, glúteos, core. El constructor de pierna. La profundidad no se negocia — media sentadilla, media pierna.", "Hamstrings and glutes through a loaded stretch. The hamstring sweep seen from behind.": "Isquios y glúteos en estiramiento con carga. La curva del isquio vista por detrás.", "Quads with the back supported, so the load can go high without the spine limiting it.": "Cuádriceps con la espalda apoyada, así la carga puede subir sin que la columna limite.", "Quads, glutes and balance. Separation between the quad heads.": "Cuádriceps, glúteos y equilibrio. Separación entre las cabezas del cuádriceps.", "Deep core, upper abs, lats. Hardest ab move here — the one that produces thickness.": "Core profundo, abdominales superiores, dorsales. El ejercicio de abdomen más duro de aquí — el que da grosor.", "Recovery and fat loss. Zone 2 — the calories that come off between sessions.": "Recuperación y pérdida de grasa. Zona 2 — las calorías que se van entre sesiones.", "Deep core, the brace the whole six-pack sits on.": "Core profundo, el bloqueo sobre el que se asienta todo el six-pack.", "Lower abs with no equipment. Lift the hips, not the knees.": "Abdominales inferiores sin material. Levanta la cadera, no las rodillas.", "Obliques — the frame around the six-pack. They are what makes a midsection look finished.": "Oblicuos — el marco del six-pack. Son lo que hace que un abdomen parezca terminado.", "Deep core with the spine protected. Teaches the brace you need under a squat bar.": "Core profundo con la columna protegida. Enseña el bloqueo que necesitas bajo una barra de sentadilla.", "Spinal mobility. Warm-up only.": "Movilidad de columna. Solo calentamiento.", "Rear delts and upper back activation. Warm-up only.": "Activación de deltoide posterior y espalda alta. Solo calentamiento.", "Shoulder joint warm-up.": "Calentamiento de la articulación del hombro.", "Grip and spinal decompression. Warm-up only.": "Agarre y descompresión de columna. Solo calentamiento.", "Hip mobility before squatting.": "Movilidad de cadera antes de la sentadilla.", "Warm-up or conditioning.": "Calentamiento o cardio.", "Warm-up or conditioning. Trains the back while it burns.": "Calentamiento o cardio. Entrena la espalda mientras quema.", "Hip flexors — undoes the chair.": "Flexores de cadera — deshace la silla.", "Glute activation before hip thrusts and squats.": "Activación de glúteo antes de hip thrust y sentadilla.", "Shoulder blade control — the first inch of a pull-up and the last inch of a push-up.": "Control escapular — el primer centímetro de una dominada y el último de una flexión.", "Today": "Hoy", "Plan": "Plan", "Body": "Cuerpo", "Food": "Comida", "Save now": "Guardar", "Saving…": "Guardando…", "Saved ✓": "Guardado ✓", "Failed": "Falló", "No storage": "Sin almacenamiento", "saved": "guardado", "queued": "en cola", "saving…": "guardando…", "retrying…": "reintentando…", "not saving": "no guarda", "paused": "pausado", "FAILED": "FALLÓ", "no storage": "sin almacenamiento", "new log": "registro nuevo", "LOG NOT READ": "REGISTRO NO LEÍDO", "LOG WAS LOST": "REGISTRO PERDIDO", "day loaded": "día cargado", "days loaded": "días cargados", "loading…": "cargando…", "Loading your log…": "Cargando tu registro…", "Swipe to change day": "Desliza para cambiar de día", "week": "semana", "Previous day": "Día anterior", "Next day": "Día siguiente", "Warm-up": "Calentamiento", "Off": "No", "On": "Sí", "Non-negotiables": "Innegociables", "Session": "Sesión", "Muscles this week": "Músculos esta semana", "tap a region": "toca una zona", "Muscle load this week": "Carga muscular esta semana", "sets done / programmed": "series hechas / programadas", "Milestones": "Hitos", "Exercise library": "Biblioteca de ejercicios", "what each one builds": "qué construye cada uno", "The 90": "Los 90", "Days left": "Días restantes", "Sessions": "Sesiones", "Streak": "Racha", "Missed": "Fallado", "Rest": "Descanso", "Return": "Vuelta", "Random": "Aleatorio", "Push": "Empuje", "Pull": "Tirón", "Legs": "Pierna", "Recovery": "Recuperación", "Tap any day to open it. Faded means partly done.": "Toca cualquier día para abrirlo. Apagado significa a medias.", "Weigh-in": "Pesaje", "Mon, Wed, Fri — fasted": "Lun, mié, vie — en ayunas", "Weight": "Peso", "Body fat": "Grasa corporal", "Where this is going": "Hacia dónde va esto", "Countdown to abs": "Cuenta atrás para el abdomen", "Coach": "Coach", "Lifts": "Levantamientos", "last 12 sessions": "últimas 12 sesiones", "Copy backup": "Copiar copia de seguridad", "Restore backup": "Restaurar copia", "Test storage": "Probar almacenamiento", "Restart plan from today": "Reiniciar el plan desde hoy", "Erase all 90 days": "Borrar los 90 días", "Tap again — today becomes day 1": "Toca otra vez — hoy pasa a ser el día 1", "Tap again — this cannot be undone": "Toca otra vez — no se puede deshacer", "Paste your backup here": "Pega aquí tu copia de seguridad", "Rest timer": "Temporizador de descanso", "Start": "Iniciar", "Pause": "Pausa", "Restart": "Reiniciar", "Reset": "Reset", "Voice": "Voz", "Muted": "Silencio", "Legs on all three days, calves three times a week, abs daily. Log the weight on every lift — if the numbers are not moving upward, nothing else in here matters.": "Pierna los tres días, gemelos tres veces por semana, abdomen a diario. Registra el peso en cada levantamiento — si los números no suben, nada más de aquí importa.", "Start workout": "Empezar entrenamiento", "Continue workout": "Continuar entrenamiento", "Resume workout": "Retomar entrenamiento", "Start session": "Empezar sesión", "Finish session": "Terminar sesión", "Log again": "Registrar otra", "Clear": "Borrar", "Gym": "Gimnasio", "In the gym": "En el gimnasio", "Session logged": "Sesión registrada", "Planned": "Previsto", "Started": "Empezó", "running": "en marcha", "min": "min", "your average": "tu media", "over": "en", "sessions": "sesiones", "Session type": "Tipo de sesión", "Scheduled for this weekday": "Programado para este día", "Changed from": "Cambiado desde", "— tap it to go back.": "— tócalo para volver.", "One of each pattern, 3 × 10. Tap Random again to shuffle. Tap the scheduled day to go back.": "Uno de cada patrón, 3 × 10. Toca Aleatorio otra vez para barajar. Toca el día programado para volver.", "How to do it": "Cómo se hace", "Watch form": "Ver técnica", "first time": "primera vez", "last": "último", "PB": "RP", "Repeat": "Repetir", "Deload": "Descarga", "Estimate": "Estimación", "Finisher": "Remate", "Week-1 estimate — adjust after your first set.": "Estimación de la semana 1 — ajusta tras la primera serie.", "Repeat this weight until you hit the top of the range on every set.": "Repite este peso hasta llegar al tope del rango en todas las series.", "Short of the range twice — back off 10% and build again.": "Por debajo del rango dos veces — baja un 10% y vuelve a subir.", "Per hand.": "Por mano.", "Reset session": "Reiniciar sesión", "Tap again to clear": "Toca otra vez para borrar", "Reset whole day": "Reiniciar el día entero", "Tap again — also clears food, habits, weigh-in": "Toca otra vez — borra también comida, hábitos y pesaje", "Start this session over — clears every set, logged weight and warm-up tick for this day.": "Empieza esta sesión de cero — borra cada serie, peso registrado y calentamiento de este día.", "30s work": "30 s trabajo", "60s easy": "60 s suave", "Search YouTube for": "Buscar en YouTube", "proper form": "técnica correcta", "Copy link": "Copiar enlace", "Open": "Abrir", "Copied ✓": "Copiado ✓", "Select above and copy": "Selecciona arriba y copia", "steps today": "pasos hoy", "target hit": "objetivo cumplido", "to go": "faltan", "of": "de", "days since you last lifted": "días desde tu último entrenamiento", "Do Return session today": "Hacer sesión de Vuelta hoy", "Or shuffle a full body": "O baraja un cuerpo completo", "Do not pick the rotation back up at full weight — that is how comebacks end in week one. Do a <b>Return</b> session today: full body, 60% loads, nothing to failure. Your next normal session eases in at 85%, then you are back to full numbers.": "No retomes la rotación a peso completo — así acaban las vueltas en la primera semana. Haz hoy una sesión de <b>Vuelta</b>: cuerpo completo, cargas al 60%, nada al fallo. La siguiente sesión normal entra al 85%, y después vuelves a los números completos.", "sessions missed this week": "sesiones falladas esta semana", "Missed:": "Fallado:", "Today is a rest day, so it is the right day to make it up. Do the missed session now and continue the normal rotation from tomorrow.": "Hoy es día de descanso, así que es el día para recuperarla. Haz la sesión fallada ahora y sigue la rotación normal desde mañana.", "today": "hoy", "Do": "Hacer", "Close player": "Cerrar reproductor", "done": "hecho", "Log set": "Registrar serie", "Finish workout": "Terminar entrenamiento", "Next:": "Siguiente:", "‹ Prev": "‹ Anterior", "Next ›": "Siguiente ›", "Holding…": "Aguantando…", "rest": "descanso", "Skip": "Saltar", "Last time": "La última vez", "best": "mejor", "each": "cada", "of_": "de", "Session complete": "Sesión completa", "kg lifted": "kg levantados", "new best": "nuevo récord", "new bests": "nuevos récords", "vs last": "vs último", "Done": "Hecho", "Banked. Protein, water, bed by 23:00 — that is where this session actually gets built.": "En el banco. Proteína, agua, a la cama a las 23:00 — ahí es donde se construye esta sesión.", "Most of it done. Log what is missing or leave it — the next session matters more than this one.": "Casi todo hecho. Registra lo que falte o déjalo — la próxima sesión importa más que esta.", "Short session logged. It still counts. Back on schedule next time.": "Sesión corta registrada. Cuenta igual. La próxima, al horario.", "New best": "Nuevo récord", "Session logged. That is the whole job — nothing else today can undo it.": "Sesión registrada. Ese es todo el trabajo — nada de hoy puede deshacerlo.", "Done. The work is banked and the weight goes up next time.": "Hecho. El trabajo está en el banco y el peso sube la próxima vez.", "Finished. Three of these a week for thirteen weeks is what changes the mirror.": "Terminado. Tres de estas a la semana durante trece semanas es lo que cambia el espejo.", "Last few sets. This is the part everyone shortens — do not.": "Últimas series. Esta es la parte que todo el mundo recorta — tú no.", "You are through the hard part. Finish the accessories properly.": "Ya pasaste lo duro. Termina los accesorios como toca.", "Nearly there. The final sets are the ones that actually drive the adaptation.": "Casi. Las últimas series son las que de verdad provocan la adaptación.", "Already started. Momentum is doing the work now — keep ticking.": "Ya has empezado. Ahora la inercia hace el trabajo — sigue marcando.", "In it. Beat one number from last session and today counts.": "Dentro. Supera un número de la última sesión y hoy cuenta.", "Halfway is not done. Keep the rest periods honest and push on.": "La mitad no es el final. Descansos honestos y sigue.", "Deload week — same weights, fewer sets. Resist the urge to add more. This is what lets weeks 10 to 13 be heavy.": "Semana de descarga — mismos pesos, menos series. Resiste la tentación de añadir. Esto es lo que permite que las semanas 10 a 13 sean pesadas.", "Push day": "Día de empuje", "Pull day": "Día de tirón", "Leg day": "Día de pierna", ". You will not feel like it beforehand and you will not regret it afterwards.": ". Antes no te apetecerá y después no te arrepentirás.", "Ninety minutes. That is the entire ask today.": "Noventa minutos. Eso es todo lo que se pide hoy.", "The session you do not feel like doing is the one that separates week 13 from week 3.": "La sesión que no te apetece es la que separa la semana 13 de la semana 3.", "Start with the warm-up. Deciding whether to train is the hardest set of the day.": "Empieza por el calentamiento. Decidir si entrenas es la serie más dura del día.", "Turn up and do the first exercise. The rest follows on its own.": "Preséntate y haz el primer ejercicio. El resto viene solo.", "days unbroken. Rest days are where the fat actually comes off — hit your steps and protect it.": "días seguidos. Los días de descanso es donde de verdad se va la grasa — cumple los pasos y protégelo.", "Weeks six to nine are where people quit. You are in it. Nothing dramatic today — just steps, protein, and sleep.": "Entre la semana seis y la nueve es donde la gente lo deja. Estás ahí. Nada dramático hoy — pasos, proteína y dormir.", "Rest day. Steps, protein, sleep. The unglamorous three that decide this.": "Día de descanso. Pasos, proteína, sueño. Los tres poco glamurosos que deciden esto.", "No lifting today. That does not mean nothing — walk and eat properly.": "Hoy no se levanta. Eso no significa nada de nada — camina y come bien.", "days left. The ones with no session are still part of the count.": "días restantes. Los que no tienen sesión también cuentan.", "Return day done. You will be sore tomorrow and that is normal. Next session: ease in at 85%, then the plan resumes.": "Día de vuelta hecho. Mañana tendrás agujetas y es normal. Próxima sesión: entra al 85% y luego el plan sigue.", "Return day. Light on purpose. Leave three reps in the tank on everything and walk out feeling like you could have done more — that is the point.": "Día de vuelta. Ligero a propósito. Deja tres repeticiones en la recámara en todo y sal con la sensación de que podrías haber hecho más — de eso se trata.", "Rate of loss": "Ritmo de pérdida", "Calorie call": "Decisión de calorías", "Adjusted targets": "Objetivos ajustados", "Composition": "Composición", "Missed sessions": "Sesiones falladas", "Steps this week": "Pasos esta semana", "needs more data": "faltan datos", "Log at least four weigh-ins to get a read on your rate.": "Registra al menos cuatro pesajes para leer tu ritmo.", "Keep logging — needs about ten days of weigh-ins before the trend is meaningful.": "Sigue registrando — hacen falta unos diez días de pesajes para que la tendencia signifique algo.", "Change nothing.": "No cambies nada.", "On target at": "En objetivo a", "kg/week": "kg/semana", "Training days": "Días de entreno", "rest days": "días de descanso", "Protein stays 175 g.": "La proteína se queda en 175 g.", "Two weigh-ins draw the line. Three a week, fasted, same scale.": "Dos pesajes dibujan la línea. Tres por semana, en ayunas, misma báscula.", "since": "desde", "trend": "tendencia", "Weight over time": "Peso en el tiempo", "since your first weigh-in": "desde tu primer pesaje", "Log weights on your lifts and the trends appear here after the second session.": "Registra pesos en tus levantamientos y las tendencias aparecen aquí tras la segunda sesión.", "flat": "plano", "needs a reading": "falta una lectura", "Log a body-fat reading": "Registra una lectura de grasa corporal", "Enter weight and body fat below and this fills in — including the date you should hit each milestone.": "Introduce peso y grasa corporal abajo y esto se rellena — incluida la fecha en que deberías alcanzar cada hito.", "now": "ahora", "measured": "medido", "planned": "previsto", "Toward a visible six-pack (10%)": "Hacia un six-pack visible (10%)", "reached": "alcanzado", "kg to go": "kg por perder", "weeks": "semanas", "under a week": "menos de una semana", "Top abs appear": "Aparecen los abdominales de arriba", "Four-pack visible": "Four-pack visible", "Six-pack in good light": "Six-pack con buena luz", "Six-pack visible": "Six-pack visible", "Defined at rest": "Definido en reposo", "Upper two show in good light.": "Los dos de arriba se ven con buena luz.", "Clear definition standing relaxed.": "Definición clara de pie, relajado.", "Full set visible, not yet at rest.": "Set completo visible, aún no en reposo.", "Showing most of the time. This is the goal.": "Se ve casi siempre. Este es el objetivo.", "Obliques start to show.": "Empiezan a verse los oblicuos.", "Dates assume the planned 0.45 kg/week. Once you have two weeks of weigh-ins these switch to your measured rate. Scale body-fat readings drift by several points, so trust the direction more than the number.": "Las fechas asumen los 0,45 kg/semana previstos. Con dos semanas de pesajes pasan a tu ritmo medido. Las lecturas de grasa de la báscula bailan varios puntos, así que fíate más de la dirección que del número.", "you are at the start": "estás al principio", "you are at stage": "estás en la fase", "Now": "Ahora", "Top abs": "Abdomen alto", "Four-pack": "Four-pack", "Six-pack": "Six-pack", "Visible": "Visible", "Defined": "Definido", "body fat": "de grasa corporal", "You are here": "Estás aquí", "Reached": "Alcanzado", "at your current rate": "a tu ritmo actual", "kg of fat to go": "kg de grasa por perder", "Stage": "Fase", "Flat midsection. Shoulders and arms read as one line.": "Abdomen plano. Hombros y brazos se leen como una sola línea.", "Upper two abs show in good light. Shoulders start to cap.": "Los dos abdominales de arriba se ven con buena luz. Los hombros empiezan a redondearse.", "Waist clearly narrower than the shoulders. Chest line separates.": "Cintura claramente más estrecha que los hombros. La línea del pecho se separa.", "Full set in good light. Arms look bigger without growing — the fat over them is gone.": "Set completo con buena luz. Los brazos parecen más grandes sin crecer — la grasa de encima se ha ido.", "Six-pack standing relaxed. Obliques. This is the goal.": "Six-pack de pie y relajado. Oblicuos. Este es el objetivo.", "Cut at rest, serratus showing. Past the goal — hold it, do not chase it.": "Marcado en reposo, serrato visible. Más allá del objetivo — mantenlo, no lo persigas.", "A schematic of how the shape changes as fat comes off while lean mass holds — not a photo of you. Dates come from your weigh-in trend and move as you do.": "Un esquema de cómo cambia la forma cuando la grasa baja y la masa magra se mantiene — no es una foto tuya. Las fechas salen de tu tendencia de pesajes y se mueven contigo.", "First session": "Primera sesión", "Three in a week": "Tres en una semana", "10 sessions": "10 sesiones", "First new best": "Primer récord", "7-day streak": "Racha de 7 días", "10 weigh-ins": "10 pesajes", "Halfway": "Mitad del camino", "Deload honoured": "Descarga respetada", "30 sessions": "30 sesiones", "90 days done": "90 días hechos", "Each group has its own colour. It brightens with sets this week against a weekly target — anything still dim on Sunday is what next week should hit first.": "Cada grupo tiene su color. Se ilumina con las series de esta semana frente a un objetivo semanal — lo que siga apagado el domingo es lo primero que debe tocar la semana que viene.", "sets this week": "series esta semana", "Calories": "Calorías", "Protein": "Proteína", "Log": "Registrar", "Logged": "Registrado", "logged": "registrado", "Pre-workout": "Pre-entreno", "kcal": "kcal", "g protein": "g de proteína", "Finish by": "Termina antes de", "Lights out": "Luces fuera", "Copied — paste it somewhere safe.": "Copiado — pégalo en un sitio seguro.", "Backup restored.": "Copia restaurada.", "That is not a valid backup.": "Eso no es una copia válida.", "Paste a backup, then tap Restore again.": "Pega una copia y toca Restaurar otra vez.", "Log erased.": "Registro borrado.", "Day 1 is now": "El día 1 es ahora", "Lift history, PBs and weigh-ins kept.": "Historial, récords y pesajes conservados.", "Language": "Idioma", "Rice bowl: 200 g rice, 3 scrambled eggs, 80 g salmon flakes, miso soup": "Bol de arroz: 200 g de arroz, 3 huevos revueltos, 80 g de salmón desmenuzado, sopa de miso", "2 slices wholegrain toast, 150 g smoked chicken breast, 2 eggs, orange": "2 rebanadas de pan integral, 150 g de pechuga de pollo ahumada, 2 huevos, naranja", "300 g Greek yogurt, 60 g granola, banana, 1 scoop whey": "300 g de yogur griego, 60 g de granola, plátano, 1 medida de proteína", "Protein pancakes: 60 g oats, 2 eggs, 1 scoop whey, blueberries, honey": "Tortitas proteicas: 60 g de avena, 2 huevos, 1 medida de proteína, arándanos, miel", "180 g salmon, 150 g rice, miso soup, cucumber salad": "180 g de salmón, 150 g de arroz, sopa de miso, ensalada de pepino", "200 g pork loin (fat trimmed), 150 g rice, shredded cabbage, ginger sauce": "200 g de lomo de cerdo (sin grasa), 150 g de arroz, col en tiras, salsa de jengibre", "180 g chicken breast, 200 g cooked soba, spinach, soft egg": "180 g de pechuga de pollo, 200 g de soba cocida, espinacas, huevo pasado por agua", "200 g chicken thigh (skin off), 150 g rice, stir-fried vegetables — straight after the gym": "200 g de muslo de pollo (sin piel), 150 g de arroz, verduras salteadas — justo después del gimnasio", "180 g tuna steak or sashimi, 150 g rice, edamame, greens — straight after the gym": "180 g de atún a la plancha o sashimi, 150 g de arroz, edamame, verduras de hoja — justo después del gimnasio", "3-egg omelette with mushrooms + spinach, 2 slices wholegrain toast": "Tortilla de 3 huevos con champiñones + espinacas, 2 rebanadas de pan integral", "200 g cottage cheese, berries, 20 g walnuts, 2 rice cakes": "200 g de requesón, frutos rojos, 20 g de nueces, 2 tortitas de arroz", "100 g smoked salmon, 2 eggs, ½ avocado, tomato": "100 g de salmón ahumado, 2 huevos, ½ aguacate, tomate", "Tofu scramble: 200 g firm tofu, 2 eggs, spinach, 1 slice wholegrain": "Revuelto de tofu: 200 g de tofu firme, 2 huevos, espinacas, 1 rebanada integral", "200 g chicken breast, roasted peppers + courgette, 100 g quinoa": "200 g de pechuga de pollo, pimientos + calabacín asados, 100 g de quinoa", "180 g lean beef strips, big salad, ½ avocado, lemon": "180 g de tiras de ternera magra, ensalada grande, ½ aguacate, limón", "2 packs salad chicken (220 g), 150 g edamame, cucumber + tomato": "2 paquetes de pollo para ensalada (220 g), 150 g de edamame, pepino + tomate", "200 g white fish, steamed vegetables, 130 g rice, ponzu": "200 g de pescado blanco, verduras al vapor, 130 g de arroz, ponzu", "200 g firm tofu + 100 g chicken, stir-fried cabbage + bean sprouts": "200 g de tofu firme + 100 g de pollo, col + brotes de soja salteados", "180 g lean beef steak, asparagus + mushrooms, 100 g potatoes": "180 g de filete de ternera magra, espárragos + champiñones, 100 g de patatas", "Chicken hot pot: 200 g chicken, tofu, cabbage, mushrooms, ponzu": "Olla de pollo: 200 g de pollo, tofu, col, setas, ponzu", "180 g grilled mackerel or salmon, spinach, 80 g rice": "180 g de caballa o salmón a la plancha, espinacas, 80 g de arroz", "200 g pork tenderloin, roasted broccoli + carrots, 120 g sweet potato": "200 g de solomillo de cerdo, brócoli + zanahorias asados, 120 g de boniato", "1 scoop whey in 250 ml milk": "1 medida de proteína en 250 ml de leche", "2 boiled eggs + mandarin": "2 huevos cocidos + mandarina", "Banana + 2 rice cakes with jam — fuel for the session": "Plátano + 2 tortitas de arroz con mermelada — combustible para la sesión", "Onigiri (plain or salmon) + black coffee — fuel for the session": "Onigiri (solo o de salmón) + café solo — combustible para la sesión", "Casein or whey in water + 10 g almonds": "Caseína o suero en agua + 10 g de almendras", "200 g Greek yogurt with cinnamon": "200 g de yogur griego con canela", "250 g Greek yogurt + berries": "250 g de yogur griego + frutos rojos", "Salad chicken (110 g) + banana": "Pollo para ensalada (110 g) + plátano", "150 g cottage cheese + 10 g almonds": "150 g de requesón + 10 g de almendras", "Protein bar: under 180 kcal, 15 g protein or more": "Barrita de proteína: menos de 180 kcal, 15 g de proteína o más", "150 g cottage cheese with cinnamon": "150 g de requesón con canela", "Learn the lifts": "Aprende los movimientos", "Find a weight you can move well for every rep. Stop each set with 3 reps left.": "Busca un peso que muevas bien en cada repetición. Termina cada serie con 3 repeticiones de margen.", "Add load": "Sube la carga", "Same sets as last week. Add weight wherever it felt easy. Stop with 2 reps left.": "Las mismas series que la semana pasada. Sube el peso donde te resultó fácil. Termina con 2 repeticiones de margen.", "One more set": "Una serie más", "An extra set on the first lift of each session.": "Una serie extra en el primer ejercicio de cada sesión.", "Rep test": "Test de repeticiones", "Last set of the first lift: as many clean reps as you can. Write the number down.": "Última serie del primer ejercicio: todas las repeticiones limpias que puedas. Apunta el número.", "Heavier, fewer reps": "Más peso, menos repeticiones", "Build phase: reps drop and the weight goes up. On the accessory lifts, lower every rep over 3 seconds.": "Fase de construcción: bajan las repeticiones y sube el peso. En los accesorios, baja cada repetición en 3 segundos.", "Two extra sets": "Dos series extra", "An extra set on the first two lifts of each session.": "Una serie extra en los dos primeros ejercicios de cada sesión.", "Pause reps": "Repeticiones con pausa", "One-second pause at the hardest point of the first lift, every rep. Same weight will feel heavier.": "Pausa de un segundo en el punto más duro del primer ejercicio, en cada repetición. El mismo peso se sentirá más pesado.", "Peak volume": "Volumen máximo", "Extra set on the first two lifts. Final lift ends with a rest-pause: go to failure, rest 15 seconds, go again.": "Serie extra en los dos primeros ejercicios. El último ejercicio acaba con rest-pause: llega al fallo, descansa 15 segundos y sigue.", "Same weights, about a third fewer sets. Leave the gym feeling you could do it again.": "Los mismos pesos, cerca de un tercio menos de series. Sal del gimnasio sintiendo que podrías repetirlo.", "Sharpen": "Afinar", "Higher reps and 15 seconds less rest on everything that is not a heavy lift.": "Más repeticiones y 15 segundos menos de descanso en todo lo que no sea un ejercicio pesado.", "Drop sets": "Series descendentes", "Last set of every arm, shoulder and calf lift: drop the weight by a third and keep going.": "Última serie de cada ejercicio de brazos, hombros y gemelos: baja el peso un tercio y sigue.", "Density": "Densidad", "Extra set on the first two lifts and on every core move. Rests stay short.": "Serie extra en los dos primeros ejercicios y en cada ejercicio de core. Los descansos siguen cortos.", "Final week": "Semana final", "Rep test again on the first lift. Beat the number from week 4.": "Otro test de repeticiones en el primer ejercicio. Supera el número de la semana 4.", "Test set to the limit, 1 rep left on everything else": "Serie de test al límite, 1 repetición de margen en lo demás", "Stop every set with 1 rep left": "Termina cada serie con 1 repetición de margen", "Stop every set with 2 reps left": "Termina cada serie con 2 repeticiones de margen", "Stop every set with 3 reps left": "Termina cada serie con 3 repeticiones de margen", "Easy: at least 4 reps left in every set": "Fácil: al menos 4 repeticiones de margen en cada serie", "+1 set": "+1 serie", "Last set: max reps": "Última serie: máximo", "3 s down": "3 s al bajar", "Pause 1 s": "Pausa 1 s", "Rest-pause last set": "Rest-pause al final", "Drop set last": "Descendente al final", "Rest −15 s": "Descanso −15 s", "Do not chase them. Pick the rotation back up with": "No intentes recuperarlas. Retoma la rotación con", "today and carry on from there.": "hoy y sigue desde ahí.", "Swipe a row right to tick a set, left to undo. Tap the picture to start there.": "Desliza una fila a la derecha para marcar una serie, a la izquierda para deshacer. Toca la foto para empezar ahí.", "Next": "Siguiente", "Undo": "Deshacer", "Week by week": "Semana a semana", "Same lifts all 13 weeks, so the numbers are comparable. What rises is the work: sets, effort and technique. Bars show how hard each week is.": "Los mismos ejercicios las 13 semanas, para que los números sean comparables. Lo que sube es el trabajo: series, esfuerzo y técnica. Las barras muestran lo dura que es cada semana.", "Foundation": "Base", "Build": "Construcción", "Front": "Frente", "Timer options": "Opciones del temporizador", "Random full body": "Cuerpo completo aleatorio", "Japanese": "Japonés"},
  ja: {"Up next": "次の種目", "Last exercise": "最後の種目", "Finish strong": "最後までやり切る", "All": "一覧", "This session": "今日のセッション", "Session queue": "セッションの順番", "Close": "閉じる", "Height": "身長", "Lean mass": "除脂肪体重", "Push + Quads": "プッシュ＋大腿四頭筋", "Barbell bench press": "バーベルベンチプレス", "Chest": "胸", "Front delts": "三角筋前部", "Triceps": "上腕三頭筋", "Shoulder blades pinned back and down into the bench. Bar to the lower chest, elbows about 45° from the torso — not flared straight out. Drive your feet into the floor.": "肩甲骨を寄せて下げ、ベンチに押しつける。バーは胸の下部へ下ろし、肘は体から約45°。真横に開かない。足で床を強く踏む。", "Incline dumbbell press": "インクラインダンベルプレス", "Upper chest": "胸上部", "Bench at 30°, no steeper, or it becomes a shoulder press. Start at chest level, press up and slightly inward. Do not clank the dumbbells at the top.": "ベンチは30°まで。それ以上起こすとショルダープレスになる。胸の高さから、やや内側へ押し上げる。トップでダンベルをぶつけない。", "Seated dumbbell shoulder press": "シーテッドダンベルショルダープレス", "Side delts": "三角筋中部", "Back flat against the pad. Press from ear height and stop just short of lockout so the delts hold the tension instead of the joints.": "背中をパッドにぴったりつける。耳の高さから押し上げ、肘を伸ばし切る手前で止める。関節ではなく三角筋で負荷を受け続ける。", "Cable lateral raise": "ケーブルラテラルレイズ", "Cable running behind your body, lead with the elbow, stop at shoulder height. Light weight — if you are swinging, it is too heavy. This is the lift that widens your shoulders and narrows your waist by comparison.": "ケーブルは体の後ろを通す。肘から先に上げ、肩の高さで止める。重量は軽く。反動が出るなら重すぎる。肩幅を広げ、ウエストを細く見せる種目。", "Bulgarian split squat": "ブルガリアンスプリットスクワット", "Quads": "大腿四頭筋", "Glutes": "臀筋", "Adductors": "内転筋", "Rear foot on the bench, front foot far enough forward that the shin stays roughly vertical. Drop straight down, drive through the front heel. Brutal, and the single best quad and glute builder in the programme.": "後ろ足をベンチに乗せ、前足はすねがほぼ垂直になる位置まで前へ。真下に沈み、前足のかかとで押し上げる。きついが、このプログラムで四頭筋と臀筋に最も効く種目。", "Leg extension": "レッグエクステンション", "Squeeze hard for a full second at the top, then lower over 2–3 seconds. The slow negative is where the quad growth comes from.": "トップで1秒しっかり絞り、2〜3秒かけて下ろす。ゆっくり下ろす局面が四頭筋を育てる。", "Standing calf raise — heavy": "スタンディングカーフレイズ（高重量）", "Gastrocnemius": "腓腹筋", "Heaviest calf work of the week. Three-second pause at the very bottom with the heel dropped as far as it goes, then drive up and hold two seconds at the top. The loaded stretch is what builds them — bouncing is wasted effort.": "週で最も重いカーフ種目。かかとを限界まで下げた位置で3秒止め、押し上げてトップで2秒キープ。負荷をかけたストレッチが筋肉をつくる。バウンドさせても意味がない。", "Rope triceps pushdown": "ロープトライセプスプッシュダウン", "Elbows locked to your sides the whole set. Spread the rope apart at the bottom, full stretch at the top.": "セット中は肘を体の横に固定。ボトムでロープを左右に開き、トップでしっかり伸ばす。", "Weighted hanging knee raise": "加重ハンギングニーレイズ", "Lower abs": "腹筋下部", "Hip flexors": "腸腰筋", "Dumbbell held between the feet. Curl the pelvis up toward the ribs — if the legs are just swinging forward, you are using hip flexors, not abs.": "ダンベルを両足で挟む。骨盤を肋骨に向かって丸め上げる。脚が前に振れているだけなら、腹筋ではなく腸腰筋を使っている。", "Cable crunch": "ケーブルクランチ", "Upper abs": "腹筋上部", "Kneel, rope beside your ears, hips locked. Crunch the ribs toward the hips and let the spine round. If the hips move, it is a lat pulldown.": "膝立ちでロープを耳の横に構え、腰は固定。肋骨を骨盤に近づけるように背中を丸める。腰が動くならラットプルダウンになっている。", "Treadmill 15 min, 10–12% incline, 5.5 km/h, hands off the rails": "トレッドミル15分、傾斜10〜12%、時速5.5km、手すりは持たない", "Bike: 8 rounds of 30 s hard / 60 s easy. Hard means you could not talk": "バイク：30秒全力／60秒ゆっくり×8本。全力とは会話ができない強度", "Bike: 10 rounds of 30 s hard / 60 s easy": "バイク：30秒全力／60秒ゆっくり×10本", "Pull + Hamstrings": "プル＋ハムストリングス", "Pull-up or lat pulldown": "懸垂またはラットプルダウン", "Lats": "広背筋", "Biceps": "上腕二頭筋", "Mid back": "背中中部", "Chest up, pull the elbows down and back toward the ribs rather than thinking hands-to-bar. Full stretch at the top of every rep. Lat width is what creates the V-taper.": "胸を張り、手をバーに近づけるのではなく、肘を肋骨に向けて下後方へ引く。毎回トップでしっかり伸ばす。広背筋の広がりが逆三角形をつくる。", "Barbell or chest-supported row": "バーベルロウまたはチェストサポートロウ", "Rear delts": "三角筋後部", "Torso around 45°, pull to the belly button, hold a beat. If your lower back is jerking the weight, drop the load.": "上体は約45°。へそに向かって引き、一拍止める。腰の反動で引いているなら重量を下げる。", "Seated cable row": "シーテッドケーブルロウ", "Neutral spine, do not lean back past vertical. Squeeze the shoulder blades together for a full second before letting the weight travel forward.": "背骨はまっすぐ、垂直より後ろに倒さない。肩甲骨を1秒しっかり寄せてから重りを戻す。", "Barbell hip thrust": "バーベルヒップスラスト", "Hamstrings": "ハムストリングス", "Shoulder blades on the bench, chin tucked. Drive through the heels until hips are level with knees and shoulders, then squeeze hard. Use a pad or it will hurt.": "肩甲骨をベンチに乗せ、あごを引く。かかとで押し、腰が膝・肩と同じ高さになるまで上げて強く絞る。パッドを使わないと痛い。", "Lying leg curl": "ライイングレッグカール", "Hips pressed into the pad so they cannot lift. Curl fast, lower over 3 seconds. Pointed toes shift more work onto the hamstrings.": "腰が浮かないようパッドに押しつける。素早く曲げ、3秒かけて下ろす。つま先を伸ばすとハムストリングスにより効く。", "Seated calf raise — volume": "シーテッドカーフレイズ（高回数）", "Soleus": "ヒラメ筋", "Bent knee targets the soleus underneath, which pushes the whole calf outward and adds width. Two-second pause at the bottom stretch, full squeeze at the top. It should burn badly.": "膝を曲げると奥のヒラメ筋に効き、ふくらはぎ全体が外に張り出して太く見える。ボトムのストレッチで2秒止め、トップでしっかり絞る。強く焼ける感覚があるはず。", "Face pull": "フェイスプル", "Rotator cuff": "ローテーターカフ", "Traps": "僧帽筋", "Rope at eye height. Pull toward the forehead, rotate so knuckles finish facing backward. This one is for shoulder health — light and high-rep.": "ロープは目の高さ。額に向かって引き、拳が後ろを向くように回す。肩の健康のための種目。軽めの重量で高回数。", "Dumbbell curl": "ダンベルカール", "Elbows pinned to the ribs, zero swing. Turn the pinky up at the top for the full contraction.": "肘を肋骨に固定し、反動はゼロ。トップで小指を上に向けて完全に収縮させる。", "Hammer curl": "ハンマーカール", "Brachialis": "上腕筋", "Forearms": "前腕", "Neutral grip, thumbs up throughout. Hits the brachialis under the biceps, which pushes the biceps up and thickens the arm from the side.": "手のひらを内側に向け、親指を上にしたまま。二頭筋の下にある上腕筋に効き、二頭筋を押し上げて腕を横から厚く見せる。", "Weighted decline sit-up": "加重デクラインシットアップ", "Plate on the chest. Roll up one vertebra at a time rather than snapping up, and lower under control — do not drop back.": "プレートを胸に抱える。勢いで起きず、背骨をひとつずつ丸めて上がる。下ろすときもコントロールし、落とさない。", "Plank": "プランク", "Deep core": "体幹深層部", "Obliques": "腹斜筋", "Ribs down, glutes squeezed, one straight line head to heels. The moment the lower back sags, the set is over.": "肋骨を下げ、臀筋を締め、頭からかかとまで一直線。腰が落ちた瞬間にそのセットは終了。", "Rower 15 min steady, 22–24 strokes per minute, conversational": "ローイングマシン15分、一定ペース、毎分22〜24ストローク、会話できる強度", "Rower 12 min: 40 s hard / 80 s easy": "ローイングマシン12分：40秒全力／80秒ゆっくり", "Rower 15 min: 40 s hard / 80 s easy": "ローイングマシン15分：40秒全力／80秒ゆっくり", "Legs — heavy": "レッグ（高重量）", "Back squat": "バックスクワット", "Core": "体幹", "Bar on the rear delts, brace hard before unracking. Sit down and back, break parallel if mobility allows, knees tracking over the toes. Depth builds legs — half squats do not.": "バーは三角筋後部に乗せ、ラックから外す前に腹圧をかける。お尻を後ろに引いてしゃがみ、可動域が許せば太ももが水平より下まで。膝はつま先の方向へ。脚をつくるのは深さ。ハーフスクワットでは足りない。", "Romanian deadlift": "ルーマニアンデッドリフト", "Lower back": "腰", "Soft knees, bar dragging close to the legs, hips pushed back until you feel a real hamstring stretch. Flat back throughout. Stop when the stretch runs out, not when the bar hits the floor.": "膝は軽く曲げ、バーを脚に沿わせ、ハムストリングスがしっかり伸びるまでお尻を後ろへ引く。背中は常にまっすぐ。バーが床につくまでではなく、ストレッチの限界で止める。", "Leg press": "レッグプレス", "Feet mid-platform, shoulder-width. Lower until the hips start to tuck under, no further. Never lock the knees at the top.": "足はプレートの中央、肩幅。お尻が丸まり始める手前まで下ろす。トップで膝を伸ばし切らない。", "Walking lunge": "ウォーキングランジ", "Long stride, upright torso, back knee brushing the floor. Drive through the front heel. Add dumbbells once bodyweight feels easy.": "歩幅は大きく、上体は起こし、後ろ膝は床に軽く触れる程度。前足のかかとで押す。自重が楽になったらダンベルを持つ。", "Squeeze a full second at the top, lower over 2–3 seconds. The slow negative is the growth stimulus.": "トップで1秒絞り、2〜3秒かけて下ろす。ゆっくり下ろすことが成長の刺激になる。", "Standing calf raise": "スタンディングカーフレイズ", "Full stretch at the bottom, two-second pause at the top. Straight knee targets the gastrocnemius — the part that gives calves their shape.": "ボトムでしっかり伸ばし、トップで2秒止める。膝を伸ばすと、ふくらはぎの形をつくる腓腹筋に効く。", "Seated calf raise": "シーテッドカーフレイズ", "Bent knee shifts work to the soleus, which adds width to the lower leg. Same rule: pause and squeeze at the top.": "膝を曲げるとヒラメ筋に負荷が移り、下腿に幅が出る。ルールは同じ。トップで止めて絞る。", "Ab wheel rollout": "アブローラー", "Start from the knees. Tuck the pelvis, keep ribs down. Roll out only as far as you can without the lower back arching, then pull back with the abs.": "膝をついて始める。骨盤を後傾させ、肋骨を下げたまま。腰が反らない範囲まで転がし、腹筋で引き戻す。", "Hanging leg raise": "ハンギングレッグレイズ", "Legs straight if flexibility allows, bent if not. Curl the pelvis up at the top, control the descent, no swinging.": "柔軟性があれば脚は伸ばし、なければ曲げてよい。トップで骨盤を丸め上げ、下ろす動作をコントロールする。反動を使わない。", "10 min easy walk to flush the legs": "脚をほぐすための軽いウォーキング10分", "Sled push 10 × 20 m, or stair climber 10 min at a pace you can hold": "スレッドプッシュ20m×10本、またはステアクライマー10分（続けられるペースで）", "Sled push 12 × 20 m, or stair climber 12 min": "スレッドプッシュ20m×12本、またはステアクライマー12分", "Recovery + core": "回復＋体幹", "Easy movement 20–30 min": "軽い運動20〜30分", "Aerobic base": "有酸素の土台", "Zone 2 — you should be able to hold a conversation throughout. This is recovery and fat loss, not a workout. Do not turn it into one.": "ゾーン2。最後まで会話ができる強度。これは回復と脂肪燃焼のためで、トレーニングではない。追い込まないこと。", "Hollow hold": "ホロウホールド", "Lower back pressed flat into the floor, arms overhead, legs extended, ribs pulled down. If the back lifts, bend the knees to shorten the lever.": "腰を床に押しつけ、腕は頭上、脚は伸ばし、肋骨を引き下げる。腰が浮くなら膝を曲げてレバーを短くする。", "Reverse crunch": "リバースクランチ", "Lift the hips off the floor toward the ceiling, not just the knees toward the chest. A small range done properly beats a big sloppy one.": "膝を胸に寄せるだけでなく、お尻を床から天井に向かって持ち上げる。小さな可動域を正確に行うほうが、大きく雑に動くより効く。", "Side plank": "サイドプランク", "Feet stacked, hips pushed high, body in one line. Do not let the hips rotate forward or drift back.": "足を重ね、腰を高く上げ、体を一直線に。腰が前に回ったり後ろに引けたりしないように。", "Dead bug": "デッドバグ", "Lower back glued to the floor throughout. Extend opposite arm and leg slowly, breathing out on the extension. Slow beats fast.": "腰は終始床につけたまま。対角の腕と脚をゆっくり伸ばし、伸ばすときに息を吐く。速さよりゆっくり。", "Return — full body": "リターン（全身）", "Light. Two warm-up sets with the bar, then three working sets at about 60% of your last logged weight. Full depth, controlled. The goal today is to remind the pattern, not to test it.": "軽く。バーだけでウォームアップ2セット、その後、前回記録した重量の約60%で3セット。深く、コントロールして。今日の目的は動きを思い出すことで、試すことではない。", "Around 60% of your last bench. Pause briefly on the chest. Leave three reps in the tank on every set — if you could not do three more, it is too heavy for a return day.": "前回のベンチの約60%。胸の上で軽く止める。毎セット3回分の余力を残す。あと3回できないなら、リターンの日には重すぎる。", "Moderate weight, full squeeze at the top. Your back loses tightness fastest during a break; this wakes it up.": "中程度の重量で、トップでしっかり絞る。休んでいる間に最も早く締まりを失うのが背中。これで目を覚まさせる。", "Light and slow. The hamstrings will be the sorest thing tomorrow if you push this, so do not. Two sets, stop well short of a real stretch limit.": "軽く、ゆっくり。ここで無理をすると明日はハムストリングスが一番筋肉痛になる。2セットだけ、ストレッチの限界よりかなり手前で止める。", "Dumbbells you could press for fifteen. Shoulders are the joint most likely to complain after time off — keep it clean.": "15回押せる重さのダンベルで。休み明けに最も不調が出やすい関節は肩。丁寧に行う。", "Light. Three-second lowering.": "軽く。3秒かけて下ろす。", "Moderate, full range, two-second pause at the top. Calves recover fast — these can be close to normal.": "中程度の重量、全可動域、トップで2秒止める。ふくらはぎは回復が早いので、ほぼ通常どおりでよい。", "Ribs down, glutes squeezed. If you shake, that is fine — it is day one.": "肋骨を下げ、臀筋を締める。震えても問題ない。今日は1日目だ。", "Hanging knee raise": "ハンギングニーレイズ", "Bodyweight only today.": "今日は自重のみ。", "10 min easy walk": "軽いウォーキング10分", "5 min bike or rower": "バイクまたはローイング5分", "Easy enough to talk. The job is a light sweat, nothing more.": "会話ができる楽な強度。軽く汗ばむ程度で十分。", "Arm circles": "アームサークル", "15 small forward, 15 small backward, then 10 big each way. Shoulders only, no shrugging.": "小さく前回し15回、後ろ回し15回、その後大きく各方向10回。動かすのは肩だけ。すくめない。", "Band pull-apart": "バンドプルアパート", "20 reps, band at chest height, arms straight. Squeeze the shoulder blades at the end of each rep.": "20回。バンドは胸の高さ、腕は伸ばしたまま。毎回最後に肩甲骨を寄せる。", "Scapular push-up": "スキャプラプッシュアップ", "10 reps in a push-up position. Arms stay locked — only the shoulder blades move, together then apart.": "腕立ての姿勢で10回。腕は伸ばしたまま、肩甲骨だけを寄せて開く。", "Empty bar bench": "バーのみのベンチプレス", "15 reps with the bar, same bar path you will use loaded. Pause on the chest for the last 5.": "バーだけで15回。重りをつけたときと同じ軌道で。最後の5回は胸の上で止める。", "Bodyweight squat": "自重スクワット", "10 slow reps, heels down, to full depth. Split squats come later and they will not forgive cold hips.": "ゆっくり10回。かかとをつけたまま一番深くまで。このあとスプリットスクワットがある。股関節が冷えたままでは痛い目を見る。", "Easy pace. Rower if there is one — it warms the back you are about to train.": "楽なペースで。ローイングマシンがあればそれを。これから鍛える背中が温まる。", "Dead hang": "デッドハング", "30 s from the pull-up bar, shoulders relaxed. Decompresses the spine and wakes the grip.": "懸垂バーに30秒ぶら下がる。肩は力を抜く。背骨の圧が抜け、握力が目を覚ます。", "20 reps, straight arms, squeeze at the end.": "20回。腕は伸ばし、最後に絞る。", "Scapular pull-up": "スキャプラプルアップ", "10 reps hanging: pull the shoulder blades down and together without bending the elbows. This is the first inch of every pull-up.": "ぶら下がって10回。肘を曲げずに肩甲骨を下げて寄せる。すべての懸垂の最初の数センチの動き。", "Cat-cow": "キャットカウ", "10 slow reps on all fours, moving one vertebra at a time.": "四つん這いでゆっくり10回。背骨をひとつずつ動かす。", "Glute bridge": "グルートブリッジ", "15 reps, 2 s squeeze at the top. Primes the hip thrusts so the first working set is not the warm-up.": "15回、トップで2秒絞る。ヒップスラストの準備。最初の本番セットをウォームアップにしないために。", "5 min bike": "バイク5分", "Easy pace. Do not skip this one — cold knees under a squat bar is how the plan ends.": "楽なペースで。これは飛ばさないこと。冷えた膝でスクワットのバーを担ぐと、この計画はそこで終わる。", "Leg swings": "レッグスイング", "10 per leg forward and back, then 10 per leg side to side. Hold something, stay tall.": "片脚ずつ前後に10回、次に左右に10回。何かにつかまり、背筋を伸ばす。", "15 reps, each one a little deeper than the last. Knees out, chest up.": "15回。毎回少しずつ深く。膝は外へ、胸を張る。", "10 per leg, no weight, back knee kissing the floor.": "片脚10回ずつ、重りなし、後ろ膝は床に軽く触れる程度。", "Empty bar squat": "バーのみのスクワット", "10 reps with the bar, then two ramp-up sets: about 50% × 5 and 75% × 3 before your first working set.": "バーだけで10回、その後ランプアップ2セット：最初の本番セットの前に約50%×5回、75%×3回。", "Bodyweight calf raise": "自重カーフレイズ", "20 reps off a step, full stretch at the bottom, pause at the top.": "段差で20回。ボトムでしっかり伸ばし、トップで止める。", "8 min bike or rower": "バイクまたはローイング8分", "Longer than usual — you have been away and everything is stiff.": "いつもより長めに。休んでいたので全身が固まっている。", "10 slow reps.": "ゆっくり10回。", "10 per leg each direction.": "片脚ずつ各方向10回。", "20 reps.": "20回。", "15 reps, going deeper each rep.": "15回。毎回少しずつ深く。", "10 reps, then one ramp-up set at 50%.": "10回、その後50%でランプアップ1セット。", "15 reps.": "15回。", "Hip flexor stretch": "腸腰筋ストレッチ", "45 s per side, back knee down, squeeze the glute of the kneeling leg. Counters the desk.": "片側45秒。後ろ膝をつき、膝をついた側の臀筋を締める。デスクワークの反対の動き。", "Thoracic rotation": "胸椎ローテーション", "10 per side on all fours, hand behind head, elbow to the ceiling.": "四つん這いで片側10回。手を頭の後ろに置き、肘を天井へ向ける。", "Protein hit": "タンパク質の達成", "175 g. Four palm-sized portions of meat, fish or eggs plus two shakes gets you there. This is the one number that never moves.": "175g。手のひら大の肉・魚・卵を4回分と、プロテイン2杯で届く。この数字だけは絶対に動かさない。", "Calories logged": "カロリーを記録", "2,450 today. Log everything — the oil in the pan, the bites while cooking, the handful of nuts.": "今日は2,450。すべて記録する。フライパンの油、料理中のつまみ食い、ひとつかみのナッツも。", "2,050 today. Log everything — the oil in the pan, the bites while cooking, the handful of nuts.": "今日は2,050。すべて記録する。フライパンの油、料理中のつまみ食い、ひとつかみのナッツも。", "3 L water": "水3リットル", "A 1 L bottle emptied three times. First one gone before lunch.": "1リットルのボトルを3回空にする。1本目は昼食前に飲み切る。", "Steps target": "歩数の目標", "8,000 steps. Walk home from the station, take the stairs, one call on foot. Rest days are where this matters most.": "8,000歩。駅から歩いて帰る、階段を使う、電話を1本歩きながら。休養日こそこれが効く。", "10,000 steps. Walk home from the station, take the stairs, one call on foot. Rest days are where this matters most.": "10,000歩。駅から歩いて帰る、階段を使う、電話を1本歩きながら。休養日こそこれが効く。", "12,000 steps. Walk home from the station, take the stairs, one call on foot. Rest days are where this matters most.": "12,000歩。駅から歩いて帰る、階段を使う、電話を1本歩きながら。休養日こそこれが効く。", "Abs done": "腹筋を完了", "Covered in tonight’s session — the two ab moves at the end of the list. Do not skip them because the lifts are finished.": "今夜のセッションに含まれている。リストの最後の腹筋2種目。メインが終わったからといって飛ばさない。", "10 min at home: hollow hold 3 × 30 s, reverse crunch 3 × 15, side plank 3 × 30 s each side, dead bug 3 × 10 each side. They are in the Session card below with cues.": "自宅で10分：ホロウホールド30秒×3、リバースクランチ15回×3、サイドプランク左右30秒×3、デッドバグ左右10回×3。下のセッションカードにフォームの説明つきで入っている。", "7–8 h sleep": "睡眠7〜8時間", "Lights out 23:30. Phone charging outside the bedroom. Sleep is where the muscle is actually kept.": "23:30消灯。スマホは寝室の外で充電。筋肉が実際に守られるのは睡眠中。", "Lights out 22:45. Phone charging outside the bedroom. Sleep is where the muscle is actually kept.": "22:45消灯。スマホは寝室の外で充電。筋肉が実際に守られるのは睡眠中。", "Zero liquid calories": "飲み物のカロリーはゼロ", "Water, black coffee, tea. No juice, no sugared coffee, no beer. Through week 12 — then we talk.": "水、ブラックコーヒー、お茶。ジュース、砂糖入りコーヒー、ビールはなし。12週目まで続ける。話はそれから。", "70 g oats in milk, 1 scoop whey, banana, 15 g peanut butter": "オートミール70g（牛乳で）、プロテイン1杯、バナナ、ピーナッツバター15g", "180 g chicken breast, 150 g rice, peppers, kimchi": "鶏むね肉180g、ごはん150g、パプリカ、キムチ", "180 g lean beef, 150 g potatoes, spinach — straight after the gym": "牛赤身180g、じゃがいも150g、ほうれん草（ジムの直後に）", "4-egg omelette, spinach, 2 slices wholegrain toast": "卵4個のオムレツ、ほうれん草、全粒粉トースト2枚", "180 g ground chicken, 150 g rice, cabbage, ginger + soy": "鶏ひき肉180g、ごはん150g、キャベツ、しょうが＋しょうゆ", "200 g cod, 150 g rice, broccoli, sesame — straight after the gym": "タラ200g、ごはん150g、ブロッコリー、ごま（ジムの直後に）", "70 g oats in milk, 1 scoop whey, banana, 20 g walnuts": "オートミール70g（牛乳で）、プロテイン1杯、バナナ、くるみ20g", "180 g lean beef, 150 g rice, onion + peppers": "牛赤身180g、ごはん150g、玉ねぎ＋パプリカ", "200 g roast chicken, 180 g potatoes, roasted vegetables — straight after the gym": "ローストチキン200g、じゃがいも180g、焼き野菜（ジムの直後に）", "3 eggs in tomato + pepper sauce, 1 slice wholegrain": "卵3個のトマト＋パプリカ煮、全粒粉パン1枚", "150 g salmon, 120 g rice, edamame, cucumber": "サーモン150g、ごはん120g、枝豆、きゅうり", "Free meal — under 800 kcal, protein in it, no alcohol": "フリーミール（800kcal未満、タンパク質を入れる、アルコールなし）", "3 eggs + 2 whites, 1 slice wholegrain toast, ½ avocado": "全卵3個＋卵白2個、全粒粉トースト1枚、アボカド½個", "180 g chicken breast, big salad, 100 g chickpeas, olive oil + lemon": "鶏むね肉180g、大盛りサラダ、ひよこ豆100g、オリーブオイル＋レモン", "170 g salmon, broccoli + mushrooms, 120 g sweet potato": "サーモン170g、ブロッコリー＋きのこ、さつまいも120g", "250 g Greek yogurt, 30 g granola, blueberries": "ギリシャヨーグルト250g、グラノーラ30g、ブルーベリー", "2 tins tuna, 1 slice wholegrain, cucumber + tomato salad": "ツナ缶2個、全粒粉パン1枚、きゅうり＋トマトのサラダ", "200 g chicken thigh (skin off), roasted cauliflower, 100 g quinoa": "鶏もも肉200g（皮なし）、焼きカリフラワー、キヌア100g", "Smoothie: 1 scoop whey, 250 ml milk, blueberries, spinach, 15 g oats": "スムージー：プロテイン1杯、牛乳250ml、ブルーベリー、ほうれん草、オートミール15g", "Leftover chicken 180 g, big salad, 100 g lentils": "残りの鶏肉180g、大盛りサラダ、レンズ豆100g", "200 g turkey or chicken meatballs, courgette noodles, tomato sauce": "七面鳥または鶏のミートボール200g、ズッキーニヌードル、トマトソース", "200 g Greek yogurt + 10 g almonds": "ギリシャヨーグルト200g＋アーモンド10g", "Apple + 3 rice cakes with honey — fuel for the session": "りんご＋はちみつをかけたライスケーキ3枚（セッションの燃料）", "150 g cottage cheese, then lights out": "カッテージチーズ150g、食べたら消灯", "1 scoop whey in water + apple": "プロテイン1杯（水で）＋りんご", "2 boiled eggs, or 150 g edamame": "ゆで卵2個、または枝豆150g", "Casein or whey in water": "カゼインまたはホエイを水で", "Breakfast": "朝食", "Mid-morning": "午前の間食", "Lunch": "昼食", "Mid-afternoon": "午後の間食", "Dinner": "夕食", "Evening": "夜", "Back": "背中", "Shoulders": "肩", "Arms": "腕", "Hams / Glutes": "ハム／臀筋", "Calves": "ふくらはぎ", "Conditioning": "コンディショニング", "Chest thickness and the line down the middle of the pecs. The strength lift for the upper body — when this goes up, everything pressing goes up.": "胸の厚みと、大胸筋の中央のライン。上半身の筋力種目。これが伸びれば押す種目はすべて伸びる。", "Upper chest, the shelf under the collarbones. Without it a chest looks bottom-heavy.": "胸上部、鎖骨の下の棚。ここがないと胸は下だけ重く見える。", "Front and side delts — the cap that makes shoulders look wider than the waist.": "三角筋の前部と中部。肩をウエストより広く見せる丸み。", "Side delts only. The single biggest lever on the V-taper; narrow waist plus capped shoulders is the whole look.": "三角筋中部だけに効かせる。逆三角形に最も効く要素。細いウエストと丸い肩、それが見た目のすべて。", "Quads and glutes one leg at a time. Fixes the size difference between legs and builds the teardrop above the knee.": "四頭筋と臀筋を片脚ずつ。左右の太さの差を直し、膝の上のティアドロップをつくる。", "Quad isolation, especially the teardrop. Where quad definition comes from once fat is off.": "四頭筋の単関節種目、特にティアドロップ。脂肪が落ちたあとの四頭筋のカットはここから生まれる。", "Gastrocnemius — the diamond shape of the calf. Needs heavy load and a full stretch.": "腓腹筋。ふくらはぎのダイヤモンド形。高重量と完全なストレッチが必要。", "Soleus, under the gastroc. Pushes the whole calf outward and adds width from the side.": "腓腹筋の下にあるヒラメ筋。ふくらはぎ全体を外に押し出し、横から見た幅を増やす。", "Lateral head of the triceps — the horseshoe on the outside of the arm. Triceps are two-thirds of arm size.": "上腕三頭筋の外側頭。腕の外側の馬蹄形。腕の太さの3分の2は三頭筋。", "Lower abs and the deep core. The bottom two of the six-pack, the last to show.": "腹筋下部と体幹深層部。シックスパックの下の2つで、最後に見えてくる部分。", "Lower abs under more load than knee raises. Builds the thickness that shows through at 11%.": "ニーレイズより強い負荷を腹筋下部にかける。体脂肪11%で透けて見える厚みをつくる。", "Upper abs with weight. Loaded abs grow thicker and show through earlier than high-rep bodyweight work.": "重りを使った腹筋上部。負荷をかけた腹筋は厚くなり、自重の高回数より早く見えてくる。", "Lat width — the V. Back width is what makes the waist look small from the front.": "広背筋の広がり、つまりVの字。背中の幅が、正面から見たウエストを細く見せる。", "Mid-back thickness, rear delts, lats. The back you see from the side and the posture that makes a chest look bigger.": "背中中部の厚み、三角筋後部、広背筋。横から見える背中と、胸を大きく見せる姿勢。", "Lats and mid-back with constant tension. Detail between the shoulder blades.": "広背筋と背中中部に負荷をかけ続ける。肩甲骨の間のディテール。", "Glutes, directly. The strongest glute builder there is and it protects the lower back on squats.": "臀筋を直接鍛える。最も強力な臀筋種目で、スクワットで腰を守る。", "Hamstring isolation. Hamstrings are half the leg from the side and most people never train them.": "ハムストリングスの単関節種目。横から見た脚の半分はハムストリングスだが、ほとんどの人が鍛えていない。", "Rear delts and rotator cuff. Keeps the shoulders healthy under pressing and rounds out the delt from behind.": "三角筋後部とローテーターカフ。プレス種目から肩を守り、後ろから見た肩を丸くする。", "Biceps peak. Turn the pinky up at the top for the full contraction.": "二頭筋のピーク。トップで小指を上に向けて完全に収縮させる。", "Brachialis and forearms. The brachialis sits under the biceps and pushes it up — thicker arm from the side.": "上腕筋と前腕。上腕筋は二頭筋の下にあり、押し上げる。横から見た腕が太くなる。", "Upper abs under load through a long range. Builds the top four.": "長い可動域で負荷をかける腹筋上部。上の4つをつくる。", "Deep core and the ability to stay rigid under a bar. Does not build visible abs on its own; it builds the base.": "体幹深層部と、バーの下で体を固める力。これだけでは見える腹筋はつくらないが、土台をつくる。", "Quads, glutes, core. The leg builder. Depth is non-negotiable — half squats build half legs.": "四頭筋、臀筋、体幹。脚をつくる種目。深さは譲れない。ハーフスクワットでは脚も半分しか育たない。", "Hamstrings and glutes through a loaded stretch. The hamstring sweep seen from behind.": "負荷をかけたストレッチでハムストリングスと臀筋を鍛える。後ろから見たハムの丸み。", "Quads with the back supported, so the load can go high without the spine limiting it.": "背中を支えたまま四頭筋を鍛える。背骨に制限されずに高重量を扱える。", "Quads, glutes and balance. Separation between the quad heads.": "四頭筋、臀筋、バランス。四頭筋の各頭の分かれ目。", "Deep core, upper abs, lats. Hardest ab move here — the one that produces thickness.": "体幹深層部、腹筋上部、広背筋。ここで最もきつい腹筋種目で、厚みを生む。", "Recovery and fat loss. Zone 2 — the calories that come off between sessions.": "回復と脂肪燃焼。ゾーン2。セッションの合間に消費するカロリー。", "Deep core, the brace the whole six-pack sits on.": "体幹深層部。シックスパック全体が乗る土台となる腹圧。", "Lower abs with no equipment. Lift the hips, not the knees.": "器具なしで腹筋下部。膝ではなく、お尻を持ち上げる。", "Obliques — the frame around the six-pack. They are what makes a midsection look finished.": "腹斜筋。シックスパックを囲むフレーム。お腹まわりを完成して見せる部分。", "Deep core with the spine protected. Teaches the brace you need under a squat bar.": "背骨を守りながら体幹深層部を鍛える。スクワットのバーの下で必要な腹圧を覚える。", "Spinal mobility. Warm-up only.": "背骨の可動性。ウォームアップ専用。", "Rear delts and upper back activation. Warm-up only.": "三角筋後部と背中上部の活性化。ウォームアップ専用。", "Shoulder joint warm-up.": "肩関節のウォームアップ。", "Grip and spinal decompression. Warm-up only.": "握力と背骨の減圧。ウォームアップ専用。", "Hip mobility before squatting.": "スクワット前の股関節の可動性。", "Warm-up or conditioning.": "ウォームアップまたはコンディショニング。", "Warm-up or conditioning. Trains the back while it burns.": "ウォームアップまたはコンディショニング。脂肪を燃やしながら背中も鍛える。", "Hip flexors — undoes the chair.": "腸腰筋。椅子に座りっぱなしの硬さを戻す。", "Glute activation before hip thrusts and squats.": "ヒップスラストとスクワットの前の臀筋の活性化。", "Shoulder blade control — the first inch of a pull-up and the last inch of a push-up.": "肩甲骨のコントロール。懸垂の最初の数センチと、腕立ての最後の数センチ。", "Today": "今日", "Plan": "プラン", "Body": "ボディ", "Food": "食事", "Save now": "今すぐ保存", "Saving…": "保存中…", "Saved ✓": "保存済み ✓", "Failed": "失敗", "No storage": "保存先なし", "saved": "保存済み", "queued": "待機中", "saving…": "保存中…", "retrying…": "再試行中…", "not saving": "保存していません", "paused": "一時停止", "FAILED": "失敗", "no storage": "保存先なし", "new log": "新しい記録", "LOG NOT READ": "記録を読み込めません", "LOG WAS LOST": "記録が失われました", "day loaded": "日分を読み込み", "days loaded": "日分を読み込み", "loading…": "読み込み中…", "Loading your log…": "記録を読み込み中…", "Swipe to change day": "スワイプで日付を変更", "week": "週", "Previous day": "前の日", "Next day": "次の日", "Warm-up": "ウォームアップ", "Off": "オフ", "On": "オン", "Non-negotiables": "毎日の必須項目", "Session": "セッション", "Muscles this week": "今週の筋肉", "tap a region": "部位をタップ", "Muscle load this week": "今週の部位別ボリューム", "sets done / programmed": "完了セット／予定セット", "Milestones": "マイルストーン", "Exercise library": "種目ライブラリ", "what each one builds": "各種目が何をつくるか", "The 90": "90日間", "Days left": "残り日数", "Sessions": "セッション数", "Streak": "連続日数", "Missed": "未実施", "Rest": "休養", "Return": "リターン", "Random": "ランダム", "Push": "プッシュ", "Pull": "プル", "Legs": "レッグ", "Recovery": "回復", "Tap any day to open it. Faded means partly done.": "日付をタップして開く。薄い色は一部完了。", "Weigh-in": "体重測定", "Mon, Wed, Fri — fasted": "月・水・金、空腹時に", "Weight": "体重", "Body fat": "体脂肪率", "Where this is going": "この先の変化", "Countdown to abs": "腹筋が見えるまで", "Coach": "コーチ", "Lifts": "リフト", "last 12 sessions": "直近12セッション", "Copy backup": "バックアップをコピー", "Restore backup": "バックアップを復元", "Test storage": "保存をテスト", "Restart plan from today": "今日から計画をやり直す", "Erase all 90 days": "90日分をすべて消去", "Tap again — today becomes day 1": "もう一度タップ：今日が1日目になります", "Tap again — this cannot be undone": "もう一度タップ：元に戻せません", "Paste your backup here": "バックアップをここに貼り付け", "Rest timer": "レストタイマー", "Start": "スタート", "Pause": "一時停止", "Restart": "再スタート", "Reset": "リセット", "Voice": "音声", "Muted": "消音", "Legs on all three days, calves three times a week, abs daily. Log the weight on every lift — if the numbers are not moving upward, nothing else in here matters.": "脚は3日とも、ふくらはぎは週3回、腹筋は毎日。すべての種目で重量を記録する。数字が上がっていなければ、ここにある他のことは意味がない。", "Start workout": "ワークアウト開始", "Continue workout": "ワークアウトを続ける", "Resume workout": "ワークアウトを再開", "Start session": "セッション開始", "Finish session": "セッション終了", "Log again": "もう一度記録", "Clear": "クリア", "Gym": "ジム", "In the gym": "ジムにいます", "Session logged": "セッション記録済み", "Planned": "予定", "Started": "開始", "running": "経過", "min": "分", "your average": "あなたの平均", "over": "直近", "sessions": "セッション", "Session type": "セッションの種類", "Scheduled for this weekday": "この曜日の予定", "Changed from": "変更前：", "— tap it to go back.": "（タップで元に戻す）", "One of each pattern, 3 × 10. Tap Random again to shuffle. Tap the scheduled day to go back.": "各パターンから1種目ずつ、3×10。もう一度ランダムをタップで入れ替え。予定の日をタップで元に戻す。", "How to do it": "やり方", "Watch form": "フォームを見る", "first time": "初回", "last": "前回", "PB": "自己ベスト", "Repeat": "維持", "Deload": "ディロード", "Estimate": "目安", "Finisher": "フィニッシャー", "Week-1 estimate — adjust after your first set.": "第1週の目安。最初のセットのあとで調整する。", "Repeat this weight until you hit the top of the range on every set.": "全セットで回数の上限に届くまで、この重量を続ける。", "Short of the range twice — back off 10% and build again.": "2回続けて回数に届かず。10%下げて積み直す。", "Per hand.": "片手あたり。", "Reset session": "セッションをリセット", "Tap again to clear": "もう一度タップでクリア", "Reset whole day": "1日全体をリセット", "Tap again — also clears food, habits, weigh-in": "もう一度タップ：食事、習慣、体重も消えます", "Start this session over — clears every set, logged weight and warm-up tick for this day.": "このセッションをやり直す。この日のセット、記録した重量、ウォームアップのチェックをすべて消します。", "30s work": "30秒動く", "60s easy": "60秒ゆっくり", "Search YouTube for": "YouTubeで検索：", "proper form": "正しいフォーム", "Copy link": "リンクをコピー", "Open": "開く", "Copied ✓": "コピー済み ✓", "Select above and copy": "上を選択してコピー", "steps today": "今日の歩数", "target hit": "目標達成", "to go": "残り", "of": "／", "days since you last lifted": "日、リフトから離れています", "Do Return session today": "今日はリターンセッションを行う", "Or shuffle a full body": "または全身をシャッフル", "Do not pick the rotation back up at full weight — that is how comebacks end in week one. Do a <b>Return</b> session today: full body, 60% loads, nothing to failure. Your next normal session eases in at 85%, then you are back to full numbers.": "いきなり元の重量でローテーションに戻らないこと。復帰が1週目で終わるのはそのせいだ。今日は<b>リターン</b>セッションを行う：全身、重量は60%、限界まで追い込まない。次の通常セッションは85%で入り、その次から元の数字に戻る。", "sessions missed this week": "今週の未実施セッション", "Missed:": "未実施：", "Today is a rest day, so it is the right day to make it up. Do the missed session now and continue the normal rotation from tomorrow.": "今日は休養日なので、取り戻すのに最適な日。未実施のセッションを今行い、明日から通常のローテーションに戻る。", "today": "今日", "Do": "実行：", "Close player": "プレーヤーを閉じる", "done": "完了", "Log set": "セットを記録", "Finish workout": "ワークアウト終了", "Next:": "次：", "‹ Prev": "‹ 前へ", "Next ›": "次へ ›", "Holding…": "キープ中…", "rest": "レスト", "Skip": "スキップ", "Last time": "前回", "best": "ベスト", "each": "片側", "of_": "／", "Session complete": "セッション完了", "kg lifted": "kg挙上", "new best": "自己ベスト更新", "new bests": "自己ベスト更新", "vs last": "前回比", "Done": "完了", "Banked. Protein, water, bed by 23:00 — that is where this session actually gets built.": "積み上がった。タンパク質、水、23時までに就寝。このセッションが実際に体になるのはそこだ。", "Most of it done. Log what is missing or leave it — the next session matters more than this one.": "ほとんど完了。足りない分を記録するか、そのままにする。今回より次のセッションのほうが大事だ。", "Short session logged. It still counts. Back on schedule next time.": "短いセッションを記録。それでも1回は1回。次回は予定どおりに。", "New best": "自己ベスト更新", "Session logged. That is the whole job — nothing else today can undo it.": "セッション記録済み。やるべきことはこれで全部。今日これ以降の何もそれを帳消しにはできない。", "Done. The work is banked and the weight goes up next time.": "完了。積み上がった。次回は重量が上がる。", "Finished. Three of these a week for thirteen weeks is what changes the mirror.": "終了。これを週3回、13週間。鏡の中を変えるのはそれだ。", "Last few sets. This is the part everyone shortens — do not.": "残り数セット。誰もが削るのがここだ。削らない。", "You are through the hard part. Finish the accessories properly.": "きつい部分は越えた。補助種目を丁寧に仕上げる。", "Nearly there. The final sets are the ones that actually drive the adaptation.": "もう少し。最後のセットこそが体を変える。", "Already started. Momentum is doing the work now — keep ticking.": "もう始まっている。あとは勢いが運んでくれる。チェックを続ける。", "In it. Beat one number from last session and today counts.": "乗ってきた。前回の数字をひとつ超えれば、今日は意味のある日になる。", "Halfway is not done. Keep the rest periods honest and push on.": "半分は完了ではない。レスト時間を守って進める。", "Deload week — same weights, fewer sets. Resist the urge to add more. This is what lets weeks 10 to 13 be heavy.": "ディロード週。重量は同じ、セットは少なく。増やしたくなる気持ちを抑える。これが10〜13週目を重くできる理由だ。", "Push day": "プッシュの日", "Pull day": "プルの日", "Leg day": "レッグの日", ". You will not feel like it beforehand and you will not regret it afterwards.": "。始める前は気が乗らないが、終わって後悔することはない。", "Ninety minutes. That is the entire ask today.": "90分。今日求められるのはそれだけだ。", "The session you do not feel like doing is the one that separates week 13 from week 3.": "やりたくない日のセッションが、13週目と3週目を分ける。", "Start with the warm-up. Deciding whether to train is the hardest set of the day.": "ウォームアップから始める。やるかどうか決めるのが、今日いちばんきついセットだ。", "Turn up and do the first exercise. The rest follows on its own.": "行って、最初の種目をやる。あとは自然についてくる。", "days unbroken. Rest days are where the fat actually comes off — hit your steps and protect it.": "日連続。脂肪が実際に落ちるのは休養日。歩数を達成して連続を守る。", "Weeks six to nine are where people quit. You are in it. Nothing dramatic today — just steps, protein, and sleep.": "6〜9週目は多くの人がやめる時期。今そこにいる。今日は特別なことはしない。歩数、タンパク質、睡眠だけ。", "Rest day. Steps, protein, sleep. The unglamorous three that decide this.": "休養日。歩数、タンパク質、睡眠。地味なこの3つが結果を決める。", "No lifting today. That does not mean nothing — walk and eat properly.": "今日はリフトなし。何もしないという意味ではない。歩いて、きちんと食べる。", "days left. The ones with no session are still part of the count.": "日残り。セッションのない日もカウントのうちだ。", "Return day done. You will be sore tomorrow and that is normal. Next session: ease in at 85%, then the plan resumes.": "リターンの日は完了。明日は筋肉痛になるが、それは普通のこと。次のセッションは85%で入り、その後は計画に戻る。", "Return day. Light on purpose. Leave three reps in the tank on everything and walk out feeling like you could have done more — that is the point.": "リターンの日。あえて軽く。すべての種目で3回分の余力を残し、もっとできたと思いながら帰る。それが狙いだ。", "Rate of loss": "減量ペース", "Calorie call": "カロリーの判断", "Adjusted targets": "調整後の目標", "Composition": "体組成", "Missed sessions": "未実施のセッション", "Steps this week": "今週の歩数", "needs more data": "データ不足", "Log at least four weigh-ins to get a read on your rate.": "ペースを読むには体重を4回以上記録する。", "Keep logging — needs about ten days of weigh-ins before the trend is meaningful.": "記録を続ける。傾向が意味を持つまで約10日分の体重が必要。", "Change nothing.": "何も変えない。", "On target at": "目標どおり：", "kg/week": "kg/週", "Training days": "トレーニング日", "rest days": "休養日", "Protein stays 175 g.": "タンパク質は175gのまま。", "Two weigh-ins draw the line. Three a week, fasted, same scale.": "体重を2回記録すると線が引かれる。週3回、空腹時、同じ体重計で。", "since": "開始：", "trend": "傾向", "Weight over time": "体重の推移", "since your first weigh-in": "最初の測定から", "Log weights on your lifts and the trends appear here after the second session.": "種目の重量を記録すると、2回目のセッション以降ここに傾向が表示される。", "flat": "横ばい", "needs a reading": "測定値が必要", "Log a body-fat reading": "体脂肪率を記録する", "Enter weight and body fat below and this fills in — including the date you should hit each milestone.": "下に体重と体脂肪率を入力すると、各マイルストーンに到達する日付も含めて表示される。", "now": "現在", "measured": "実測", "planned": "計画", "Toward a visible six-pack (10%)": "見えるシックスパックまで（10%）", "reached": "到達", "kg to go": "kg残り", "weeks": "週", "under a week": "1週間未満", "Top abs appear": "腹筋上部が見え始める", "Four-pack visible": "フォーパックが見える", "Six-pack in good light": "良い光でシックスパック", "Six-pack visible": "シックスパックが見える", "Defined at rest": "力を抜いても割れている", "Upper two show in good light.": "良い光で上の2つが見える。", "Clear definition standing relaxed.": "力を抜いて立ってもはっきり割れている。", "Full set visible, not yet at rest.": "6つすべて見えるが、力を抜くとまだ見えない。", "Showing most of the time. This is the goal.": "ほとんどいつも見える。ここが目標。", "Obliques start to show.": "腹斜筋が見え始める。", "Dates assume the planned 0.45 kg/week. Once you have two weeks of weigh-ins these switch to your measured rate. Scale body-fat readings drift by several points, so trust the direction more than the number.": "日付は計画どおり週0.45kg減を前提にしている。体重を2週間記録すると実測ペースに切り替わる。体重計の体脂肪率は数ポイントずれるので、数字より方向を信じる。", "you are at the start": "スタート地点です", "you are at stage": "現在のステージ：", "Now": "現在", "Top abs": "腹筋上部", "Four-pack": "フォーパック", "Six-pack": "シックスパック", "Visible": "見える", "Defined": "仕上がり", "body fat": "体脂肪率", "You are here": "今ここ", "Reached": "到達", "at your current rate": "今のペースで", "kg of fat to go": "kgの脂肪が残り", "Stage": "ステージ", "Flat midsection. Shoulders and arms read as one line.": "お腹まわりは平ら。肩と腕がひとつの線に見える。", "Upper two abs show in good light. Shoulders start to cap.": "良い光で上の2つが見える。肩に丸みが出始める。", "Waist clearly narrower than the shoulders. Chest line separates.": "ウエストが肩よりはっきり細い。胸のラインが分かれる。", "Full set in good light. Arms look bigger without growing — the fat over them is gone.": "良い光で6つすべて。腕は大きくなっていないのに太く見える。上の脂肪が消えたからだ。", "Six-pack standing relaxed. Obliques. This is the goal.": "力を抜いて立ってもシックスパック。腹斜筋も。ここが目標。", "Cut at rest, serratus showing. Past the goal — hold it, do not chase it.": "力を抜いても割れ、前鋸筋が見える。目標の先。維持する。これ以上追わない。", "A schematic of how the shape changes as fat comes off while lean mass holds — not a photo of you. Dates come from your weigh-in trend and move as you do.": "除脂肪体重を保ったまま脂肪が落ちると形がどう変わるかを示す模式図。あなたの写真ではない。日付は体重の傾向から計算され、あなたの進み方に合わせて動く。", "First session": "初セッション", "Three in a week": "週3回達成", "10 sessions": "10セッション", "First new best": "初の自己ベスト更新", "7-day streak": "7日連続", "10 weigh-ins": "体重測定10回", "Halfway": "折り返し", "Deload honoured": "ディロード完了", "30 sessions": "30セッション", "90 days done": "90日達成", "Each group has its own colour. It brightens with sets this week against a weekly target — anything still dim on Sunday is what next week should hit first.": "部位ごとに色が違う。週の目標に対して今週のセット数が増えるほど明るくなる。日曜にまだ暗い部位が、来週最初に鍛えるべき場所。", "sets this week": "今週のセット", "Calories": "カロリー", "Protein": "タンパク質", "Log": "記録", "Logged": "記録済み", "logged": "記録済み", "Pre-workout": "トレーニング前", "kcal": "kcal", "g protein": "gタンパク質", "Finish by": "終了目安", "Lights out": "消灯", "Copied — paste it somewhere safe.": "コピーしました。安全な場所に貼り付けてください。", "Backup restored.": "バックアップを復元しました。", "That is not a valid backup.": "有効なバックアップではありません。", "Paste a backup, then tap Restore again.": "バックアップを貼り付けてから、もう一度「復元」をタップ。", "Log erased.": "記録を消去しました。", "Day 1 is now": "1日目は", "Lift history, PBs and weigh-ins kept.": "リフトの履歴、自己ベスト、体重は残しました。", "Language": "言語", "Rice bowl: 200 g rice, 3 scrambled eggs, 80 g salmon flakes, miso soup": "ごはん丼：ごはん200g、スクランブルエッグ3個、鮭フレーク80g、味噌汁", "2 slices wholegrain toast, 150 g smoked chicken breast, 2 eggs, orange": "全粒粉トースト2枚、スモークチキン（むね）150g、卵2個、オレンジ", "300 g Greek yogurt, 60 g granola, banana, 1 scoop whey": "ギリシャヨーグルト300g、グラノーラ60g、バナナ、プロテイン1杯", "Protein pancakes: 60 g oats, 2 eggs, 1 scoop whey, blueberries, honey": "プロテインパンケーキ：オートミール60g、卵2個、プロテイン1杯、ブルーベリー、はちみつ", "180 g salmon, 150 g rice, miso soup, cucumber salad": "サーモン180g、ごはん150g、味噌汁、きゅうりのサラダ", "200 g pork loin (fat trimmed), 150 g rice, shredded cabbage, ginger sauce": "豚ロース200g（脂身を除く）、ごはん150g、千切りキャベツ、しょうがだれ", "180 g chicken breast, 200 g cooked soba, spinach, soft egg": "鶏むね肉180g、ゆでそば200g、ほうれん草、半熟卵", "200 g chicken thigh (skin off), 150 g rice, stir-fried vegetables — straight after the gym": "鶏もも肉200g（皮なし）、ごはん150g、野菜炒め（ジムの直後に）", "180 g tuna steak or sashimi, 150 g rice, edamame, greens — straight after the gym": "まぐろのステーキまたは刺身180g、ごはん150g、枝豆、青菜（ジムの直後に）", "3-egg omelette with mushrooms + spinach, 2 slices wholegrain toast": "卵3個のオムレツ（きのこ＋ほうれん草）、全粒粉トースト2枚", "200 g cottage cheese, berries, 20 g walnuts, 2 rice cakes": "カッテージチーズ200g、ベリー、くるみ20g、ライスケーキ2枚", "100 g smoked salmon, 2 eggs, ½ avocado, tomato": "スモークサーモン100g、卵2個、アボカド½個、トマト", "Tofu scramble: 200 g firm tofu, 2 eggs, spinach, 1 slice wholegrain": "豆腐スクランブル：木綿豆腐200g、卵2個、ほうれん草、全粒粉パン1枚", "200 g chicken breast, roasted peppers + courgette, 100 g quinoa": "鶏むね肉200g、焼きパプリカ＋ズッキーニ、キヌア100g", "180 g lean beef strips, big salad, ½ avocado, lemon": "牛赤身の細切り180g、大盛りサラダ、アボカド½個、レモン", "2 packs salad chicken (220 g), 150 g edamame, cucumber + tomato": "サラダチキン2個（220g）、枝豆150g、きゅうり＋トマト", "200 g white fish, steamed vegetables, 130 g rice, ponzu": "白身魚200g、蒸し野菜、ごはん130g、ポン酢", "200 g firm tofu + 100 g chicken, stir-fried cabbage + bean sprouts": "木綿豆腐200g＋鶏肉100g、キャベツともやしの炒め物", "180 g lean beef steak, asparagus + mushrooms, 100 g potatoes": "牛赤身ステーキ180g、アスパラガス＋きのこ、じゃがいも100g", "Chicken hot pot: 200 g chicken, tofu, cabbage, mushrooms, ponzu": "鶏の水炊き：鶏肉200g、豆腐、キャベツ、きのこ、ポン酢", "180 g grilled mackerel or salmon, spinach, 80 g rice": "さばまたは鮭の塩焼き180g、ほうれん草、ごはん80g", "200 g pork tenderloin, roasted broccoli + carrots, 120 g sweet potato": "豚ヒレ肉200g、焼きブロッコリー＋にんじん、さつまいも120g", "1 scoop whey in 250 ml milk": "プロテイン1杯（牛乳250mlで）", "2 boiled eggs + mandarin": "ゆで卵2個＋みかん", "Banana + 2 rice cakes with jam — fuel for the session": "バナナ＋ジャムをのせたライスケーキ2枚（セッションの燃料）", "Onigiri (plain or salmon) + black coffee — fuel for the session": "おにぎり（塩または鮭）＋ブラックコーヒー（セッションの燃料）", "Casein or whey in water + 10 g almonds": "カゼインまたはホエイを水で＋アーモンド10g", "200 g Greek yogurt with cinnamon": "ギリシャヨーグルト200g、シナモン", "250 g Greek yogurt + berries": "ギリシャヨーグルト250g＋ベリー", "Salad chicken (110 g) + banana": "サラダチキン（110g）＋バナナ", "150 g cottage cheese + 10 g almonds": "カッテージチーズ150g＋アーモンド10g", "Protein bar: under 180 kcal, 15 g protein or more": "プロテインバー：180kcal未満、タンパク質15g以上", "150 g cottage cheese with cinnamon": "カッテージチーズ150g、シナモン", "Learn the lifts": "動きを覚える", "Find a weight you can move well for every rep. Stop each set with 3 reps left.": "毎回きれいに動かせる重量を見つける。各セットは3回分の余力を残して終える。", "Add load": "重量を上げる", "Same sets as last week. Add weight wherever it felt easy. Stop with 2 reps left.": "セット数は先週と同じ。楽だった種目は重量を上げる。2回分の余力を残して終える。", "One more set": "1セット追加", "An extra set on the first lift of each session.": "各セッションの最初の種目に1セット追加。", "Rep test": "回数テスト", "Last set of the first lift: as many clean reps as you can. Write the number down.": "最初の種目の最終セット：きれいなフォームでできる限りの回数。数字を書き留める。", "Heavier, fewer reps": "より重く、回数は少なく", "Build phase: reps drop and the weight goes up. On the accessory lifts, lower every rep over 3 seconds.": "ビルド期：回数を減らし、重量を上げる。補助種目は毎回3秒かけて下ろす。", "Two extra sets": "2セット追加", "An extra set on the first two lifts of each session.": "各セッションの最初の2種目に1セットずつ追加。", "Pause reps": "ポーズレップ", "One-second pause at the hardest point of the first lift, every rep. Same weight will feel heavier.": "最初の種目で、毎回いちばんきつい位置で1秒止める。同じ重量でも重く感じる。", "Peak volume": "ボリュームのピーク", "Extra set on the first two lifts. Final lift ends with a rest-pause: go to failure, rest 15 seconds, go again.": "最初の2種目に1セット追加。最後の種目はレストポーズで締める：限界まで行い、15秒休み、もう一度。", "Same weights, about a third fewer sets. Leave the gym feeling you could do it again.": "重量は同じ、セットは約3分の1減らす。もう一度できると感じながらジムを出る。", "Sharpen": "仕上げ", "Higher reps and 15 seconds less rest on everything that is not a heavy lift.": "回数を増やし、高重量種目以外はレストを15秒短くする。", "Drop sets": "ドロップセット", "Last set of every arm, shoulder and calf lift: drop the weight by a third and keep going.": "腕・肩・ふくらはぎの各種目の最終セット：重量を3分の1落として続ける。", "Density": "密度", "Extra set on the first two lifts and on every core move. Rests stay short.": "最初の2種目とすべての体幹種目に1セット追加。レストは短いまま。", "Final week": "最終週", "Rep test again on the first lift. Beat the number from week 4.": "最初の種目でもう一度回数テスト。4週目の数字を超える。", "Test set to the limit, 1 rep left on everything else": "テストセットは限界まで。他は1回分の余力を残す", "Stop every set with 1 rep left": "各セット1回分の余力を残す", "Stop every set with 2 reps left": "各セット2回分の余力を残す", "Stop every set with 3 reps left": "各セット3回分の余力を残す", "Easy: at least 4 reps left in every set": "軽め：各セット4回以上の余力を残す", "+1 set": "＋1セット", "Last set: max reps": "最終セット：限界回数", "3 s down": "3秒で下ろす", "Pause 1 s": "1秒ポーズ", "Rest-pause last set": "最終セット：レストポーズ", "Drop set last": "最終セット：ドロップ", "Rest −15 s": "レスト −15秒", "Do not chase them. Pick the rotation back up with": "取り戻そうとしない。ローテーションに戻る：", "today and carry on from there.": "を今日行い、そこから続ける。", "Swipe a row right to tick a set, left to undo. Tap the picture to start there.": "行を右にスワイプでセットにチェック、左で取り消し。写真をタップするとその種目から開始。", "Next": "次", "Undo": "取り消し", "Week by week": "週ごとの計画", "Same lifts all 13 weeks, so the numbers are comparable. What rises is the work: sets, effort and technique. Bars show how hard each week is.": "13週間ずっと同じ種目なので、数字を比べられる。上がるのは負荷：セット数、強度、テクニック。バーは各週のきつさを示す。", "Foundation": "基礎期", "Build": "ビルド期", "Front": "前面", "Timer options": "タイマーの設定", "Random full body": "ランダム全身", "Japanese": "日本語"} };
let LANG = 'en';
function t(s){ if(LANG==='en' || s==null) return s; const d=I18N[LANG]; return (d && d[s]!==undefined) ? d[s] : s; }
const LOCALE = () => LANG==='es' ? 'es-ES' : LANG==='ja' ? 'ja-JP' : 'en-GB';
const SESSION_LABEL = k => t((isF()&&{push:'Glutes',pull:'Back'}[k]) || {push:'Push',pull:'Pull',legs:'Legs',return:'Return',random:'Random',rest:'Rest'}[k] || k);
function applyLang(){
  document.documentElement.lang = LANG;
  document.querySelectorAll('[data-t]').forEach(el=>{
    const key=el.dataset.t;
    /* replace only the last text node so icons inside buttons survive */
    const nodes=[...el.childNodes].filter(n=>n.nodeType===3 && n.textContent.trim());
    if(nodes.length) nodes[nodes.length-1].textContent=t(key); else el.textContent=t(key);
  });
  document.querySelectorAll('[data-tp]').forEach(el=>{ el.placeholder=t(el.dataset.tp); });
  document.querySelectorAll('.langsw button').forEach(x=>x.classList.toggle('on',x.dataset.l===LANG));
  if(typeof paint==='function' && $('tmGo')) paint();
}
function setLang(l){
  LANG = (l==='es'||l==='ja') ? l : 'en';
  state.opt.lang=LANG; try{ localStorage.setItem('hardreset-lang',LANG); }catch(e){}
  applyLang();
  const lib=$('library'); if(lib) delete lib.dataset.built;   /* static content re-renders in the new language */
  save(); renderAll(); paintSave(); paintVoice();
}

/* ===================== schedule ===================== */
const DEFAULT_START='2026-08-25', DAYS = 90, KEY = 'hardreset-v4';
let START = new Date(2026,7,25);          /* overwritten from state.opt.start after load */
function applyStart(){
  const k=(state.opt&&state.opt.start)||DEFAULT_START;
  const [y,m,d]=k.split('-').map(Number);
  START=new Date(y,m-1,d);
}
const endDate = ()=>addDays(START,DAYS-1);
const fmtD = d => d.toLocaleDateString(LOCALE(),{day:'numeric',month:'short'});
const ymd = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const addDays = (d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x;};
const dayIndex = d => Math.round((new Date(d.getFullYear(),d.getMonth(),d.getDate())-START)/86400000);
const weekOf  = i => Math.floor(Math.max(i,0)/7)+1;
const phaseOf = i => i<28?0:i<56?1:2;
const DELOAD_WEEK = 9;                       /* planned back-off week */
const isDeload = i => weekOf(i)===DELOAD_WEEK;
/* deload keeps the weight but cuts the sets — recovery, not a week off */
const deloadSets = n => Math.max(2, Math.ceil(n*0.65));
const PHASE_NAME = ['Foundation','Build','Sharpen'];
Object.assign(I18N.es,{Foundation:'Base',Build:'Construcción',Sharpen:'Afinado','Do not chase them. Pick the rotation back up with':'No las persigas. Retoma la rotación con','today and carry on from there.':'hoy y sigue desde ahí.','Today is a rest day, so it is the right day to make it up. Do the missed session now and continue the normal rotation from tomorrow.':'Hoy es día de descanso, así que es el día para recuperarla. Haz la sesión fallada ahora y sigue la rotación normal desde mañana.'});
const STEPS = ['8,000 steps','10,000 steps','12,000 steps'];
const $ = id => document.getElementById(id);

/* ===================== muscle taxonomy ===================== */
/* one colour per muscle group — used in rows, the player, the load bars and the heatmap */
const MCOL = { chest:'#FF6F7D', shoulders:'#FFA94D', arms:'#FFD84D', core:'#9FE870',
               back:'#3DD6C4', quads:'#58A6FF', post:'#A78BFA', calves:'#F06BC5', cond:'#9A9DA6' };
const GROUPS = {
  chest:'Chest', back:'Back', shoulders:'Shoulders', arms:'Arms',
  quads:'Quads', post:'Hams / Glutes', calves:'Calves', core:'Core', cond:'Conditioning'
};

/* ex: n name, s sets, r reps by phase, g analytics bucket, m [primary, ...secondary], c cue */
const E = (n,s,r,g,m,c)=>({n,s,r,g,m,c});

const PUSH = { key:'push', name:'Push + Quads', ex:[
  E('Barbell bench press',3,['8–10','6–8','6–8'],'chest',['Chest','Front delts','Triceps'],
    'Shoulder blades pinned back and down into the bench. Bar to the lower chest, elbows about 45° from the torso — not flared straight out. Drive your feet into the floor.'),
  E('Incline dumbbell press',3,['10','8–10','10'],'chest',['Upper chest','Front delts'],
    'Bench at 30°, no steeper, or it becomes a shoulder press. Start at chest level, press up and slightly inward. Do not clank the dumbbells at the top.'),
  E('Seated dumbbell shoulder press',3,['10','8','10'],'shoulders',['Front delts','Side delts','Triceps'],
    'Back flat against the pad. Press from ear height and stop just short of lockout so the delts hold the tension instead of the joints.'),
  E('Cable lateral raise',3,['15','15','15'],'shoulders',['Side delts'],
    'Cable running behind your body, lead with the elbow, stop at shoulder height. Light weight — if you are swinging, it is too heavy. This is the lift that widens your shoulders and narrows your waist by comparison.'),
  E('Bulgarian split squat',3,['10/leg','12/leg','12/leg'],'quads',['Quads','Glutes','Adductors'],
    'Rear foot on the bench, front foot far enough forward that the shin stays roughly vertical. Drop straight down, drive through the front heel. Brutal, and the single best quad and glute builder in the programme.'),
  E('Leg extension',3,['15','15','20'],'quads',['Quads'],
    'Squeeze hard for a full second at the top, then lower over 2–3 seconds. The slow negative is where the quad growth comes from.'),
  E('Standing calf raise — heavy',4,['12','10','12'],'calves',['Gastrocnemius'],
    'Heaviest calf work of the week. Three-second pause at the very bottom with the heel dropped as far as it goes, then drive up and hold two seconds at the top. The loaded stretch is what builds them — bouncing is wasted effort.'),
  E('Rope triceps pushdown',3,['12','12','12–15'],'arms',['Triceps'],
    'Elbows locked to your sides the whole set. Spread the rope apart at the bottom, full stretch at the top.'),
  E('Weighted hanging knee raise',3,['12','12','15'],'core',['Lower abs','Hip flexors'],
    'Dumbbell held between the feet. Curl the pelvis up toward the ribs — if the legs are just swinging forward, you are using hip flexors, not abs.'),
  E('Cable crunch',3,['15','15','20'],'core',['Upper abs'],
    'Kneel, rope beside your ears, hips locked. Crunch the ribs toward the hips and let the spine round. If the hips move, it is a lat pulldown.')
], fin:['Treadmill 15 min, 10–12% incline, 5.5 km/h, hands off the rails','Bike: 8 rounds of 30 s hard / 60 s easy. Hard means you could not talk','Bike: 10 rounds of 30 s hard / 60 s easy'] };

const PULL = { key:'pull', name:'Pull + Hamstrings', ex:[
  E('Pull-up or lat pulldown',3,['8–10','6–8','AMRAP'],'back',['Lats','Biceps','Mid back'],
    'Chest up, pull the elbows down and back toward the ribs rather than thinking hands-to-bar. Full stretch at the top of every rep. Lat width is what creates the V-taper.'),
  E('Barbell or chest-supported row',3,['10','8','10'],'back',['Mid back','Lats','Rear delts'],
    'Torso around 45°, pull to the belly button, hold a beat. If your lower back is jerking the weight, drop the load.'),
  E('Seated cable row',3,['12','10','12'],'back',['Mid back','Lats'],
    'Neutral spine, do not lean back past vertical. Squeeze the shoulder blades together for a full second before letting the weight travel forward.'),
  E('Barbell hip thrust',3,['10','8','10'],'post',['Glutes','Hamstrings'],
    'Shoulder blades on the bench, chin tucked. Drive through the heels until hips are level with knees and shoulders, then squeeze hard. Use a pad or it will hurt.'),
  E('Lying leg curl',3,['15','12','15'],'post',['Hamstrings'],
    'Hips pressed into the pad so they cannot lift. Curl fast, lower over 3 seconds. Pointed toes shift more work onto the hamstrings.'),
  E('Seated calf raise — volume',4,['20','20','25'],'calves',['Soleus'],
    'Bent knee targets the soleus underneath, which pushes the whole calf outward and adds width. Two-second pause at the bottom stretch, full squeeze at the top. It should burn badly.'),
  E('Face pull',3,['15','15','15'],'shoulders',['Rear delts','Rotator cuff','Traps'],
    'Rope at eye height. Pull toward the forehead, rotate so knuckles finish facing backward. This one is for shoulder health — light and high-rep.'),
  E('Dumbbell curl',3,['12','10','12'],'arms',['Biceps'],
    'Elbows pinned to the ribs, zero swing. Turn the pinky up at the top for the full contraction.'),
  E('Hammer curl',2,['12','12','15'],'arms',['Brachialis','Forearms'],
    'Neutral grip, thumbs up throughout. Hits the brachialis under the biceps, which pushes the biceps up and thickens the arm from the side.'),
  E('Weighted decline sit-up',3,['12','12','15'],'core',['Upper abs'],
    'Plate on the chest. Roll up one vertebra at a time rather than snapping up, and lower under control — do not drop back.'),
  E('Plank',3,['45s','60s','75s'],'core',['Deep core','Obliques'],
    'Ribs down, glutes squeezed, one straight line head to heels. The moment the lower back sags, the set is over.')
], fin:['Rower 15 min steady, 22–24 strokes per minute, conversational','Rower 12 min: 40 s hard / 80 s easy','Rower 15 min: 40 s hard / 80 s easy'] };

const LEGS = { key:'legs', name:'Legs — heavy', ex:[
  E('Back squat',4,['8–10','6–8','8'],'quads',['Quads','Glutes','Core'],
    'Bar on the rear delts, brace hard before unracking. Sit down and back, break parallel if mobility allows, knees tracking over the toes. Depth builds legs — half squats do not.'),
  E('Romanian deadlift',3,['10','8','10'],'post',['Hamstrings','Glutes','Lower back'],
    'Soft knees, bar dragging close to the legs, hips pushed back until you feel a real hamstring stretch. Flat back throughout. Stop when the stretch runs out, not when the bar hits the floor.'),
  E('Leg press',3,['12','12','15'],'quads',['Quads','Glutes'],
    'Feet mid-platform, shoulder-width. Lower until the hips start to tuck under, no further. Never lock the knees at the top.'),
  E('Walking lunge',3,['12/leg','14/leg','16/leg'],'quads',['Quads','Glutes','Adductors'],
    'Long stride, upright torso, back knee brushing the floor. Drive through the front heel. Add dumbbells once bodyweight feels easy.'),
  E('Leg extension',3,['15','15','20'],'quads',['Quads'],
    'Squeeze a full second at the top, lower over 2–3 seconds. The slow negative is the growth stimulus.'),
  E('Standing calf raise',4,['15','15','20'],'calves',['Gastrocnemius'],
    'Full stretch at the bottom, two-second pause at the top. Straight knee targets the gastrocnemius — the part that gives calves their shape.'),
  E('Seated calf raise',3,['20','20','25'],'calves',['Soleus'],
    'Bent knee shifts work to the soleus, which adds width to the lower leg. Same rule: pause and squeeze at the top.'),
  E('Ab wheel rollout',3,['10','12','15'],'core',['Deep core','Upper abs'],
    'Start from the knees. Tuck the pelvis, keep ribs down. Roll out only as far as you can without the lower back arching, then pull back with the abs.'),
  E('Hanging leg raise',3,['12','12','15'],'core',['Lower abs'],
    'Legs straight if flexibility allows, bent if not. Curl the pelvis up at the top, control the descent, no swinging.')
], fin:['10 min easy walk to flush the legs','Sled push 10 × 20 m, or stair climber 10 min at a pace you can hold','Sled push 12 × 20 m, or stair climber 12 min'] };

const REST = { key:'rest', name:'Recovery + core', ex:[
  E('Easy movement 20–30 min',1,['walk / swim / cycle','walk / swim / cycle','walk / swim / cycle'],'cond',['Aerobic base'],
    'Zone 2 — you should be able to hold a conversation throughout. This is recovery and fat loss, not a workout. Do not turn it into one.'),
  E('Hollow hold',3,['30s','40s','45s'],'core',['Deep core','Upper abs'],
    'Lower back pressed flat into the floor, arms overhead, legs extended, ribs pulled down. If the back lifts, bend the knees to shorten the lever.'),
  E('Reverse crunch',3,['15','18','20'],'core',['Lower abs'],
    'Lift the hips off the floor toward the ceiling, not just the knees toward the chest. A small range done properly beats a big sloppy one.'),
  E('Side plank',3,['30s/side','40s/side','45s/side'],'core',['Obliques','Deep core'],
    'Feet stacked, hips pushed high, body in one line. Do not let the hips rotate forward or drift back.'),
  E('Dead bug',3,['10/side','12/side','12/side'],'core',['Deep core'],
    'Lower back glued to the floor throughout. Extend opposite arm and leg slowly, breathing out on the extension. Slow beats fast.')
], fin:null };

/* colour identity per session type */
const RETURN = { key:'return', name:'Return — full body', ex:[
  E('Back squat',3,['8','8','8'],'quads',['Quads','Glutes','Core'],
    'Light. Two warm-up sets with the bar, then three working sets at about 60% of your last logged weight. Full depth, controlled. The goal today is to remind the pattern, not to test it.'),
  E('Barbell bench press',3,['8','8','8'],'chest',['Chest','Front delts','Triceps'],
    'Around 60% of your last bench. Pause briefly on the chest. Leave three reps in the tank on every set — if you could not do three more, it is too heavy for a return day.'),
  E('Barbell or chest-supported row',3,['10','10','10'],'back',['Mid back','Lats','Rear delts'],
    'Moderate weight, full squeeze at the top. Your back loses tightness fastest during a break; this wakes it up.'),
  E('Romanian deadlift',2,['10','10','10'],'post',['Hamstrings','Glutes','Lower back'],
    'Light and slow. The hamstrings will be the sorest thing tomorrow if you push this, so do not. Two sets, stop well short of a real stretch limit.'),
  E('Seated dumbbell shoulder press',2,['10','10','10'],'shoulders',['Front delts','Side delts','Triceps'],
    'Dumbbells you could press for fifteen. Shoulders are the joint most likely to complain after time off — keep it clean.'),
  E('Lying leg curl',2,['12','12','12'],'post',['Hamstrings'],'Light. Three-second lowering.'),
  E('Standing calf raise',3,['15','15','15'],'calves',['Gastrocnemius'],'Moderate, full range, two-second pause at the top. Calves recover fast — these can be close to normal.'),
  E('Plank',3,['45s','45s','45s'],'core',['Deep core','Obliques'],'Ribs down, glutes squeezed. If you shake, that is fine — it is day one.'),
  E('Hanging knee raise',2,['12','12','12'],'core',['Lower abs','Hip flexors'],'Bodyweight only today.')
], fin:['10 min easy walk','10 min easy walk','10 min easy walk'] };

const ACCENT = { push:'#FF2A3C', pull:'#4FA8E8', legs:'#F5C542', rest:'#35C48C', return:'#B98CF5', random:'#FF8FAB' };

const SESSION_M = { 2:PUSH, 4:PULL, 6:LEGS };
const BYKEY_M = { push:PUSH, pull:PULL, legs:LEGS, rest:REST, return:RETURN };
/* ===================== women's plan =====================
   Same 90 days, same three evenings, same session keys (so accents, overrides, week-by-week and
   reviews all work). Different split: glutes and legs get the volume, chest and arms get less.
   It only uses lifts that already exist, so cues, pictograms, load-outs and translations carry over.
   state.opt.sex==='f' switches it on; absent means the men's plan, so no migration is needed. */
function isF(){ try{ return !!(state && state.opt && state.opt.sex==='f'); }catch(e){ return false; } }
const W_PLAN = {
  push:{name:'Glutes + Shoulders', fin:PUSH.fin, ex:[['Barbell hip thrust',4],['Bulgarian split squat',3],['Seated dumbbell shoulder press',3],['Cable lateral raise',3],['Incline dumbbell press',3],['Rope triceps pushdown',2],['Cable crunch',3],['Hanging knee raise',3]]},
  pull:{name:'Back + Hamstrings', fin:PULL.fin, ex:[['Pull-up or lat pulldown',3],['Seated cable row',3],['Romanian deadlift',3],['Lying leg curl',3],['Face pull',3],['Dumbbell curl',2],['Seated calf raise',3],['Weighted decline sit-up',3],['Plank',3]]},
  legs:{name:'Legs + Glutes', fin:LEGS.fin, ex:[['Back squat',4],['Barbell hip thrust',3],['Leg press',3],['Walking lunge',3],['Lying leg curl',3],['Leg extension',2],['Standing calf raise',3],['Ab wheel rollout',3],['Hanging leg raise',3]]}
};
let W_CACHE=null;
function womenSessions(){
  if(W_CACHE) return W_CACHE;
  const mk=k=>({ key:k, name:W_PLAN[k].name, fin:W_PLAN[k].fin, ex:W_PLAN[k].ex.map(([n,sets])=>({...findExercise(n), s:sets})) });
  return W_CACHE={ push:mk('push'), pull:mk('pull'), legs:mk('legs') };
}
const sessMap = ()=>{ if(!isF()) return SESSION_M; const w=womenSessions(); return {2:w.push,4:w.pull,6:w.legs}; };
const byKey = ()=>{ if(!isF()) return BYKEY_M; const w=womenSessions(); return {push:w.push,pull:w.pull,legs:w.legs,rest:REST,return:RETURN}; };
/* starting loads are bodyweight ratios tuned on a man; scale them rather than keep a second table */
const sexK = name => { if(!isF()) return 1; const e=findExercise(name), g=e&&e.g; return /chest|back|shoulders|arms/.test(g)?0.55 : g==='core'?0.6 : 0.75; };
/* food targets. Men: the owner's fixed numbers. Women: Mifflin-St Jeor from her weight and height
   (age taken as 30), training-day and rest-day activity, 15% under maintenance, never below a floor. */
function targets(){
  if(!isF()) return {train:2450, rest:2050, p:175, f:1, fr:1};
  const w=bodyWeight(), h=heightCm(), bmr=10*w+6.25*h-150-161;
  const train=Math.max(1400, Math.round(bmr*1.55*0.85/50)*50), rest=Math.max(1300, Math.round(bmr*1.4*0.85/50)*50);
  return {train, rest, p:Math.round(175*train/2450/5)*5, f:train/2450, fr:rest/2050};
}
/* the plan's texts carry the men's numbers; swap them after translation */
function nums(str){
  if(!isF()) return str; const T=targets();
  return String(str).replace(/2[,.]?450/g,T.train.toLocaleString()).replace(/2[,.]?050/g,T.rest.toLocaleString()).replace(/175(\s?g)/g,T.p+'$1');
}
/* scale the gram and millilitre amounts in a meal line */
const portion = (str,f)=> (!f||f===1) ? str : String(str).replace(/(\d+)(\s?(?:g|ml))(?![a-z])/g,(m,n,u)=>Math.max(5,Math.round(n*f/5)*5)+u);
/* one of each pattern, drawn from the programme, 3 × 10 everywhere. For a day
   off the rotation when you just want to train. */
const RANDOM_POOL = {
  push:['Barbell bench press','Incline dumbbell press','Seated dumbbell shoulder press'],
  pull:['Pull-up or lat pulldown','Barbell or chest-supported row','Seated cable row'],
  legs:['Back squat','Leg press','Bulgarian split squat','Walking lunge'],
  hinge:['Romanian deadlift','Barbell hip thrust','Lying leg curl'],
  small:['Cable lateral raise','Face pull','Rope triceps pushdown','Dumbbell curl','Hammer curl','Leg extension'],
  calves:['Standing calf raise','Seated calf raise'],
  core:['Hanging leg raise','Cable crunch','Ab wheel rollout','Weighted decline sit-up','Plank']
};
function shuffleWorkout(seed){
  let s=seed>>>0 || 1; const rnd=()=>{ s=(s*1664525+1013904223)>>>0; return s/4294967296; };
  const pick=a=>a[Math.floor(rnd()*a.length)];
  const names=[pick(RANDOM_POOL.push),pick(RANDOM_POOL.pull),pick(RANDOM_POOL.legs),pick(RANDOM_POOL.hinge),pick(RANDOM_POOL.small),pick(RANDOM_POOL.calves),pick(RANDOM_POOL.core)];
  return names;
}
function randomSession(names){
  const ex=names.map(n=>{ const e=findExercise(n); if(!e) return null;
    const timed=/s$/.test(String(e.r[0]));
    return {...e, s:3, r: timed ? e.r : ['10','10','10']}; }).filter(Boolean);
  return { key:'random', name:'Random full body', ex, fin:['10 min easy walk','10 min easy walk','10 min easy walk'] };
}
const baseSessionFor = d => {
  const r = (typeof state!=='undefined' && state.d) ? state.d[ymd(d)] : null;
  if(r && r.override==='random' && Array.isArray(r.randomEx)) return randomSession(r.randomEx);
  if(r && r.override && byKey()[r.override]) return byKey()[r.override];
  const nat=sessMap()[d.getDay()];
  if(nat && typeof state!=='undefined' && state.d){
    const y=new Date(d); y.setDate(y.getDate()-1);
    const pr=state.d[ymd(y)];
    /* done a day early: yesterday was switched to today's session and sets were ticked */
    if(pr && pr.override===nat.key && pr.sets && Object.values(pr.sets).some(v=>Array.isArray(v)&&v.some(Boolean))) return REST;
  }
  return nat || REST;
};
const movedEarly = d => { const nat=sessMap()[d.getDay()]; const r=state.d[ymd(d)]; return !!(nat && !(r&&r.override) && baseSessionFor(d).key==='rest'); };
/* ===================== week by week =====================
   The lifts stay the same so progress is measurable; what changes every week is how hard
   they are made: reps left in the tank, extra sets, tempo, pauses, rest-pause, drop sets,
   shorter rests. Week 1 is the plain plan, so nothing already logged moves.
   plus = +1 set on the first N lifts · rir = reps to leave in reserve · cut = seconds off accessory rest */
const WEEKS=[
  {t:'Learn the lifts',     d:'Find a weight you can move well for every rep. Stop each set with 3 reps left.', rir:3},
  {t:'Add load',            d:'Same sets as last week. Add weight wherever it felt easy. Stop with 2 reps left.', rir:2},
  {t:'One more set',        d:'An extra set on the first lift of each session.', rir:2, plus:1},
  {t:'Rep test',            d:'Last set of the first lift: as many clean reps as you can. Write the number down.', rir:1, plus:1, amrap:1},
  {t:'Heavier, fewer reps', d:'Build phase: reps drop and the weight goes up. On the accessory lifts, lower every rep over 3 seconds.', rir:2, plus:1, tempo:1},
  {t:'Two extra sets',      d:'An extra set on the first two lifts of each session.', rir:2, plus:2},
  {t:'Pause reps',          d:'One-second pause at the hardest point of the first lift, every rep. Same weight will feel heavier.', rir:1, plus:2, pause:1},
  {t:'Peak volume',         d:'Extra set on the first two lifts. Final lift ends with a rest-pause: go to failure, rest 15 seconds, go again.', rir:1, plus:2, restpause:1},
  {t:'Deload',              d:'Same weights, about a third fewer sets. Leave the gym feeling you could do it again.', rir:4, deload:1},
  {t:'Sharpen',             d:'Higher reps and 15 seconds less rest on everything that is not a heavy lift.', rir:1, plus:1, cut:15},
  {t:'Drop sets',           d:'Last set of every arm, shoulder and calf lift: drop the weight by a third and keep going.', rir:1, plus:1, cut:15, drop:1},
  {t:'Density',             d:'Extra set on the first two lifts and on every core move. Rests stay short.', rir:1, plus:2, cut:15, core:1},
  {t:'Final week',          d:'Rep test again on the first lift. Beat the number from week 4.', rir:0, plus:1, amrap:1}
];
const weekPlan = i => WEEKS[Math.min(Math.max(weekOf(i),1),WEEKS.length)-1];
const TECH={plus:'+1 set', amrap:'Last set: max reps', tempo:'3 s down', pause:'Pause 1 s', restpause:'Rest-pause last set', drop:'Drop set last', cut:'Rest −15 s'};
const LIFT_KEYS={push:1,pull:1,legs:1};
function weekAdjust(sn,i){
  const w=weekPlan(i), lift=!!LIFT_KEYS[sn.key];
  if(!w.deload && !lift) return sn;
  let lastMain=-1; sn.ex.forEach((e,n)=>{ if(e.g!=='core'&&e.g!=='cond') lastMain=n; });
  const ex=sn.ex.map((e,n)=>{
    if(w.deload) return {...e, s:deloadSets(e.s), tech:[]};
    const tech=[]; let sets=e.s; const acc=e.g!=='core'&&e.g!=='cond';
    if(acc && n<(w.plus||0)){ sets++; tech.push('plus'); }
    if(w.core && e.g==='core'){ sets++; tech.push('plus'); }
    if(w.amrap && n===0) tech.push('amrap');
    if(w.pause && n===0) tech.push('pause');
    if(w.tempo && acc && n>=3) tech.push('tempo');
    if(w.restpause && n===lastMain) tech.push('restpause');
    if(w.drop && (e.g==='arms'||e.g==='shoulders'||e.g==='calves')) tech.push('drop');
    if(w.cut && acc && !HEAVY.some(h=>e.n.toLowerCase().includes(h))) tech.push('cut');
    return {...e, s:sets, tech};
  });
  return {...sn, ex};
}
const sessionFor = d => weekAdjust(baseSessionFor(d), dayIndex(d));
const EFFORT={4:'Easy: at least 4 reps left in every set',3:'Stop every set with 3 reps left',2:'Stop every set with 2 reps left',1:'Stop every set with 1 rep left',0:'Test set to the limit, 1 rep left on everything else'};
const techChips = e => (e.tech||[]).map(k=>`<span class="tech tk-${k}">${t(TECH[k])}</span>`).join('');
/* row thumbnail: the owner's photo, pictogram underneath if it cannot load */
function thumb(name){
  const u=(typeof photoUrl==='function') ? photoUrl(name) : '';
  return `<span class="exthumb${u?'':' nophoto'}" data-start="1">${u?`<img src="${u}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('nophoto');this.remove()">`:''}${picto(name,'row')}<i class="go" aria-hidden="true"></i></span>`;
}
function renderWeeks(){
  const host=$('weeks'); if(!host) return;
  const cur=Math.min(Math.max(weekOf(dayIndex(new Date())),1),WEEKS.length);
  const meta=$('wkMeta'); if(meta) meta.textContent=wkLabel(cur);
  host.innerHTML=WEEKS.map((w,x)=>{
    const n=x+1, st=n<cur?'past':n===cur?'now':'', load=[1,1,2,3,3,4,4,5,1,4,4,5,5][x];
    return `<button class="wkrow ${st}${w.deload?' dl':''}" aria-expanded="${n===cur}">
      <span class="wn mono">${n}</span>
      <span class="hd"><span class="t">${t(w.t)}</span><span class="s">${t(w.d)}</span><span class="e">${t(EFFORT[w.rir])}</span></span>
      <span class="lv" aria-label="intensity ${load} of 5">${[1,2,3,4,5].map(q=>`<i class="${q<=load?'on':''}"></i>`).join('')}</span></button>`; }).join('');
  host.querySelectorAll('.wkrow').forEach(b=>{ b.onclick=()=>b.setAttribute('aria-expanded', String(b.getAttribute('aria-expanded')!=='true')); });
}
const wkLabel = n => LANG==='es' ? ('Semana '+n+' de '+WEEKS.length) : LANG==='ja' ? ('第'+n+'週 / 全'+WEEKS.length+'週') : ('Week '+n+' of '+WEEKS.length);
let swOpen=false;
function setRandom(date, reseed){
  const r=rec(ymd(date));
  const seed=(reseed? Date.now() : (dayIndex(date)+1)*7919) & 0xffffffff;
  r.override='random'; r.randomEx=shuffleWorkout(seed);
  r.sets={}; r.load={}; r.warm={}; r.open={};
  save(); flush(true); renderAll();
}
const isLifting = d => sessionFor(d).key!=='rest';

/* ===================== warm-ups ===================== */
const WARM = {
  push:[['5 min bike or rower','Easy enough to talk. The job is a light sweat, nothing more.',300],
        ['Arm circles','15 small forward, 15 small backward, then 10 big each way. Shoulders only, no shrugging.',0],
        ['Band pull-apart','20 reps, band at chest height, arms straight. Squeeze the shoulder blades at the end of each rep.',0],
        ['Scapular push-up','10 reps in a push-up position. Arms stay locked — only the shoulder blades move, together then apart.',0],
        ['Empty bar bench','15 reps with the bar, same bar path you will use loaded. Pause on the chest for the last 5.',0],
        ['Bodyweight squat','10 slow reps, heels down, to full depth. Split squats come later and they will not forgive cold hips.',0]],
  pull:[['5 min bike or rower','Easy pace. Rower if there is one — it warms the back you are about to train.',300],
        ['Dead hang','30 s from the pull-up bar, shoulders relaxed. Decompresses the spine and wakes the grip.',30],
        ['Band pull-apart','20 reps, straight arms, squeeze at the end.',0],
        ['Scapular pull-up','10 reps hanging: pull the shoulder blades down and together without bending the elbows. This is the first inch of every pull-up.',0],
        ['Cat-cow','10 slow reps on all fours, moving one vertebra at a time.',0],
        ['Glute bridge','15 reps, 2 s squeeze at the top. Primes the hip thrusts so the first working set is not the warm-up.',0]],
  legs:[['5 min bike','Easy pace. Do not skip this one — cold knees under a squat bar is how the plan ends.',300],
        ['Leg swings','10 per leg forward and back, then 10 per leg side to side. Hold something, stay tall.',0],
        ['Bodyweight squat','15 reps, each one a little deeper than the last. Knees out, chest up.',0],
        ['Walking lunge','10 per leg, no weight, back knee kissing the floor.',0],
        ['Empty bar squat','10 reps with the bar, then two ramp-up sets: about 50% × 5 and 75% × 3 before your first working set.',0],
        ['Bodyweight calf raise','20 reps off a step, full stretch at the bottom, pause at the top.',0]],
  return:[['8 min bike or rower','Longer than usual — you have been away and everything is stiff.',480],
        ['Cat-cow','10 slow reps.',0],
        ['Leg swings','10 per leg each direction.',0],
        ['Band pull-apart','20 reps.',0],
        ['Bodyweight squat','15 reps, going deeper each rep.',0],
        ['Empty bar squat','10 reps, then one ramp-up set at 50%.',0],
        ['Empty bar bench','15 reps.',0]],
  rest:[['Cat-cow','10 slow reps.',0],
        ['Hip flexor stretch','45 s per side, back knee down, squeeze the glute of the kneeling leg. Counters the desk.',45],
        ['Thoracic rotation','10 per side on all fours, hand behind head, elbow to the ceiling.',0]]
};

/* ===================== daily + food ===================== */
/* [title, subtext — or a function of (isTrain, phase) when it depends on the day] */
/* [title, subtext, when] — subtext and when may be functions of (isTrain, phase) */
const DAILY = [
  ['Protein hit', '175 g. Four palm-sized portions of meat, fish or eggs plus two shakes gets you there. This is the one number that never moves.', 'Every meal'],
  ['Calories logged', (t)=> (t?'2,450':'2,050')+' today. Log everything — the oil in the pan, the bites while cooking, the handful of nuts.', 'After each meal'],
  ['3 L water', 'A 1 L bottle emptied three times. First one gone before lunch.', '12:00 · 17:00 · 22:00'],
  ['Steps target', (t,ph)=> ['8,000 steps','10,000 steps','12,000 steps'][ph]+'. Walk home from the station, take the stairs, one call on foot. Rest days are where this matters most.', 'By 21:00'],
  ['Abs done', (t)=> t ? 'Covered in tonight’s session — the two ab moves at the end of the list. Do not skip them because the lifts are finished.'
                       : '10 min at home: hollow hold 3 × 30 s, reverse crunch 3 × 15, side plank 3 × 30 s each side, dead bug 3 × 10 each side. They are in the Session card below with cues.', (t)=> t?'21:00':'19:00'],
  ['7–8 h sleep', (t)=> 'Lights out '+(t?'23:30':'22:45')+'. Phone charging outside the bedroom. Sleep is where the muscle is actually kept.', (t)=> t?'23:30':'22:45'],
  ['Zero liquid calories', 'Water, black coffee, tea. No juice, no sugared coffee, no beer. Through week 12 — then we talk.', 'All day']
];
Object.assign(I18N.es,{'Every meal':'Cada comida','After each meal':'Tras cada comida','By 21:00':'Antes de las 21:00','All day':'Todo el día','Show details':'Ver detalles'});
Object.assign(I18N.ja,{'reps':'回数','Every meal':'毎食','After each meal':'毎食後','By 21:00':'21:00まで','All day':'終日','Show details':'詳細を見る','AMRAP':'限界まで','walk / swim / cycle':'ウォーク／スイム／バイク'});
I18N.es['walk / swim / cycle']='caminar / nadar / bici';
[8,10,12,14,15,16,20].forEach(n=>{ I18N.es[n+'/leg']=n+'/pierna'; I18N.ja[n+'/leg']=n+'回／片脚'; I18N.es[n+'/side']=n+'/lado'; I18N.ja[n+'/side']=n+'回／片側'; });
[20,30,40,45,60,75,90].forEach(n=>{ I18N.es[n+'s/side']=n+'s/lado'; I18N.ja[n+'s/side']=n+'秒／片側'; I18N.ja[n+'s']=n+'秒'; });
Object.assign(I18N.es,{"Spotify playlist": "Lista de Spotify", "Save": "Guardar", "Open playlist": "Abrir lista", "Add your playlist": "Añade tu lista", "That is not a Spotify link. In Spotify: Share, then Copy link.": "Eso no es un enlace de Spotify. En Spotify: Compartir y luego Copiar enlace."});
Object.assign(I18N.ja,{"Spotify playlist": "Spotifyのプレイリスト", "Save": "保存", "Open playlist": "プレイリストを開く", "Add your playlist": "プレイリストを追加", "That is not a Spotify link. In Spotify: Share, then Copy link.": "Spotifyのリンクではありません。Spotifyで「シェア」→「リンクをコピー」。"});
Object.assign(I18N.es,{'Plan for':'Plan para','Men':'Hombres','Women':'Mujeres','Glutes + Shoulders':'Glúteos + hombros','Back + Hamstrings':'Espalda + isquios','Legs + Glutes':'Piernas + glúteos','Glutes':'Glúteos'});
Object.assign(I18N.ja,{'Plan for':'プラン','Men':'男性','Women':'女性','Glutes + Shoulders':'臀筋＋肩','Back + Hamstrings':'背中＋ハムストリングス','Legs + Glutes':'脚＋臀筋','Glutes':'臀筋'});
Object.assign(I18N.es,{"Waist tightens": "La cintura se afina", "Midsection flatter, clothes fit differently.": "Abdomen más plano, la ropa queda distinta.", "Ab outline appears": "Aparece el contorno del abdomen", "Upper lines show in good light.": "Las líneas superiores se ven con buena luz.", "Abs in good light": "Abdominales con buena luz", "Clear lines when tensed.": "Líneas claras al contraer.", "Abs visible": "Abdominales visibles", "Past the goal. Hold it, do not go lower.": "Más allá del objetivo. Mantenlo, no bajes más.", "Toward visible abs (20%)": "Hacia unos abdominales visibles (20%)", "Soft midsection. The shape is there, the lines are not yet.": "Abdomen blando. La forma está, las líneas todavía no.", "Tighter": "Más firme", "Waist pulls in. Shoulders and glutes start to show shape.": "La cintura se recoge. Hombros y glúteos empiezan a marcar forma.", "Ab outline": "Contorno", "Upper ab lines in good light. Legs look firmer.": "Líneas superiores con buena luz. Las piernas se ven más firmes.", "Lines": "Líneas", "Clear ab lines when tensed. Glutes sit higher and rounder.": "Líneas claras al contraer. Glúteos más altos y redondos.", "Abs visible standing relaxed. This is the goal.": "Abdominales visibles de pie y relajada. Este es el objetivo.", "Lean and defined at rest. Past the goal. Hold it, do not go lower.": "Definida en reposo. Más allá del objetivo. Mantenlo, no bajes más."});
Object.assign(I18N.ja,{"Waist tightens": "ウエストが締まる", "Midsection flatter, clothes fit differently.": "お腹まわりが平らになり、服のフィット感が変わる。", "Ab outline appears": "腹筋の輪郭が出る", "Upper lines show in good light.": "良い光で上のラインが見える。", "Abs in good light": "良い光で腹筋", "Clear lines when tensed.": "力を入れるとラインがはっきり出る。", "Abs visible": "腹筋が見える", "Past the goal. Hold it, do not go lower.": "目標の先。維持する。これ以上は落とさない。", "Toward visible abs (20%)": "腹筋が見えるまで（20%）", "Soft midsection. The shape is there, the lines are not yet.": "お腹まわりはまだ柔らかい。形はあるが、ラインはまだ。", "Tighter": "引き締まる", "Waist pulls in. Shoulders and glutes start to show shape.": "ウエストが締まる。肩とお尻に形が出始める。", "Ab outline": "輪郭", "Upper ab lines in good light. Legs look firmer.": "良い光で上のラインが見える。脚が引き締まって見える。", "Lines": "ライン", "Clear ab lines when tensed. Glutes sit higher and rounder.": "力を入れるとラインがはっきり。お尻が高く丸くなる。", "Abs visible standing relaxed. This is the goal.": "力を抜いて立っても腹筋が見える。ここが目標。", "Lean and defined at rest. Past the goal. Hold it, do not go lower.": "力を抜いても引き締まっている。目標の先。維持する。これ以上は落とさない。"});
Object.assign(I18N.es,{'Motivation audio':'Audio de motivación'}); Object.assign(I18N.ja,{'Motivation audio':'モチベーション音声'});
Object.assign(I18N.es,{'Set 1':'Serie 1','Then':'Después'}); Object.assign(I18N.ja,{'Set 1':'1セット目','Then':'以降'});
Object.assign(I18N.es,{"Session score": "Puntuación", "Sets done": "Series hechas", "Rest discipline": "Disciplina de descanso", "Flow between lifts": "Fluidez entre ejercicios", "between sets": "entre series", "plan": "plan", "longest gap": "pausa más larga", "sets per 10 min": "series cada 10 min", "Timeline": "Cronología", "Each mark is a set you ticked. Empty stretches are rest, set-up or moving between lifts.": "Cada marca es una serie que marcaste. Los huecos son descanso, preparación o cambio de ejercicio.", "Time between sets": "Tiempo entre series", "One bar per gap, in order. It includes the set itself. The white line is the plan for that lift; grey bars are changes of exercise.": "Una barra por pausa, en orden. Incluye la propia serie. La línea blanca es el plan de ese ejercicio; las barras grises son cambios de ejercicio.", "Next time": "La próxima vez", "Last time": "La última vez", "Focus today": "Enfoque de hoy", "Session reviews": "Análisis de sesiones", "tap one to open it": "toca una para abrirla", "Start the session clock and tick each set as you finish it. Your first review appears here.": "Inicia el reloj de sesión y marca cada serie al terminarla. Tu primer análisis aparecerá aquí.", "Clean session: full list, rests on plan. Same pace next time, and more weight wherever you hit the top of the rep range.": "Sesión limpia: lista completa y descansos según el plan. Mismo ritmo la próxima vez, y más peso donde llegaste al tope del rango.", "The score is half sets done, 30% keeping rests near the plan, 20% not stalling between lifts. It reads your taps, so tick each set the moment you finish it.": "La puntuación es mitad series hechas, 30% mantener los descansos cerca del plan y 20% no parar entre ejercicios. Se basa en tus toques, así que marca cada serie en cuanto la termines."});
Object.assign(I18N.ja,{"Session score": "セッションスコア", "Sets done": "完了セット", "Rest discipline": "レストの規律", "Flow between lifts": "種目間の流れ", "between sets": "セット間", "plan": "予定", "longest gap": "最長の間隔", "sets per 10 min": "10分あたりのセット", "Timeline": "タイムライン", "Each mark is a set you ticked. Empty stretches are rest, set-up or moving between lifts.": "1本の線がチェックした1セット。空いた部分はレスト、準備、種目間の移動。", "Time between sets": "セット間の時間", "One bar per gap, in order. It includes the set itself. The white line is the plan for that lift; grey bars are changes of exercise.": "間隔ごとに1本、順番どおり。セット自体の時間を含む。白い線はその種目の予定、灰色のバーは種目の切り替え。", "Next time": "次回に向けて", "Last time": "前回", "Focus today": "今日の重点", "Session reviews": "セッションの振り返り", "tap one to open it": "タップで開く", "Start the session clock and tick each set as you finish it. Your first review appears here.": "セッションの時計を開始し、各セットが終わるたびにチェックする。最初の振り返りがここに表示される。", "Clean session: full list, rests on plan. Same pace next time, and more weight wherever you hit the top of the rep range.": "きれいなセッション：リストは完了、レストも予定どおり。次回も同じペースで、回数の上限に届いた種目は重量を上げる。", "The score is half sets done, 30% keeping rests near the plan, 20% not stalling between lifts. It reads your taps, so tick each set the moment you finish it.": "スコアは完了セットが半分、レストを予定どおり保てたかが30%、種目間で止まらなかったかが20%。タップの時刻から計算するので、セットが終わった瞬間にチェックする。"});
Object.assign(I18N.es,{"Today's plan": "Plan de hoy", "Switched to": "Cambiado a", "Change": "Cambiar", "Back to plan": "Volver al plan", "This is the planned session for today.": "Esta es la sesión planificada para hoy.", "You switched this day. The plan was": "Has cambiado este día. El plan era", "You did this session a day early, so today is recovery.": "Hiciste esta sesión un día antes, así que hoy toca recuperación.", "The plan is Push on Tuesday, Pull on Thursday, Legs on Saturday. Every other day is recovery. Change a day only to make up a missed session or to train a day early.": "El plan es Empuje el martes, Tirón el jueves y Pierna el sábado. Los demás días son de recuperación. Cambia un día solo para recuperar una sesión perdida o para entrenar un día antes.", "Session time": "Tiempo de sesión"});
Object.assign(I18N.ja,{"Today's plan": "今日の予定", "Switched to": "変更後", "Change": "変更", "Back to plan": "予定に戻す", "This is the planned session for today.": "今日の予定どおりのセッションです。", "You switched this day. The plan was": "この日は変更済み。元の予定は", "You did this session a day early, so today is recovery.": "このセッションは1日早く実施済みなので、今日は回復の日です。", "The plan is Push on Tuesday, Pull on Thursday, Legs on Saturday. Every other day is recovery. Change a day only to make up a missed session or to train a day early.": "予定は火曜プッシュ、木曜プル、土曜レッグ。それ以外の日は回復。変更するのは、未実施のセッションを取り戻すときか、1日早く行うときだけ。", "Session time": "セッション時間"});

/* Six slots a day. Training days carry the carbs around the 20:00 session;
   rest days hold protein and drop starch. [time, slot, detail, kcal, protein] */
const SLOT_T=['07:00','10:30','12:30','18:15','21:40','23:00'];
const SLOT_R=['07:00','10:30','12:30','16:00','19:30','21:45'];
const NAMES =['Breakfast','Mid-morning','Lunch','Mid-afternoon','Dinner','Evening'];
/* Pools per slot. A day takes one from each by its position in the plan; the pool sizes share no
   common factor, so the breakfast/lunch/dinner combination does not repeat inside the 90 days.
   Every item sits close to its slot's calories and protein so any combination scores the same. */
const TB=[ /* training breakfast ≈ 600 kcal / 40 g */
  ['70 g oats in milk, 1 scoop whey, banana, 15 g peanut butter',600,42],['4-egg omelette, spinach, 2 slices wholegrain toast',560,38],
  ['70 g oats in milk, 1 scoop whey, banana, 20 g walnuts',620,40],['Rice bowl: 200 g rice, 3 scrambled eggs, 80 g salmon flakes, miso soup',620,40],
  ['2 slices wholegrain toast, 150 g smoked chicken breast, 2 eggs, orange',590,45],['300 g Greek yogurt, 60 g granola, banana, 1 scoop whey',610,45],
  ['Protein pancakes: 60 g oats, 2 eggs, 1 scoop whey, blueberries, honey',600,42]];
const TL=[ /* training lunch ≈ 650 / 48 */
  ['180 g chicken breast, 150 g rice, peppers, kimchi',650,50],['180 g ground chicken, 150 g rice, cabbage, ginger + soy',640,48],
  ['180 g lean beef, 150 g rice, onion + peppers',660,46],['180 g salmon, 150 g rice, miso soup, cucumber salad',670,45],
  ['200 g pork loin (fat trimmed), 150 g rice, shredded cabbage, ginger sauce',660,48],['180 g chicken breast, 200 g cooked soba, spinach, soft egg',640,52]];
const TD=[ /* training dinner ≈ 650 / 50 */
  ['180 g lean beef, 150 g potatoes, spinach — straight after the gym',650,48],['200 g cod, 150 g rice, broccoli, sesame — straight after the gym',620,50],
  ['200 g roast chicken, 180 g potatoes, roasted vegetables — straight after the gym',680,55],
  ['200 g chicken thigh (skin off), 150 g rice, stir-fried vegetables — straight after the gym',660,50],
  ['180 g tuna steak or sashimi, 150 g rice, edamame, greens — straight after the gym',630,55]];
const TS=[ /* training snacks: mid-morning / pre-workout / evening */
  [['200 g Greek yogurt + 10 g almonds',190,21],['1 scoop whey in 250 ml milk',220,32],['2 boiled eggs + mandarin',190,13]],
  [['Apple + 3 rice cakes with honey — fuel for the session',220,3],['Banana + 2 rice cakes with jam — fuel for the session',230,3],['Onigiri (plain or salmon) + black coffee — fuel for the session',200,5]],
  [['150 g cottage cheese, then lights out',150,20],['Casein or whey in water + 10 g almonds',180,25],['200 g Greek yogurt with cinnamon',130,20]]];
const RB=[ /* rest breakfast ≈ 450 / 30 */
  ['3 eggs + 2 whites, 1 slice wholegrain toast, ½ avocado',450,32],['250 g Greek yogurt, 30 g granola, blueberries',450,30],
  ['Smoothie: 1 scoop whey, 250 ml milk, blueberries, spinach, 15 g oats',400,38],['3 eggs in tomato + pepper sauce, 1 slice wholegrain',480,26],
  ['3-egg omelette with mushrooms + spinach, 2 slices wholegrain toast',470,30],['200 g cottage cheese, berries, 20 g walnuts, 2 rice cakes',450,30],
  ['100 g smoked salmon, 2 eggs, ½ avocado, tomato',470,34],['Tofu scramble: 200 g firm tofu, 2 eggs, spinach, 1 slice wholegrain',440,34]];
const RL=[ /* rest lunch ≈ 540 / 50 */
  ['180 g chicken breast, big salad, 100 g chickpeas, olive oil + lemon',550,52],['2 tins tuna, 1 slice wholegrain, cucumber + tomato salad',480,48],
  ['Leftover chicken 180 g, big salad, 100 g lentils',540,50],['150 g salmon, 120 g rice, edamame, cucumber',600,42],
  ['200 g chicken breast, roasted peppers + courgette, 100 g quinoa',540,52],['180 g lean beef strips, big salad, ½ avocado, lemon',560,46],
  ['2 packs salad chicken (220 g), 150 g edamame, cucumber + tomato',500,58],['200 g white fish, steamed vegetables, 130 g rice, ponzu',530,46],
  ['200 g firm tofu + 100 g chicken, stir-fried cabbage + bean sprouts',520,48]];
const RD=[ /* rest dinner ≈ 590 / 48 */
  ['170 g salmon, broccoli + mushrooms, 120 g sweet potato',600,40],['200 g chicken thigh (skin off), roasted cauliflower, 100 g quinoa',600,50],
  ['200 g turkey or chicken meatballs, courgette noodles, tomato sauce',560,52],['180 g lean beef steak, asparagus + mushrooms, 100 g potatoes',560,46],
  ['Chicken hot pot: 200 g chicken, tofu, cabbage, mushrooms, ponzu',560,52],['180 g grilled mackerel or salmon, spinach, 80 g rice',570,40],
  ['200 g pork tenderloin, roasted broccoli + carrots, 120 g sweet potato',590,50]];
const FREE_MEAL=['Free meal — under 800 kcal, protein in it, no alcohol',800,40];
const RS=[ /* rest snacks: mid-morning / mid-afternoon / evening */
  [['1 scoop whey in water + apple',210,26],['250 g Greek yogurt + berries',190,24],['Salad chicken (110 g) + banana',200,25]],
  [['2 boiled eggs, or 150 g edamame',160,14],['150 g cottage cheese + 10 g almonds',180,21],['Protein bar: under 180 kcal, 15 g protein or more',170,15]],
  [['Casein or whey in water',130,25],['150 g cottage cheese with cinnamon',140,20],['200 g Greek yogurt with cinnamon',130,20]]];
const TRAIN_POS={2:0,4:1,6:2}, REST_POS={0:0,1:1,3:2,5:3};
/* ===================== food icons =====================
   Small line icons for what is on the plate. FOOD_ICON is drawn on a 24 grid in the same stroke as the
   tab icons; FOOD_KEY maps words in the English meal line (the key, never the translation) to an icon.
   foodIcons(line) returns up to four, in the order the foods are written. */
const FOOD_ICON={
  free:'<circle cx="12" cy="12" r="4.5"/><path d="M4.5 5v14M3 5v3a1.5 1.5 0 003 0V5M20 5v14M20 5c-1.6 1-2.2 3-2.2 6H20"/>',
  oats:'<path d="M3 11h18a9 9 0 01-18 0z"/><circle cx="8.5" cy="7.5" r=".600"/><circle cx="12" cy="6.2" r=".600"/><circle cx="15.5" cy="7.5" r=".600"/>',
  egg:'<path d="M12 3c3.5 0 6 5 6 9.5a6 6 0 01-12 0C6 8 8.5 3 12 3z"/>',
  chicken:'<path d="M14.5 3.5a5.5 5.5 0 013.9 9.4c-2.1 2.1-5.2 2.1-7.3.400l-1.4-1.4c-1.7-2.1-1.7-5.2.400-7.3a5.5 5.5 0 014.4-1.1z"/><path d="M10.4 12.6L7.3 15.7"/><path d="M7.3 15.7a1.6 1.6 0 11-1.5 2.5 1.6 1.6 0 11-1-2.5 1.6 1.6 0 012.5-1z"/>',
  steak:'<path d="M4.5 9.5C4.5 6 8 4 12.5 4S20 6.5 20 10.5 16.5 20 12 20 4.5 15 4.5 9.5z"/><circle cx="10" cy="10" r="1.7"/>',
  fish:'<path d="M2.5 12C5.5 8 9 6.5 12.5 6.5S18 9 19 12c-1 3-3 5.5-6.5 5.5S5.5 16 2.5 12z"/><path d="M19 12l3-3v6z"/><circle cx="7.5" cy="11.3" r=".600"/>',
  rice:'<path d="M3 12h18a9 9 0 01-18 0z"/><path d="M6 12a6 5 0 0112 0"/>',
  onigiri:'<path d="M12 4c1.5 0 2.5 1 3.5 3l3 5.5c1.5 3-.500 6.5-4 6.5h-5c-3.5 0-5.5-3.5-4-6.5l3-5.5c1-2 2-3 3.5-3z"/><path d="M9.5 19v-4h5v4"/>',
  ricecake:'<ellipse cx="12" cy="8.5" rx="7" ry="3"/><path d="M5 8.5v6c0 1.7 3.1 3 7 3s7-1.3 7-3v-6"/>',
  potato:'<path d="M7.5 5.5c3-2 8-1 10 2.5s1.5 8-2.5 10-9 .500-10-3.5 0-7.5 2.5-9z"/><circle cx="10" cy="10" r=".600"/><circle cx="14" cy="12.5" r=".600"/><circle cx="10.5" cy="15" r=".600"/>',
  leaf:'<path d="M5 19C5 10 10 5 19 5c0 9-5 14-14 14z"/><path d="M5 19l9-9"/>',
  bread:'<path d="M5 9a3 3 0 013-3h8a3 3 0 013 3c0 1-.500 2-1 2.5V18H6v-6.5C5.5 11 5 10 5 9z"/>',
  cup:'<path d="M6 8.5h12L16.5 20h-9z"/><path d="M5 8.5h14M9 5.5h6"/>',
  shaker:'<path d="M8 8.5h8L15 20H9z"/><path d="M7 8.5v-2h10v2M10 6.5v-2h4v2M9.5 13.5h5"/>',
  banana:'<path d="M5 5.5c1 7 6 11 14 11.5-2 2.2-5 3-8 2C6 17.5 4 12 5 5.5z"/>',
  apple:'<path d="M12 8c-2-2-6-1-6 4 0 4 3 8 6 7 3 1 6-3 6-7 0-5-4-6-6-4z"/><path d="M12 8c0-2 1-3.2 2.5-4"/>',
  berries:'<circle cx="8" cy="14.5" r="3.4"/><circle cx="15.7" cy="15" r="3.4"/><circle cx="12" cy="8" r="3.4"/>',
  nuts:'<path d="M12 4c4 3 5.2 8 3.2 12-1.2 2.2-5.2 2.2-6.4 0C6.8 12 8 7 12 4z"/><path d="M12 8.5v7"/>',
  avocado:'<path d="M12 3c2 0 3 2 3.5 4.5C16 10 18 12 18 15a6 6 0 01-12 0c0-3 2-5 2.5-7.5C9 5 10 3 12 3z"/><circle cx="12" cy="14.5" r="2.4"/>',
  pod:'<path d="M3.5 15.5C6 8 12 5 20.5 5.5 19 13 13 18.5 3.5 15.5z"/><circle cx="9" cy="13.2" r="1.1"/><circle cx="12.5" cy="10.7" r="1.1"/><circle cx="16" cy="8.5" r="1.1"/>',
  tofu:'<path d="M4 9l8-4 8 4v7l-8 4-8-4z"/><path d="M4 9l8 4 8-4M12 13v7"/>',
  noodles:'<path d="M3 12h18a9 9 0 01-18 0z"/><path d="M13.5 12L18.5 3M16.5 12l4.5-7.5"/>',
  soup:'<path d="M3 12h18a9 9 0 01-18 0z"/><path d="M8 8.5c0-1.2 1.2-1.2 1.2-2.5M12 8.5c0-1.2 1.2-1.2 1.2-2.5M16 8.5c0-1.2 1.2-1.2 1.2-2.5"/>',
  coffee:'<path d="M5 9.5h11v4.5a5 5 0 01-5 5h-1a5 5 0 01-5-5z"/><path d="M16 10.5h1.5a2.4 2.4 0 010 4.8H16M8.5 6.5c0-1.2 1.2-1.2 1.2-2.5M12 6.5c0-1.2 1.2-1.2 1.2-2.5"/>',
  bar:'<rect x="3" y="8.5" width="18" height="7" rx="1.5"/><path d="M8.5 8.5v7M13.5 8.5v7"/>',
  mushroom:'<path d="M4 12a8 7 0 0116 0z"/><path d="M10 12v5a2 2 0 004 0v-5"/>',
  pork:'<path d="M7 8.2L5.6 3.6l4.3 2.6zM17 8.2l1.4-4.6-4.3 2.6z"/><circle cx="12" cy="13" r="7"/><ellipse cx="12" cy="15.3" rx="3.1" ry="2.2"/><circle cx="10.9" cy="15.3" r=".55"/><circle cx="13.1" cy="15.3" r=".55"/><circle cx="9" cy="11" r=".6"/><circle cx="15" cy="11" r=".6"/>',
  orange:'<circle cx="12" cy="13.500" r="6.500"/><path d="M12 7c.400-1.700 1.800-2.800 3.600-2.800 0 1.700-1.500 2.800-3.600 2.800z"/><circle cx="12" cy="15.500" r=".600"/>',
  mandarin:'<circle cx="12" cy="12" r="7.5"/><circle cx="12" cy="12" r="5.4"/><path d="M12 6.6v10.8M6.6 12h10.8M8.2 8.2l7.6 7.6M15.8 8.2l-7.6 7.6"/>',
  lemon:'<path d="M3.500 12C5 8 8 6 12 6s7 2 8.500 6C19 16 16 18 12 18s-7-2-8.500-6z"/><path d="M2.500 12h1M20.500 12h1M9 10.500c.800-.800 1.800-1.200 3-1.200"/>',
  strawberry:'<path d="M12 8c3.600 0 6.200 1.500 6.200 4.600 0 3.400-3.600 7.400-6.200 7.400s-6.200-4-6.200-7.400C5.800 9.500 8.400 8 12 8z"/><path d="M8.800 6.300L12 8l3.200-1.700M12 8V4.800"/><circle cx="10" cy="12" r=".550"/><circle cx="14" cy="12" r=".550"/><circle cx="12" cy="15.200" r=".550"/>',
  broccoli:'<circle cx="8.3" cy="10" r="3.1"/><circle cx="15.7" cy="10" r="3.1"/><circle cx="12" cy="6.8" r="3.1"/><path d="M9.8 12.8l.7 7.2h3l.7-7.2M12 13v4"/>',
  pepper:'<path d="M6.8 10c0-2 1.4-3.2 2.9-3.2 1 0 1.5.6 2.3.6s1.3-.6 2.3-.6c1.5 0 2.9 1.2 2.9 3.2 0 4.2-1.4 10-5.2 10S6.8 14.2 6.8 10z"/><path d="M12 7.4V5c0-.9.6-1.6 1.7-1.6"/>',
  cucumber:'<path d="M5.6 18.4c-1.6-1.6-1-4.2 1.6-6.8l4.4-4.4c2.6-2.6 5.2-3.2 6.8-1.6s1 4.2-1.6 6.8l-4.4 4.4c-2.6 2.6-5.2 3.2-6.8 1.6z"/><circle cx="9.3" cy="13.4" r=".55"/><circle cx="12" cy="10.7" r=".55"/><circle cx="14.7" cy="8.6" r=".55"/>',
  cabbage:'<circle cx="12" cy="12.5" r="7.5"/><path d="M12 5c-2.6 2.6-2.6 12.4 0 15M12 5c2.6 2.6 2.6 12.4 0 15M4.9 10.4c3 1.1 11.2 1.1 14.2 0"/>',
  carrot:'<path d="M14.6 6.8c1.6-.2 2.8 1 2.6 2.6L6.3 19.6c-.7.6-1.6-.3-1-1z"/><path d="M16.4 7.6l3.2-3.2M16.4 7.6l.4-4.2M16.4 7.6l4.2.4M9.2 14.2l1.3 1.3M11.8 11.4l1.1 1.1"/>',
  tomato:'<circle cx="12" cy="13.5" r="6.3"/><path d="M12 7.2c-1-1.2-2.6-1.2-3.6-.500M12 7.2c1-1.2 2.6-1.2 3.6-.500M12 7.2V4.5"/>'
};
/* one colour per kind of food, so a plate reads at a glance: warm reds for meat, blue for fish,
   yellow for egg, amber for carbs, green for vegetables, purple and pink for fruit, pale blue for dairy */
const FOOD_COL={
  chicken:'#FF9B7A', steak:'#FF6257', pork:'#FF9EC0', fish:'#6EC4FF', egg:'#FFD666', tofu:'#EADFC8', pod:'#8FE08A',
  rice:'#F4C27A', onigiri:'#F4C27A', ricecake:'#F4C27A', bread:'#E9A85C', oats:'#E9B872', potato:'#D9A066', noodles:'#F0B45E',
  leaf:'#6FDB8C', broccoli:'#3FCB6B', pepper:'#FF6A3D', cucumber:'#9BE06A', cabbage:'#C4EC7A', carrot:'#FF8A3D', avocado:'#A6D96A', mushroom:'#D8B99A', tomato:'#FF6B5E',
  banana:'#FFE35C', apple:'#FF7A90', berries:'#8FA8FF', strawberry:'#FF5C7A', orange:'#FF9838', mandarin:'#FFB648', lemon:'#F6F04A',
  cup:'#A9D8FF', shaker:'#C9A8FF', nuts:'#D99A5B', soup:'#FFA94D', coffee:'#C99A6B', bar:'#E6C07A', free:'#FF2A3C'
};
const FOOD_KEY=[
  ['free',/^free meal/], ['bar',/protein bar/], ['oats',/oats|granola|pancake/], ['egg',/eggs?\b|omelette/], ['chicken',/chicken|turkey/], ['steak',/beef/], ['pork',/pork/],
  ['fish',/salmon|\bcod\b|tuna|mackerel|white fish|sashimi/], ['onigiri',/onigiri/], ['ricecake',/rice cakes?/], ['rice',/\brice\b(?! cake)|quinoa/], ['potato',/potato/],
  ['leaf',/spinach|salad(?! chicken)|greens|vegetables|asparagus|courgette/], ['broccoli',/broccoli|cauliflower/], ['pepper',/peppers?\b/], ['cucumber',/cucumber/], ['cabbage',/cabbage|kimchi|bean sprouts/], ['carrot',/carrot/], ['bread',/toast|wholegrain/], ['cup',/yogurt|cottage cheese/],
  ['shaker',/whey|casein|smoothie/], ['banana',/banana/], ['apple',/apple/], ['orange',/orange/], ['mandarin',/mandarin/], ['lemon',/lemon/], ['berries',/blueberries/], ['strawberry',/(?<!blue)berries/], ['nuts',/almonds?|walnuts?|peanut/], ['avocado',/avocado/],
  ['pod',/edamame|chickpeas|lentils/], ['tofu',/tofu/], ['noodles',/soba|noodles/], ['soup',/miso|hot pot/], ['coffee',/coffee/], ['mushroom',/mushroom/], ['tomato',/tomato/]
];
function foodKeys(line){
  const s=String(line||'').toLowerCase(), hit=[];
  FOOD_KEY.forEach(([k,re])=>{ const m=re.exec(s); if(m) hit.push([m.index,k]); });
  return hit.sort((a,b)=>a[0]-b[0]).map(h=>h[1]).filter((k,i,a)=>a.indexOf(k)===i).slice(0,5);
}
const foodIcons = line => { const ks=foodKeys(line); return ks.length ? `<span class="food-ic" aria-hidden="true">${ks.map(k=>`<svg viewBox="0 0 24 24" data-f="${k}" style="--fc:${FOOD_COL[k]||'#F2EFE8'}">${FOOD_ICON[k]}</svg>`).join('')}</span>` : ''; };

/* ===================== food: rest-day switch, swaps, shopping list =====================
   Food follows the session, with two exceptions on a lifting day:
   - nothing logged and no session started by 21:00 (or any later day): food drops to rest-day amounts;
   - r.food pins it by hand: 'rest' (skipping the gym) or 'train' (training late).
   r.swap = { 't2':3, 'r0':1 } picks another option from the same slot's pool ('t'/'r' = training/rest menu,
   then the slot number). Pools hold meals of near-equal calories, so a swap never moves the day's total much. */
const T3=(en,es,ja)=>{ if(!(en in I18N.es)) I18N.es[en]=es; if(!(en in I18N.ja)) I18N.ja[en]=ja; return en; };
const liftedOn = r => !!(r && Object.values(r.sets||{}).some(v=>v.some(Boolean)));
function foodAuto(d){
  if(sessionFor(d).key==='rest') return false;
  const r=state.d[ymd(d)];
  if(liftedOn(r) || (r && r.gym && r.gym.start)) return false;
  const cut=new Date(d); cut.setHours(21,0,0,0);
  return new Date()>=cut;
}
function foodIsTrain(d){
  if(sessionFor(d).key==='rest') return false;
  const f=(state.d[ymd(d)]||{}).food;
  if(f==='rest') return false;
  if(f==='train') return true;
  return !foodAuto(d);
}
const mealPools = (train, dow) => train ? [TB,TS[0],TL,TS[1],TD,TS[2]] : [RB,RS[0],RL,RS[1], dow===0?[FREE_MEAL]:RD, RS[2]];

/* --- shopping list: the next 7 days of meals, added up --- */
const SHOP_CAT=[
  ['meat', T3('Meat and fish','Carne y pescado','肉・魚'), 'chicken'],
  ['dairy',T3('Eggs and dairy','Huevos y lácteos','卵・乳製品'), 'egg'],
  ['carb', T3('Rice, bread and grains','Arroz, pan y cereales','米・パン・穀物'), 'rice'],
  ['veg',  T3('Vegetables','Verduras','野菜'), 'leaf'],
  ['fruit',T3('Fruit','Fruta','果物'), 'apple'],
  ['other',T3('Pantry and extras','Despensa y extras','調味料・その他'), 'nuts']
];
/* [regex on the meal text, name, category, how it is counted: g = weight, pc = pieces, use = portions] */
const SHOP=[
  [/salmon flakes/, T3('Salmon flakes','Salmón en copos','鮭フレーク'),'meat','g'],
  [/smoked salmon/, T3('Smoked salmon','Salmón ahumado','スモークサーモン'),'meat','g'],
  [/smoked chicken/,T3('Smoked chicken breast','Pechuga de pollo ahumada','スモークチキン'),'meat','g'],
  [/salad chicken/, T3('Salad chicken','Pollo de ensalada (konbini)','サラダチキン'),'meat','g'],
  [/chicken thigh/, T3('Chicken thigh','Muslo de pollo','鶏もも肉'),'meat','g'],
  [/ground chicken|meatballs|turkey/, T3('Chicken or turkey mince','Carne picada de pollo o pavo','鶏ひき肉'),'meat','g'],
  [/chicken/,       T3('Chicken breast','Pechuga de pollo','鶏むね肉'),'meat','g'],
  [/beef/,          T3('Lean beef','Ternera magra','牛赤身肉'),'meat','g'],
  [/pork/,          T3('Pork loin or tenderloin','Lomo o solomillo de cerdo','豚ロース・ヒレ'),'meat','g'],
  [/mackerel/,      T3('Mackerel','Caballa','サバ'),'meat','g'],
  [/salmon/,        T3('Salmon','Salmón','鮭'),'meat','g'],
  [/\bcod\b|white fish/, T3('White fish (cod)','Pescado blanco (bacalao)','白身魚（タラ）'),'meat','g'],
  [/tins? tuna/,    T3('Tinned tuna','Atún en lata','ツナ缶'),'meat','pc'],
  [/tuna/,          T3('Tuna steak or sashimi','Atún fresco o sashimi','マグロ（刺身）'),'meat','g'],
  [/eggs?\b|omelette|whites/, T3('Eggs','Huevos','卵'),'dairy','pc'],
  [/greek yogurt/,  T3('Greek yogurt','Yogur griego','ギリシャヨーグルト'),'dairy','g'],
  [/cottage cheese/,T3('Cottage cheese','Requesón','カッテージチーズ'),'dairy','g'],
  [/milk/,          T3('Milk','Leche','牛乳'),'dairy','ml'],
  [/whey|casein/,   T3('Whey or casein (scoops)','Proteína en polvo (cacitos)','プロテイン（杯）'),'dairy','pc'],
  [/tofu/,          T3('Firm tofu','Tofu firme','木綿豆腐'),'dairy','g'],
  [/rice cakes?/,   T3('Rice cakes','Tortitas de arroz','ライスケーキ'),'carb','pc'],
  [/onigiri/,       T3('Onigiri','Onigiri','おにぎり'),'carb','pc'],
  [/\brice\b/,      T3('Rice (cooked)','Arroz (cocido)','ごはん'),'carb','g'],
  [/quinoa/,        T3('Quinoa (cooked)','Quinoa (cocida)','キヌア（炊いたもの）'),'carb','g'],
  [/soba/,          T3('Soba (cooked)','Soba (cocida)','そば（ゆでたもの）'),'carb','g'],
  [/sweet potato/,  T3('Sweet potato','Boniato','さつまいも'),'carb','g'],
  [/potato/,        T3('Potatoes','Patatas','じゃがいも'),'carb','g'],
  [/oats/,          T3('Oats','Avena','オートミール'),'carb','g'],
  [/granola/,       T3('Granola','Granola','グラノーラ'),'carb','g'],
  [/wholegrain|toast/, T3('Wholegrain bread (slices)','Pan integral (rebanadas)','全粒粉パン（枚）'),'carb','pc'],
  [/spinach/,       T3('Spinach','Espinacas','ほうれん草'),'veg','use'],
  [/salad\b(?! chicken)|greens/, T3('Salad leaves','Hojas de ensalada','サラダ用の葉物'),'veg','use'],
  [/vegetables/,    T3('Mixed vegetables','Verduras variadas','野菜ミックス'),'veg','use'],
  [/broccoli/,      T3('Broccoli','Brócoli','ブロッコリー'),'veg','use'],
  [/cauliflower/,   T3('Cauliflower','Coliflor','カリフラワー'),'veg','use'],
  [/peppers?\b/,    T3('Peppers','Pimientos','パプリカ'),'veg','use'],
  [/cucumber/,      T3('Cucumber','Pepino','きゅうり'),'veg','use'],
  [/cabbage/,       T3('Cabbage','Col','キャベツ'),'veg','use'],
  [/bean sprouts/,  T3('Bean sprouts','Brotes de soja','もやし'),'veg','use'],
  [/courgette/,     T3('Courgette','Calabacín','ズッキーニ'),'veg','use'],
  [/asparagus/,     T3('Asparagus','Espárragos','アスパラガス'),'veg','use'],
  [/mushrooms?/,    T3('Mushrooms','Champiñones','きのこ'),'veg','use'],
  [/carrots?/,      T3('Carrots','Zanahorias','にんじん'),'veg','use'],
  [/onion/,         T3('Onion','Cebolla','玉ねぎ'),'veg','use'],
  [/tomato(?! sauce)/, T3('Tomatoes','Tomates','トマト'),'veg','use'],
  [/edamame/,       T3('Edamame','Edamame','枝豆'),'veg','g'],
  [/chickpeas/,     T3('Chickpeas','Garbanzos','ひよこ豆'),'veg','g'],
  [/lentils/,       T3('Lentils','Lentejas','レンズ豆'),'veg','g'],
  [/kimchi/,        T3('Kimchi','Kimchi','キムチ'),'veg','use'],
  [/banana/,        T3('Bananas','Plátanos','バナナ'),'fruit','pc'],
  [/apple/,         T3('Apples','Manzanas','りんご'),'fruit','pc'],
  [/orange/,        T3('Oranges','Naranjas','オレンジ'),'fruit','pc'],
  [/mandarin/,      T3('Mandarins','Mandarinas','みかん'),'fruit','pc'],
  [/lemon/,         T3('Lemons','Limones','レモン'),'fruit','pc'],
  [/avocado/,       T3('Avocados','Aguacates','アボカド'),'fruit','pc'],
  [/blueberries/,   T3('Blueberries','Arándanos','ブルーベリー'),'fruit','use'],
  [/berries/,       T3('Berries','Frutos rojos','ベリー類'),'fruit','use'],
  [/walnuts/,       T3('Walnuts','Nueces','くるみ'),'other','g'],
  [/almonds/,       T3('Almonds','Almendras','アーモンド'),'other','g'],
  [/peanut butter/, T3('Peanut butter','Crema de cacahuete','ピーナッツバター'),'other','g'],
  [/protein bar/,   T3('Protein bars','Barritas de proteína','プロテインバー'),'other','pc'],
  [/miso/,          T3('Miso','Miso','味噌'),'other','use'],
  [/tomato sauce/,  T3('Tomato sauce','Salsa de tomate','トマトソース'),'other','use'],
  [/ponzu/,         T3('Ponzu','Ponzu','ポン酢'),'other','use'],
  [/\bsoy\b/,       T3('Soy sauce','Salsa de soja','しょうゆ'),'other','use'],
  [/ginger/,        T3('Ginger','Jengibre','しょうが'),'other','use'],
  [/sesame/,        T3('Sesame','Sésamo','ごま'),'other','use'],
  [/olive oil/,     T3('Olive oil','Aceite de oliva','オリーブオイル'),'other','use'],
  [/honey/,         T3('Honey','Miel','はちみつ'),'other','use'],
  [/\bjam\b/,       T3('Jam','Mermelada','ジャム'),'other','use'],
  [/cinnamon/,      T3('Cinnamon','Canela','シナモン'),'other','use'],
  [/coffee/,        T3('Coffee','Café','コーヒー'),'other','use']
];
/* one meal line → [[item index, amount, unit]] where unit is g, ml or pc ('use' items count one per meal) */
function shopParse(line){
  let s=String(line||'').toLowerCase();
  if(/^free meal/.test(s)) return [];
  s=s.split(' — ')[0].replace(/^(rice bowl|protein pancakes|smoothie|tofu scramble|chicken hot pot):\s/,'').replace(/\((?![^)]*\d)[^)]*\)/g,' ');   /* notes, "Rice bowl:", (fat trimmed) */
  s=s.replace(/(\S+(?: \S+)?) or [^,+]*/g,'$1');                                      /* "mackerel or salmon" → the first */
  const out=[];
  s.split(/,|\s\+\s/).forEach(part=>{
    const p=part.trim(); if(!p) return;
    const hits=[];
    SHOP.forEach((it,ix)=>{ const m=it[0].exec(p); if(m && !hits.some(h=>m.index<h.end && m.index+m[0].length>h.at)) hits.push({ix,at:m.index,end:m.index+m[0].length}); });
    hits.sort((a,b)=>a.at-b.at);
    const qs=[...p.matchAll(/(\d+(?:\.\d+)?|½)(?:-|\s?)(g|ml)?\b/g)].map(m=>({at:m.index,v:m[1]==='½'?0.5:parseFloat(m[1]),u:m[2]||'pc'}));
    let used=-1;
    hits.forEach((h,hi)=>{
      const kind=SHOP[h.ix][3], next=hits[hi+1]?hits[hi+1].at:1e9;
      const before=qs.filter(x=>x.at>used && x.at<h.at), after=qs.filter(x=>x.at>=h.end && x.at<next && x.u!=='pc');
      /* weights may sit before or after the name ("Leftover chicken 180 g"); a count only ever comes before it */
      const q = (kind==='g'||kind==='ml') ? (before.filter(x=>x.u!=='pc').pop() || after[0] || before.pop() || null) : (before.pop() || null);
      if(q && q.at<h.at) used=q.at;
      if(kind==='use') out.push([h.ix,1,'use']);
      else if(q && (q.u==='g'||q.u==='ml')) out.push([h.ix,q.v,q.u]);
      else if(kind==='pc') out.push([h.ix,q?q.v:1,'pc']);
      else if(q) out.push([h.ix,q.v,'pc']);
      else out.push([h.ix,1,'use']);
    });
  });
  return out;
}
function shopList(from, days){
  const tot={};
  for(let n=0;n<days;n++){
    const d=addDays(from,n);
    mealsFor(d).forEach(m=>{ shopParse(m[2]).forEach(([ix,v,u])=>{
      const it=(tot[ix]=tot[ix]||{g:0,ml:0,pc:0,use:0});
      it[u]+= (u==='g'||u==='ml') ? v*(m[5]||1) : v;
    }); });
  }
  return tot;
}
const shopAmt = a => {
  const parts=[];
  if(a.g) parts.push(a.g>=1000 ? (Math.round(a.g/100)/10)+' kg' : Math.round(a.g/10)*10+' g');
  if(a.ml) parts.push(a.ml>=1000 ? (Math.round(a.ml/100)/10)+' L' : Math.round(a.ml/10)*10+' ml');
  if(a.pc) parts.push('× '+(Math.round(a.pc*2)/2));
  if(a.use) parts.push(a.use+' '+t(a.use===1?'meal':'meals'));
  return parts.join(' + ');
};
T3('meal','comida','食'); T3('meals','comidas','食');
T3('Shopping list','Lista de la compra','買い物リスト'); T3('next 7 days','próximos 7 días','今後7日間');
T3('Everything on the menu from today to','Todo lo del menú desde hoy hasta el','今日から次の日までの献立すべて：');
T3('Ticks are kept on this phone only.','Las marcas se guardan solo en este teléfono.','チェックはこの端末にのみ保存されます。');
T3('Swap','Cambiar','入れ替え'); T3('Swap this meal for another with the same calories','Cambiar esta comida por otra con las mismas calorías','同じカロリーの別メニューに入れ替える');
T3('Rest-day food today','Hoy comida de día de descanso','今日は休養日の食事');
T3('No session logged by 21:00, so food is on rest-day amounts.','No hay sesión registrada a las 21:00, así que la comida pasa a cantidades de día de descanso.','21時までにセッションの記録がないため、食事を休養日の量に切り替えました。');
T3('Training late','Entreno tarde','遅れてトレーニング');
T3('Skipping the gym today? Switch to rest-day food.','¿Hoy no vas al gimnasio? Cambia a comida de día de descanso.','今日はジムを休む？休養日の食事に切り替える。');
T3('Switch','Cambiar','切り替え');
T3('Food set to rest-day amounts for today.','Comida en cantidades de día de descanso para hoy.','今日は休養日の量に設定済み。');
T3('Back to training food','Volver a comida de entreno','トレーニング日の食事に戻す');
T3('Training food kept for tonight.','Se mantiene la comida de entreno esta noche.','今夜はトレーニング日の食事のまま。');
T3('Undo','Deshacer','元に戻す');

function renderFoodMode(host, d, r){
  if(sessionFor(d).key==='rest') return;
  const auto=foodAuto(d), f=r.food;
  let msg, btn, act;
  if(f==='rest'){ msg='Food set to rest-day amounts for today.'; btn='Back to training food'; act=()=>{ delete r.food; }; }
  else if(f==='train' && auto){ msg='Training food kept for tonight.'; btn='Undo'; act=()=>{ delete r.food; }; }
  else if(auto){ msg='No session logged by 21:00, so food is on rest-day amounts.'; btn='Training late'; act=()=>{ r.food='train'; }; }
  else if(ymd(d)===ymd(new Date())){ msg='Skipping the gym today? Switch to rest-day food.'; btn='Switch'; act=()=>{ r.food='rest'; }; }
  else return;
  const el=document.createElement('div'); el.className='row fmode'+(auto||f==='rest'?' on':'');
  el.innerHTML=`<span class="txt"><span class="s">${t(msg)}</span></span><button class="act">${t(btn)}</button>`;
  el.querySelector('button').onclick=()=>{ act(); save(); renderAll(); };
  host.appendChild(el);
}
let shopOpen=false;
function renderShop(){
  const host=$('shop'); if(!host) return;
  const from=new Date(); from.setHours(12,0,0,0);
  const to=addDays(from,6), key='hr-shop-'+ymd(from);
  let ticks={}; try{ ticks=JSON.parse(localStorage.getItem(key)||'{}')||{}; }catch(e){ ticks={}; }
  const tot=shopList(from,7);
  const ids=Object.keys(tot).map(Number);
  const done=ids.filter(i=>ticks[i]).length;
  const day=d=> LANG==='ja' ? (d.getMonth()+1)+'月'+d.getDate()+'日' : d.getDate()+' '+d.toLocaleDateString(LANG==='es'?'es-ES':'en-GB',{month:'short'});
  host.innerHTML=`<button class="warm-tog shop-tog" id="shopTog" aria-expanded="${shopOpen}" aria-controls="shopBody"><h3 class="disp">${t('Shopping list')}</h3><span class="meta">${t('next 7 days')} · ${done} / ${ids.length}</span><span class="chev" aria-hidden="true"></span></button>
    <div class="card shop-body" id="shopBody" ${shopOpen?'':'hidden'}>
      <p class="hint shop-hint">${t('Everything on the menu from today to')} ${day(to)}. ${t('Ticks are kept on this phone only.')}</p>
      ${SHOP_CAT.map(([c,label,ic])=>{
        const rows=ids.filter(i=>SHOP[i][2]===c).sort((a,b)=>a-b);
        if(!rows.length) return '';
        return `<div class="shop-cat" style="--fc:${FOOD_COL[ic]}"><div class="shop-h"><svg viewBox="0 0 24 24" aria-hidden="true">${FOOD_ICON[ic]}</svg>${t(label)}</div>`+
          rows.map(i=>`<label class="shop-it${ticks[i]?' done':''}"><input type="checkbox" class="cb" data-i="${i}" ${ticks[i]?'checked':''}><span class="nm">${t(SHOP[i][1])}</span><span class="am mono">${shopAmt(tot[i])}</span></label>`).join('')+'</div>';
      }).join('')}
    </div>`;
  $('shopTog').onclick=()=>{ shopOpen=!shopOpen; renderShop(); };
  host.querySelectorAll('.shop-it input').forEach(cb=>{ cb.onchange=()=>{
    if(cb.checked) ticks[cb.dataset.i]=1; else delete ticks[cb.dataset.i];
    try{ localStorage.setItem(key, JSON.stringify(ticks)); }catch(e){}
    renderShop(); }; });
}

function mealsFor(d){
  const dow=d.getDay(), train=foodIsTrain(d);
  const i=Math.max(0,dayIndex(d)), wk=Math.floor(i/7);
  const j = train ? wk*3+(TRAIN_POS[dow]!==undefined?TRAIN_POS[dow]:dow%3) : wk*4+(REST_POS[dow]!==undefined?REST_POS[dow]:dow%4);
  const base=[j,j,j,j+1,j,j+2], pools=mealPools(train,dow), sw=(state.d[ymd(d)]||{}).swap||{}, tag=train?'t':'r';
  const tm = train ? SLOT_T : SLOT_R, T=targets(), f=train?T.f:T.fr;
  return pools.map((P,x)=>{
    const v = sw[tag+x]!=null ? sw[tag+x] : base[x], ii=((v%P.length)+P.length)%P.length, m=P[ii];
    /* [time, slot name, meal, kcal, protein, portion factor, option index, options in slot, swap key] */
    return [tm[x], (train&&x===3)?'Pre-workout':NAMES[x], m[0], f===1?m[1]:Math.round(m[1]*f/5)*5, f===1?m[2]:Math.round(m[2]*f), f, ii, P.length, tag+x];
  });
}

/* gym slot by weekday — evening beats the heat, early enough to protect sleep */
const GYM = { 2:['20:00','21:15'], 4:['20:00','21:15'], 6:['20:00','21:15'] };
const BEDTIME = { 2:'23:30', 4:'23:30', 6:'23:30', 0:'22:45', 1:'22:45', 3:'22:45', 5:'23:00' };
const KCAL = { train:['2,450 kcal','175 g P','250 g C','70 g F'], rest:['2,050 kcal','175 g P','160 g C','72 g F'] };

/* Exercise pictograms. 48×48 viewBox, stroke-only, one weight.
   body = figure strokes (bone), gear = equipment strokes (muted). */
const PICTO = {
  'bench press': { body:'M14 30 L34 30 L40 38 L40 44 M18 30 L18 16 M24 30 L24 16', head:[10,30], gear:'M4 34 H40 M8 34 V44 M36 34 V44 M6 16 H30 M8 12 V20 M28 12 V20' },
  'incline press': { body:'M28 22 L16 36 L10 44 M26 24 L18 10 M30 20 L34 8', head:[32,18], gear:'M4 44 H44 M8 44 L32 18 M14 7 H22 M16 4 V10 M20 4 V10 M30 5 H38 M32 2 V8 M36 2 V8' },
  'shoulder press': { body:'M24 42 V26 M24 26 L16 30 M24 26 L32 30 M24 26 L18 18 L18 10 M24 26 L30 18 L30 10 M18 42 V34 M30 42 V34', head:[24,14], gear:'M12 10 H24 M24 10 H36 M14 7 V13 M34 7 V13' },
  'lateral raise': { body:'M24 42 V22 M24 22 L10 18 M24 22 L38 18 M20 42 L24 30 L28 42', head:[24,14], gear:'M8 16 V20 M12 15 V21 M36 15 V21 M40 16 V20' },
  'split squat': { body:'M18 10 L18 20 L12 28 L14 40 M18 20 L28 24 L34 34 M18 20 L14 26 M18 20 L22 28', head:[18,6], gear:'M30 34 H44 M32 34 V42 M42 34 V42 M34 32 H40' },
  'leg extension': { body:'M20 14 L20 28 L30 28 L30 40 M20 28 L28 42 M20 18 L26 24', head:[20,8], gear:'M14 28 V44 M14 32 H18 M30 44 H40 M26 42 H40 M38 38 V44' },
  'calf raise standing': { body:'M24 8 V28 M24 28 L20 42 M24 28 L28 42 M24 12 L18 18 M24 12 L30 18', head:[24,4], gear:'M8 44 H40 M14 44 V40 M34 44 V40 M18 36 H30' },
  'calf raise seated': { body:'M16 12 L16 26 L30 26 L30 38 M16 26 L26 38 M16 16 L24 22', head:[16,6], gear:'M10 26 V44 M26 44 H40 M34 40 V44 M24 32 H36' },
  'triceps pushdown': { body:'M24 42 V22 M24 22 L22 30 L30 32 M24 22 L26 30 L34 32 M20 42 L24 32 M28 42 L24 32', head:[24,14], gear:'M36 6 V32 M30 32 L36 30 L38 36' },
  'hanging knee raise': { body:'M24 42 V18 M14 8 L24 18 M34 8 L24 18 M24 30 L34 32 L36 40', head:[24,24], gear:'M8 8 H40' },
  'cable crunch': { body:'M20 18 L22 30 L30 30 L30 40 M22 30 L26 40 M20 18 L12 22 M20 18 L26 20', head:[20,12], gear:'M36 4 V12 M36 12 L26 20 L24 14 M8 40 H40' },
  'pull-up': { body:'M24 42 V20 M14 8 L24 20 M34 8 L24 20 M24 30 L20 42 M24 30 L28 42', head:[24,24], gear:'M8 8 H40 M14 4 V8 M34 4 V8' },
  'row': { body:'M10 16 L26 24 L30 36 M26 24 L36 34 M26 24 L22 32 L16 32 M16 32 L18 38', head:[8,12], gear:'M8 38 H24 M10 32 V44 M22 32 V44 M8 32 H26' },
  'cable row': { body:'M18 16 L18 30 L30 30 L30 40 M18 30 L28 40 M18 18 L28 22', head:[18,10], gear:'M42 22 H32 L28 22 M42 18 V26 M8 40 H40 M14 30 V40' },
  'hip thrust': { body:'M10 26 L20 28 L28 20 L36 22 L38 36 M28 20 L30 32 L22 32', head:[8,22], gear:'M20 10 H36 M22 7 V13 M34 7 V13 M26 16 V20 M6 26 V40 M4 26 H12' },
  'leg curl': { body:'M8 24 L24 24 L34 24 M34 24 L40 14 M24 24 L22 30', head:[6,20], gear:'M4 28 H44 M8 28 V40 M40 28 V40 M42 10 H38 M44 12 V8' },
  'face pull': { body:'M24 42 V22 M24 22 L16 14 L22 14 M24 22 L32 14 L26 14 M20 42 L24 32 L28 42', head:[24,16], gear:'M40 4 V10 M40 10 L30 12 M30 12 L26 10 M30 12 L26 14' },
  'curl': { body:'M24 42 V22 M24 22 L16 30 L18 22 M24 22 L32 30 L30 22 M20 42 L24 32 L28 42', head:[24,14], gear:'M14 20 V24 M20 20 V24 M28 20 V24 M34 20 V24' },
  'hammer curl': { body:'M24 42 V22 M24 22 L16 30 L18 22 M24 22 L32 30 L30 22 M20 42 L24 32 L28 42', head:[24,14], gear:'M16 18 H20 M16 26 H20 M28 18 H32 M28 26 H32' },
  'decline sit-up': { body:'M14 20 L24 28 L32 24 L40 30 M24 28 L30 32 L36 30', head:[12,16], gear:'M8 36 L40 22 M38 20 V26 M10 36 V44 M36 32 H44' },
  'plank': { body:'M8 20 L24 26 L40 32 M8 20 L8 32 M24 26 L28 36 M40 32 L42 40', head:[6,16], gear:'M4 40 H44' },
  'squat': { body:'M24 10 V24 M24 24 L16 32 L18 42 M24 24 L32 32 L30 42 M24 12 L16 10 M24 12 L32 10', head:[24,5], gear:'M8 10 H40 M10 7 V13 M38 7 V13' },
  'romanian deadlift': { body:'M12 14 L24 20 L28 32 L28 42 M24 20 L30 30 L30 42 M24 20 L22 34', head:[10,10], gear:'M14 34 H30 M16 31 V37 M28 31 V37' },
  'leg press': { body:'M16 28 L28 24 M28 24 L34 16 L40 20 M28 24 L36 22 L40 26 M16 28 L20 34', head:[12,26], gear:'M6 36 H26 M8 36 V44 M26 36 L30 22 M40 12 L44 30 M38 10 L46 10' },
  'lunge': { body:'M20 10 V22 M20 22 L12 30 L12 42 M20 22 L30 28 L30 42 M20 14 L16 20 M20 14 L26 20', head:[20,5], gear:'M12 26 V28 M30 24 V26' },
  'ab wheel': { body:'M12 22 L20 28 L30 24 L38 20 M12 22 L12 30 M20 28 L22 36', head:[10,18], gear:'M4 40 H44 M38 20 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0' },
  'hanging leg raise': { body:'M24 42 V18 M14 8 L24 18 M34 8 L24 18 M24 30 L36 26 L42 28', head:[24,24], gear:'M8 8 H40' },
  'walk': { body:'M24 10 V24 M24 24 L18 32 L16 42 M24 24 L30 32 L34 40 M24 14 L18 20 M24 14 L32 18', head:[24,5], gear:'M6 42 H42' },
  'hollow hold': { body:'M10 30 L22 34 L34 30 L42 22 M10 30 L6 22 M22 34 L30 38', head:[8,26], gear:'M4 42 H44' },
  'reverse crunch': { body:'M8 32 L22 32 L28 24 L26 16 M22 32 L18 24 L22 18', head:[6,28], gear:'M4 40 H44' },
  'side plank': { body:'M10 28 L26 24 L42 20 M10 28 L12 36 M26 24 L28 34 M42 20 L44 28', head:[8,24], gear:'M4 40 H44' },
  'dead bug': { body:'M10 30 L22 30 L34 30 M14 30 L10 20 M22 30 L28 20 M30 30 L36 22', head:[8,26], gear:'M4 40 H44' },
  'cat cow': { body:'M10 22 L24 18 L38 22 M12 22 L12 34 M36 22 L36 34', head:[8,18], gear:'M4 40 H44' },
  'band pull-apart': { body:'M24 42 V22 M24 22 L12 20 M24 22 L36 20 M20 42 L24 32 L28 42', head:[24,14], gear:'M12 18 Q24 16 36 18' },
  'arm circles': { body:'M24 42 V22 M24 22 L12 14 M24 22 L36 30 M20 42 L24 32 L28 42', head:[24,14], gear:'M10 8 a8 8 0 1 0 0.1 0' },
  'dead hang': { body:'M24 42 V18 M14 8 L24 18 M34 8 L24 18 M24 30 L22 42 M24 30 L26 42', head:[24,24], gear:'M8 8 H40' },
  'leg swings': { body:'M20 10 V24 M20 24 L20 42 M20 24 L36 30 M20 14 L12 16 M20 14 L28 16', head:[20,5], gear:'M6 42 H40 M34 26 q6 2 8 8' },
  'bike': { body:'M20 14 L28 22 L24 30 L30 36 M28 22 L36 24', head:[18,10], gear:'M14 36 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M38 36 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M14 36 L24 30 L38 36 M36 24 L40 22' },
  'row machine': { body:'M20 16 L20 28 L32 28 L34 38 M20 28 L30 38 M20 18 L30 24', head:[20,10], gear:'M8 38 H42 M38 20 L30 24 M40 16 V24' },
  'stretch': { body:'M20 12 V26 M20 26 L12 34 L12 42 M20 26 L30 32 L36 30 M20 16 L14 20 M20 16 L28 18', head:[20,6], gear:'M4 42 H44' },
  'glute bridge': { body:'M8 28 L20 24 L30 24 L36 32 L36 40 M20 24 L14 36', head:[6,30], gear:'M4 40 H44' },
  'scapular': { body:'M24 42 V18 M16 10 L24 18 M32 10 L24 18 M24 30 L22 42 M24 30 L26 42', head:[24,24], gear:'M8 8 H40 M18 14 l-3 3 M30 14 l3 3' }
};
/* which pictogram an exercise name maps to */
const ALIAS = [
  ['barbell bench','bench press'],['empty bar bench','bench press'],['incline dumbbell','incline press'],['shoulder press','shoulder press'],
  ['lateral raise','lateral raise'],['split squat','split squat'],['leg extension','leg extension'],['standing calf','calf raise standing'],
  ['bodyweight calf','calf raise standing'],['seated calf','calf raise seated'],['pushdown','triceps pushdown'],['hanging knee','hanging knee raise'],
  ['hanging leg','hanging leg raise'],['cable crunch','cable crunch'],['pull-up or lat','pull-up'],['scapular pull','scapular'],['scapular push','scapular'],
  ['chest-supported row','row'],['cable row','cable row'],['hip thrust','hip thrust'],['leg curl','leg curl'],['face pull','face pull'],
  ['hammer curl','hammer curl'],['dumbbell curl','curl'],['decline sit','decline sit-up'],['side plank','side plank'],['plank','plank'],
  ['back squat','squat'],['empty bar squat','squat'],['bodyweight squat','squat'],['romanian','romanian deadlift'],['leg press','leg press'],
  ['lunge','lunge'],['ab wheel','ab wheel'],['easy movement','walk'],['walk','walk'],['hollow','hollow hold'],['reverse crunch','reverse crunch'],
  ['dead bug','dead bug'],['cat-cow','cat cow'],['pull-apart','band pull-apart'],['arm circles','arm circles'],['dead hang','dead hang'],
  ['leg swings','leg swings'],['bike','bike'],['rower','row machine'],['stretch','stretch'],['thoracic','cat cow'],['glute bridge','glute bridge'],
  ['treadmill','walk'],['sled','walk'],['stair','walk']
];
function pictoKey(name){ const n=name.toLowerCase(); const hit=ALIAS.find(([k])=>n.includes(k)); return hit?hit[1]:null; }
function picto(name, cls){
  const k=PICTO[name]?name:pictoKey(name), p=k&&PICTO[k]; if(!p) return '';
  return `<svg class="pic ${cls||''}" viewBox="0 0 48 48" aria-hidden="true"><path class="pg" d="${p.gear}"/><path class="pb" d="${p.body}"/><circle class="ph" cx="${p.head[0]}" cy="${p.head[1]}" r="3.2"/></svg>`;
}

/* what each movement does for the physique — shown in the library and the player */
const BUILDS = {
  'bench press':'Chest thickness and the line down the middle of the pecs. The strength lift for the upper body — when this goes up, everything pressing goes up.',
  'incline press':'Upper chest, the shelf under the collarbones. Without it a chest looks bottom-heavy.',
  'shoulder press':'Front and side delts — the cap that makes shoulders look wider than the waist.',
  'lateral raise':'Side delts only. The single biggest lever on the V-taper; narrow waist plus capped shoulders is the whole look.',
  'split squat':'Quads and glutes one leg at a time. Fixes the size difference between legs and builds the teardrop above the knee.',
  'leg extension':'Quad isolation, especially the teardrop. Where quad definition comes from once fat is off.',
  'calf raise standing':'Gastrocnemius — the diamond shape of the calf. Needs heavy load and a full stretch.',
  'calf raise seated':'Soleus, under the gastroc. Pushes the whole calf outward and adds width from the side.',
  'triceps pushdown':'Lateral head of the triceps — the horseshoe on the outside of the arm. Triceps are two-thirds of arm size.',
  'hanging knee raise':'Lower abs and the deep core. The bottom two of the six-pack, the last to show.',
  'hanging leg raise':'Lower abs under more load than knee raises. Builds the thickness that shows through at 11%.',
  'cable crunch':'Upper abs with weight. Loaded abs grow thicker and show through earlier than high-rep bodyweight work.',
  'pull-up':'Lat width — the V. Back width is what makes the waist look small from the front.',
  'row':'Mid-back thickness, rear delts, lats. The back you see from the side and the posture that makes a chest look bigger.',
  'cable row':'Lats and mid-back with constant tension. Detail between the shoulder blades.',
  'hip thrust':'Glutes, directly. The strongest glute builder there is and it protects the lower back on squats.',
  'leg curl':'Hamstring isolation. Hamstrings are half the leg from the side and most people never train them.',
  'face pull':'Rear delts and rotator cuff. Keeps the shoulders healthy under pressing and rounds out the delt from behind.',
  'curl':'Biceps peak. Turn the pinky up at the top for the full contraction.',
  'hammer curl':'Brachialis and forearms. The brachialis sits under the biceps and pushes it up — thicker arm from the side.',
  'decline sit-up':'Upper abs under load through a long range. Builds the top four.',
  'plank':'Deep core and the ability to stay rigid under a bar. Does not build visible abs on its own; it builds the base.',
  'squat':'Quads, glutes, core. The leg builder. Depth is non-negotiable — half squats build half legs.',
  'romanian deadlift':'Hamstrings and glutes through a loaded stretch. The hamstring sweep seen from behind.',
  'leg press':'Quads with the back supported, so the load can go high without the spine limiting it.',
  'lunge':'Quads, glutes and balance. Separation between the quad heads.',
  'ab wheel':'Deep core, upper abs, lats. Hardest ab move here — the one that produces thickness.',
  'walk':'Recovery and fat loss. Zone 2 — the calories that come off between sessions.',
  'hollow hold':'Deep core, the brace the whole six-pack sits on.',
  'reverse crunch':'Lower abs with no equipment. Lift the hips, not the knees.',
  'side plank':'Obliques — the frame around the six-pack. They are what makes a midsection look finished.',
  'dead bug':'Deep core with the spine protected. Teaches the brace you need under a squat bar.',
  'cat cow':'Spinal mobility. Warm-up only.',
  'band pull-apart':'Rear delts and upper back activation. Warm-up only.',
  'arm circles':'Shoulder joint warm-up.',
  'dead hang':'Grip and spinal decompression. Warm-up only.',
  'leg swings':'Hip mobility before squatting.',
  'bike':'Warm-up or conditioning.',
  'row machine':'Warm-up or conditioning. Trains the back while it burns.',
  'stretch':'Hip flexors — undoes the chair.',
  'glute bridge':'Glute activation before hip thrusts and squats.',
  'scapular':'Shoulder blade control — the first inch of a pull-up and the last inch of a push-up.'
};
/* every distinct exercise in the programme, for the library and the shuffle */
function allExercises(){
  const seen={}, out=[];
  [PUSH,PULL,LEGS,RETURN,REST].forEach(sess=>sess.ex.forEach(e=>{ if(!seen[e.n]){ seen[e.n]=1; out.push(e); } }));
  return out;
}
function findExercise(name){ return allExercises().find(e=>e.n===name); }

/* ===================== loads & progression =====================
   k  = week-1 starting estimate as a multiple of bodyweight
   u  = bar (20 kg bar + plate pairs, so 5 kg steps) | db (per hand, even kg only) | plates (plate-loaded machine, 5 kg steps)
        | mach (pin stack, 2.5) | bw
   inc= what you add when you earn the jump
   sc = ramp (first set at 85% as a feeler) | straight (same weight all sets) | bw
*/
const LOADS = {
  'Barbell bench press':            {k:0.55,u:'bar', inc:2.5,sc:'ramp'},
  'Incline dumbbell press':         {k:0.20,u:'db',  inc:2,  sc:'straight'},
  'Seated dumbbell shoulder press': {k:0.16,u:'db',  inc:2,  sc:'straight'},
  'Cable lateral raise':            {k:0.06,u:'mach',inc:1,  sc:'straight'},
  'Bulgarian split squat':          {k:0.15,u:'db',  inc:2,  sc:'straight'},
  'Leg extension':                  {k:0.45,u:'mach',inc:2.5,sc:'straight'},
  'Standing calf raise — heavy':    {k:0.90,u:'mach',inc:5,  sc:'ramp'},
  'Rope triceps pushdown':          {k:0.30,u:'mach',inc:2.5,sc:'straight'},
  'Weighted hanging knee raise':    {k:0.08,u:'db',  inc:2,  sc:'straight'},
  'Cable crunch':                   {k:0.35,u:'mach',inc:2.5,sc:'straight'},
  'Pull-up or lat pulldown':        {k:0.65,u:'mach',inc:2.5,sc:'ramp'},
  'Barbell or chest-supported row': {k:0.50,u:'bar', inc:2.5,sc:'ramp'},
  'Seated cable row':               {k:0.50,u:'mach',inc:2.5,sc:'straight'},
  'Barbell hip thrust':             {k:0.90,u:'bar', inc:5,  sc:'ramp'},
  'Lying leg curl':                 {k:0.35,u:'mach',inc:2.5,sc:'straight'},
  'Seated calf raise — volume':     {k:0.50,u:'mach',inc:2.5,sc:'straight'},
  'Face pull':                      {k:0.20,u:'mach',inc:2.5,sc:'straight'},
  'Dumbbell curl':                  {k:0.13,u:'db',  inc:2,  sc:'straight'},
  'Hammer curl':                    {k:0.13,u:'db',  inc:2,  sc:'straight'},
  'Weighted decline sit-up':        {k:0.13,u:'db',  inc:2.5,sc:'straight'},
  'Plank':                          {u:'bw'},
  'Back squat':                     {k:0.75,u:'bar', inc:5,  sc:'ramp'},
  'Romanian deadlift':              {k:0.70,u:'bar', inc:5,  sc:'ramp'},
  'Leg press':                      {k:1.40,u:'plates',inc:10, sc:'ramp'},
  'Walking lunge':                  {k:0.15,u:'db',  inc:2,  sc:'straight'},
  'Standing calf raise':            {k:0.80,u:'mach',inc:5,  sc:'straight'},
  'Seated calf raise':              {k:0.50,u:'mach',inc:2.5,sc:'straight'},
  'Ab wheel rollout':               {u:'bw'},
  'Hanging leg raise':              {u:'bw'},
  'Easy movement 20–30 min':        {u:'bw'},
  'Hollow hold':                    {u:'bw'},
  'Reverse crunch':                 {u:'bw'},
  'Side plank':                     {u:'bw'},
  'Dead bug':                       {u:'bw'}
};
/* ===================== what to actually pick up =====================
   The owner's gym: 20 kg bar, plates of 25/15/10/5/2.5, dumbbells in 2 kg steps. Suggestions are rounded to
   weights that can be loaded with that kit, and gearText() spells the load-out next to every number. */
const BAR_KG=20, PLATES=[25,15,10,5,2.5];
const GEAR_ONE={'Weighted hanging knee raise':1,'Weighted decline sit-up':1};
const loadStep = u => (u==='bar'||u==='plates') ? 5 : u==='db' ? 2 : 2.5;
const incFor = name => { const L=LOADS[name]; if(!L||L.u==='bw') return 2.5; const st=loadStep(L.u); return Math.max(st, Math.round((L.inc||st)/st)*st); };
function platesFor(side){ const o=[]; let rest=side; PLATES.forEach(pk=>{ while(rest>=pk-1e-9){ o.push(pk); rest-=pk; } }); return o; }
function gearText(name,w){
  const L=LOADS[name]; w=parseFloat(w);
  if(!L||L.u==='bw'||isNaN(w)||w<=0) return '';
  const J=LANG==='ja', S=LANG==='es', f=v=>String(Math.round(v*10)/10);
  if(L.u==='db'){
    const each=Math.max(2,Math.round(w/2)*2);
    if(GEAR_ONE[name]) return J?`${each}kgのダンベル1個`:S?`1 mancuerna de ${each} kg`:`1 × ${each} kg dumbbell`;
    return J?`${each}kgのダンベル2個（片手に1個ずつ）`:S?`2 mancuernas de ${each} kg (una por mano)`:`2 × ${each} kg dumbbells (one per hand)`;
  }
  if(L.u==='bar'||L.u==='plates'){
    const bar=L.u==='bar'?BAR_KG:0;
    if(L.u==='bar' && w<bar+2.5) return J?`バーのみ（${bar}kg）、プレートなし`:S?`Solo la barra (${bar} kg), sin discos`:`Bar only (${bar} kg), no plates`;
    const side=Math.max(2.5,Math.round(((w-bar)/2)/2.5)*2.5), pl=platesFor(side).map(f).join(' + '), tot=bar+side*2;
    const head=L.u==='bar' ? (J?`バー${bar}kg ＋ 片側に ${pl}`:S?`Barra de ${bar} kg + ${pl} por lado`:`${bar} kg bar + ${pl} per side`)
                           : (J?`片側に ${pl}`:S?`${pl} por lado`:`${pl} per side`);
    return head+(Math.abs(tot-w)>0.01 ? (J?`（合計${f(tot)}kg）`:` (= ${f(tot)} kg)`) : '');
  }
  return J?`ウェイトスタックのピン：${f(w)}kg`:S?`Selector de placas en ${f(w)} kg`:`Stack pin at ${f(w)} kg`;
}
/* the load-out line under a row's sets: what is typed if anything, else the plan (first set apart when it ramps) */
function gearLine(name, plan, typed){
  typed=parseFloat(typed);
  if(!isNaN(typed)&&typed>0) return `<span><b class="mono">${typed} kg</b> ${gearText(name,typed)}</span>`;
  if(!plan||!plan.list.length) return '';
  const a=plan.list[0], b=plan.list[plan.list.length-1];
  if(a===b) return `<span><b class="mono">${b} kg</b> ${gearText(name,b)}</span>`;
  return `<span><i>${t('Set 1')}</i><b class="mono">${a} kg</b> ${gearText(name,a)}</span><span><i>${t('Then')}</i><b class="mono">${b} kg</b> ${gearText(name,b)}</span>`;
}
const bodyWeight = ()=>{
  const ks=Object.keys(state.w||{}).sort();
  return ks.length ? state.w[ks[ks.length-1]] : (isF()?60:82.6);
};
const roundTo = (v,step)=> Math.max(step, Math.round(v/step)*step);
/* parse a rep target: '8–10' -> {lo:8,hi:10} | '12' -> {lo:12,hi:12}
   '12/leg' -> per-leg | '45s' or 'AMRAP' -> null (not rep-progressed) */
function repRange(txt){
  const t=String(txt);
  if(/^\d+\s*s/.test(t) || /AMRAP/i.test(t)) return null;
  const m=t.match(/(\d+)\s*[–-]\s*(\d+)/);
  if(m) return {lo:+m[1], hi:+m[2]};
  const one=t.match(/^(\d+)/);
  return one ? {lo:+one[1], hi:+one[1]} : null;
}

/* Double progression, decided from what you actually logged.
   Hit the top of the range  -> add the increment.
   Landed inside the range   -> repeat the weight.
   Under the range twice     -> deload 10%. */
/* after a Return session the first normal session eases in at 85%, no jump */
function easingIn(){
  const tI=dayIndex(sel);
  for(let i=tI-1;i>=Math.max(0,tI-10);i--){
    const d=addDays(START,i), r=state.d[ymd(d)];
    if(!r) continue;
    const lifted=Object.values(r.sets||{}).some(v=>v.some(Boolean));
    if(!lifted) continue;
    return sessionFor(d).key==='return';     /* most recent lifted day was a Return */
  }
  return false;
}
function verdict(name, repsTarget){
  const L=LOADS[name];
  if(!L||L.u==='bw') return null;
  if(easingIn()){
    const last=state.last[name];
    if(last&&last.w) return {kind:'ease', base:last.w};
  }
  const h=(state.hist&&state.hist[name])||[];
  const last=h[h.length-1];
  const rng=repRange(repsTarget);
  if(!last||!last.w) return {kind:'start'};
  if(!rng) return {kind:'hold', base:last.w};
  if(last.r==null) return {kind:'hold', base:last.w};
  if(last.r>=rng.hi) return {kind:'up', base:last.w, inc:L.inc};
  if(last.r<rng.lo){
    const prev=h[h.length-2];
    const twice = prev && prev.r!=null && prev.r<rng.lo && prev.w>=last.w;
    if(twice) return {kind:'deload', base:last.w};
  }
  return {kind:'hold', base:last.w};
}

let returnMode=false;   /* set by renderDay when the selected day is a Return session */
function suggest(name, repsTarget){
  const L=LOADS[name];
  if(!L||L.u==='bw') return null;
  const step=loadStep(L.u);
  if(returnMode){
    const last=state.last[name];
    const base=roundTo((last&&last.w ? last.w : bodyWeight()*L.k*sexK(name))*0.6, step);
    return {...L, base, step, note:{kind:'return', text:(LANG==='ja' ? (last&&last.w?'前回の '+last.w+' kg の60%。':'目安の60%。')+' 今日は記録を狙う日ではない。復帰の日だ。' : LANG==='es' ? (last&&last.w?'60% de tus últimos '+last.w+' kg.':'60% de la estimación.')+' No es día de récords — es una reentrada.' : (last&&last.w?'60% of your last '+last.w+' kg.':'60% of the estimate.')+' Do not log this as a PB day — it is a re-entry.')}};
  }
  const v=verdict(name, repsTarget);
  let base, note;
  if(!v || v.kind==='start'){
    base=roundTo(bodyWeight()*L.k*sexK(name), step);
    note={kind:'start', text:'Week-1 estimate — adjust after your first set.'};
  }else if(v.kind==='up'){
    base=roundTo(v.base+incFor(name), step);
    note={kind:'up', text:(LANG==='ja'?'前回、回数の上限に到達。重量アップ：+':LANG==='es'?'La última vez llegaste al tope del rango — te has ganado +':'You hit the top of the range last time — earned +')+incFor(name)+' kg.'};
  }else if(v.kind==='ease'){
    base=roundTo(v.base*0.85, step);
    note={kind:'hold', text:(LANG==='ja'?'リターン後の最初の通常セッション。前回の重量の85%。次回から元の数字に戻る。':LANG==='es'?'Primera sesión normal tras tu día de Vuelta — 85% de tu último peso. La próxima, números completos.':'First normal session after your Return day — 85% of your last weight. Back to full numbers next time.')};
  }else if(v.kind==='deload'){
    base=roundTo(v.base*0.9, step);
    note={kind:'deload', text:'Short of the range twice — back off 10% and build again.'};
  }else{
    base=roundTo(v.base, step);
    note={kind:'hold', text:'Repeat this weight until you hit the top of the range on every set.'};
  }
  return {...L, base, step, note};
}
function setWeights(name,sets,repsTarget){
  const s=suggest(name, repsTarget); if(!s) return null;
  const out=[];
  for(let i=0;i<sets;i++){
    const f = (s.sc==='ramp' && i===0) ? 0.85 : 1;
    out.push(roundTo(s.base*f, s.step));
  }
  return {list:out, unit:s.u, inc:incFor(name), note:s.note};
}

/* ===================== weight trend & calorie call =====================
   Target rate for an 78 kg lifter cutting: about 0.6 kg/week. Faster than
   0.9 costs muscle; slower than 0.3 is not a deficit worth the effort. */
const TARGET_LO=0.25, TARGET_HI=0.70, TARGET_MID=0.45;   /* lean already — slower is safer */
function trend(){
  const ks=Object.keys(state.w||{}).sort();
  if(ks.length<4) return {ok:false, n:ks.length};
  const pts=ks.map(k=>({t:new Date(k+'T12:00:00').getTime()/86400000, w:state.w[k]}));
  const recent=pts.slice(-8);                       /* about two weeks of weigh-ins */
  if(recent.length<4) return {ok:false, n:recent.length};
  /* least squares slope, kg per day */
  const n=recent.length;
  const mx=recent.reduce((a,p)=>a+p.t,0)/n, my=recent.reduce((a,p)=>a+p.w,0)/n;
  let num=0, den=0;
  recent.forEach(p=>{ num+=(p.t-mx)*(p.w-my); den+=(p.t-mx)*(p.t-mx); });
  if(!den) return {ok:false, n};
  const perWeek=(num/den)*7;
  const spanDays=recent[recent.length-1].t-recent[0].t;
  return {ok:spanDays>=9, n, perWeek, spanDays, latest:recent[recent.length-1].w, first:pts[0].w};
}
function calorieCall(){
  const tr=trend();
  const ES=LANG==='es', JA=LANG==='ja';
  if(!tr.ok) return {state:'wait', text: t(tr.n<4
    ? 'Log at least four weigh-ins to get a read on your rate.'
    : 'Keep logging — needs about ten days of weigh-ins before the trend is meaningful.')};
  const loss=-tr.perWeek;                            /* positive when losing */
  if(loss>TARGET_HI) return {state:'fast', delta:+150, rate:loss,
    text: JA ? '週'+loss.toFixed(2)+'kgのペースで減少。理想より速い。炭水化物を150kcal戻さないと、脂肪と一緒に筋肉も落ちる。' : ES ? 'Bajando '+loss.toFixed(2)+' kg/semana — más rápido de lo ideal. Añade 150 kcal de carbohidratos o perderás músculo junto con la grasa.'
             : 'Dropping '+loss.toFixed(2)+' kg/week — faster than ideal. Add 150 kcal of carbs back or you will shed muscle with the fat.'};
  if(loss<TARGET_LO) return {state:'slow', delta:-150, rate:loss,
    text: JA ? (loss<0?'増加傾向。':'週'+loss.toFixed(2)+'kgしか減っていない。')+'休養日の炭水化物を150kcal減らし、2週間続ける。' : ES ? (loss<0?'Tendencia al alza ':'Solo '+loss.toFixed(2)+' kg/semana ')+'— quita 150 kcal de carbohidratos en días de descanso y mantén dos semanas.'
             : (loss<0?'Trending up ':'Only '+loss.toFixed(2)+' kg/week ')+'— cut 150 kcal from rest-day carbs and hold for two weeks.'};
  return {state:'good', delta:0, rate:loss,
    text: JA ? '目標どおり、週'+loss.toFixed(2)+'kg減。何も変えない。' : ES ? 'En objetivo a '+loss.toFixed(2)+' kg/semana. No cambies nada.' : 'On target at '+loss.toFixed(2)+' kg/week. Change nothing.'};
}

/* ===================== state ===================== */
let state = { d:{}, w:{}, pb:{}, last:{}, hist:{}, bf:{}, opt:{warm:false} };
let sel = new Date();

const blank = ()=>({daily:Array(DAILY.length).fill(false), sets:{}, meals:Array(6).fill(false), warm:{}, load:{}, open:{}, gym:{}});
function rec(k){ if(!state.d[k]) state.d[k]=blank();
  const r=state.d[k];
  if(!r.warm) r.warm={}; if(!r.load) r.load={}; if(!r.open) r.open={};
  return r; }

/* ===================== persistence =====================
   Rules: no write is ever silently dropped. Ticks flush immediately, typing
   flushes after a short settle, and anything still pending is forced out when
   the app is backgrounded or closed. Failed writes retry with backoff.
*/
let dirty=false, saving=false, saveTimer=null, retries=0, lastSaved=null, storeOk=true,
    lastWriteAt=0, stalled=false, lastErr='', lastBak=0;
const SETTLE=1000;     /* collect a burst of taps into one write */
const MIN_GAP=3000;    /* never write more often than this — storage is rate limited */
const MAX_RETRIES=5;   /* after this, stop spinning and TELL the user */

/* ===================== storage adapter =====================
   Three tiers, tried in order: the host store, localStorage, then memory.
   The working call shape is probed once at startup with a throwaway key, so a
   shape mismatch is resolved before your first real write instead of surfacing
   as an error. A tier is only accepted if a probe value survives a read-back.
*/
let tier='none', setShape=null, getShape=null, probeLog=[], verified=false;
const PROBE='hardresetprobe';

function hostPresent(){
  return !!(typeof window!=='undefined' && window.storage
    && typeof window.storage.get==='function' && typeof window.storage.set==='function');
}
const unwrap = g => g==null ? null : (typeof g==='string' ? g : (g.value!==undefined ? g.value : null));

async function hostSet(k,v,shape){
  return shape==='scoped' ? window.storage.set(k,v,false) : window.storage.set(k,v);
}
async function hostGet(k,shape){
  return shape==='scoped' ? window.storage.get(k,false) : window.storage.get(k);
}

/* Try each call shape end to end. A shape passes only if what we wrote comes back. */
async function probeHost(){
  if(!hostPresent()) { probeLog.push('window.storage not present'); return false; }
  const stamp='p'+Date.now();
  for(const shape of ['scoped','plain']){
    try{
      await hostSet(PROBE, stamp, shape);
      let back=null;
      try{ back=unwrap(await hostGet(PROBE, shape)); }
      catch(e){ probeLog.push('get/'+shape+' → '+((e&&e.message)||e)); continue; }
      if(back===stamp){ setShape=shape; getShape=shape; probeLog.push('shape "'+shape+'" works'); return true; }
      probeLog.push('set/'+shape+' wrote but read back: '+JSON.stringify(back));
    }catch(e){ probeLog.push('set/'+shape+' → '+((e&&e.message)||e)); }
  }
  return false;
}
function probeLocal(){
  try{
    const stamp='p'+Date.now();
    window.localStorage.setItem(PROBE, stamp);
    const ok = window.localStorage.getItem(PROBE)===stamp;
    window.localStorage.removeItem(PROBE);
    probeLog.push('localStorage '+(ok?'works':'read-back mismatch'));
    return ok;
  }catch(e){ probeLog.push('localStorage → '+((e&&e.message)||e)); return false; }
}

/* The host bridge can initialise after the script runs, so give it a moment. */
/* Both layers are used at once. A layer that accepts a write but forgets it
   between sessions cannot lose anything, because the other still holds a copy.
   On load we take whichever copy is newer. */
let hostOK=false, localOK=false;
async function pickTier(){
  for(let attempt=0; attempt<3; attempt++){
    if(await probeHost()){ hostOK=true; break; }
    if(attempt===0 && !hostPresent()) await new Promise(r=>setTimeout(r,400));
  }
  localOK=probeLocal();
  tier = hostOK ? 'host' : (localOK ? 'local' : 'memory');
}

let memStore={};
/* write everywhere that works; succeed if at least one layer accepts it */
async function rawSet(k,v){
  const results=[];
  if(hostOK){
    try{ await hostSet(k,v,setShape); results.push('host'); }
    catch(e){ probeLog.push('host set: '+((e&&e.message)||e)); }
  }
  if(localOK){
    try{ window.localStorage.setItem(k,v); results.push('local'); }
    catch(e){ probeLog.push('local set: '+((e&&e.message)||e)); }
  }
  memStore[k]=v;
  if(!results.length) throw new Error('no storage layer accepted the write');
  lastWrittenTo=results.join('+');
  return true;
}
let lastWrittenTo='';

/* read a single layer, distinguishing absent from failed */
async function readFrom(layer,k){
  try{
    if(layer==='host'){ if(!hostOK) return {ok:false,err:'host unavailable'};
      return {ok:true, value:unwrap(await hostGet(k,getShape))}; }
    if(layer==='local'){ if(!localOK) return {ok:false,err:'local unavailable'};
      return {ok:true, value:window.localStorage.getItem(k)}; }
    return {ok:true, value:memStore[k]!==undefined?memStore[k]:null};
  }catch(e){
    const m=((e&&e.message)||'').toLowerCase();
    if(m.includes('missing')||m.includes('not found')||m.includes('no such')||m.includes('404'))
      return {ok:true, value:null};
    return {ok:false, err:(e&&e.message)||String(e)};
  }
}
/* take the newer of the two copies */
function stampOf(raw){
  try{ const o=JSON.parse(raw); return typeof o.savedAt==='number' ? o.savedAt : 0; }catch(e){ return -1; }
}
async function rawGet(k){
  const h=await readFrom('host',k), l=await readFrom('local',k);
  const cands=[];
  if(h.ok && h.value) cands.push({src:'host', raw:h.value, t:stampOf(h.value)});
  if(l.ok && l.value) cands.push({src:'local', raw:l.value, t:stampOf(l.value)});
  const usable=cands.filter(c=>c.t>=0);
  if(!usable.length){
    if(!h.ok && !l.ok) throw new Error(h.err||l.err||'read failed');
    return null;                                   /* genuinely nothing stored */
  }
  usable.sort((a,b)=>b.t-a.t);
  lastReadFrom=usable[0].src;
  readSummary=cands.map(c=>c.src+(c.t>0?' @'+new Date(c.t).toTimeString().slice(0,5):' (no stamp)')).join(', ');
  return usable[0].raw;
}
let lastReadFrom='', readSummary='';

/* Confirm by read-back once per session. After the first proven write the shape
   is trusted, so normal saves stay a single operation. */
async function confirm(expected){
  if(verified) return true;
  try{ const back=await rawGet(KEY); if(back===expected){ verified=true; return true; } }
  catch(e){}
  return false;
}

function banner(html){ const e=$('err'); if(e) e.innerHTML = html ? '<div class="err">'+html+'</div>' : ''; }

const BAK = KEY+'-bak';
const FLAG = KEY+'-flag';        /* tiny marker: proves whether a past session saved */
let loadedFrom='', loadedDays=0, readFailed=false, lostData=false;

/* A failed read must never look like an empty log, because the next tick would
   then overwrite good data with a blank slate. Retry, check the backup, and if
   reads are broken while writes work, refuse to write at all. */
async function readKey(k, tries){
  /* 2 quick retries — enough for a warming bridge, fast enough not to stall startup */
  let lastErr=null;
  for(let i=0;i<(tries||2);i++){
    try{
      const v=await rawGet(k);
      return {ok:true, value:v};                 /* null means genuinely absent */
    }catch(e){
      lastErr=e;
      const msg=((e&&e.message)||'').toLowerCase();
      /* a plain "not found" is a real answer, not a failure */
      if(msg.includes('missing')||msg.includes('not found')||msg.includes('no such')||msg.includes('404'))
        return {ok:true, value:null};
      await new Promise(r=>setTimeout(r, 150*(i+1)));
    }
  }
  return {ok:false, err:(lastErr&&lastErr.message)||String(lastErr)};
}
function adopt(raw, src){
  const parsed=JSON.parse(raw);
  if(!parsed || typeof parsed!=='object') throw new Error('not an object');
  state=parsed; loadedFrom=src;
  loadedDays=Object.keys(state.d||{}).length;
}

async function load(){
  await pickTier();
  if(tier==='memory'){
    storeOk=false; stalled=true;
    banner('No storage is available in this context, so progress cannot be saved automatically. Use <b>Copy backup</b> before you close, and <b>Restore backup</b> to bring it back. Tap <b>Test storage</b> for the technical reason.');
    return;
  }

  /* A one-line marker written on every save. If it survives but the log does
     not, the store is dropping large values and we can say so exactly. */
  let flag=null;
  try{ const f=await rawGet(FLAG); flag = f ? JSON.parse(f) : null; }catch(e){}

  const main=await readKey(KEY);
  if(main.ok && main.value){
    try{ adopt(main.value,'main'); }
    catch(e){ main.ok=false; main.err='stored value is not readable'; }
  }
  /* main missing or unreadable — try the rolling backup before giving up */
  if(!loadedFrom){
    const bak=await readKey(BAK);
    if(bak.ok && bak.value){
      try{ adopt(bak.value,'backup');
        banner('Main log could not be read, so your <b>backup</b> was loaded ('+loadedDays+' days). It will be written back on your next change.');
      }catch(e){}
    }
    /* saved before, nothing came back — the store is losing data, not empty */
    if(!loadedFrom && main.ok && flag && flag.days>0){
      banner('A previous session saved <b>'+flag.days+' day'+(flag.days===1?'':'s')+
        '</b> at '+new Date(flag.at).toLocaleString()+', but the log did not come back. '+
        'Storage here is dropping saved data. Your ticks will still work this session — use <b>Copy backup</b> '+
        'before you close and <b>Restore backup</b> when you return. '+
        '<button class="act" onclick="retryLoad()">Try again</button>');
      lostData=true;
    }
    if(!loadedFrom && !main.ok){
      /* reads are broken. Do NOT let a write blank the stored log. */
      readFailed=true; storeOk=false; stalled=true;
      banner('Could not read your saved log — reason: <b>'+(main.err||'unknown')+'</b>. Saving is switched off so a blank session cannot overwrite it. <button class="act" onclick="retryLoad()">Try loading again</button>');
    }
  }
  state.d=state.d||{}; state.w=state.w||{}; state.pb=state.pb||{}; state.last=state.last||{};
  state.hist=state.hist||{}; state.bf=state.bf||{}; state.opt=state.opt||{warm:false};
  loadedDays=Object.keys(state.d).length;
}

async function retryLoad(){
  banner('Retrying…'); readFailed=false; storeOk=true; stalled=false;
  loadedFrom=''; verified=false;
  await load(); applyStart();
  if(loadedFrom) banner('Loaded '+loadedDays+' day'+(loadedDays===1?'':'s')+' from your '+loadedFrom+'.');
  renderAll(); paintSave();
}
window.retryLoad=retryLoad;

/* Ticks do not each trigger a write — storage is rate limited and a write per
   tap gets rejected. A tick marks the log dirty and one write covers the whole
   burst. Anything outstanding is forced out the instant the app is
   backgrounded, closed or loses focus. */
function save(){
  dirty=true; paintSave();
  if(!storeOk) return;
  schedule();
}
function schedule(extra){
  if(!dirty || saving || !storeOk) return;
  const wait=Math.max(SETTLE, MIN_GAP-(Date.now()-lastWriteAt), extra||0);
  clearTimeout(saveTimer);
  saveTimer=setTimeout(()=>flush(), wait);
}

async function flush(force){
  if(!storeOk || saving || !dirty) return;
  if(!force && Date.now()-lastWriteAt < MIN_GAP){ schedule(); return; }
  saving=true; paintSave();
  state.savedAt=Date.now();
  const snapshot=JSON.stringify(state);
  try{
    await rawSet(KEY, snapshot);
    /* prove it landed once; after that the shape is known good */
    if(!await confirm(snapshot)) throw new Error('write did not survive read-back');
    lastWriteAt=Date.now();
    /* keep a second copy, refreshed every couple of minutes */
    if(Date.now()-lastBak > 120000){ lastBak=Date.now(); rawSet(BAK, snapshot).catch(()=>{}); }
    rawSet(FLAG, JSON.stringify({at:Date.now(), days:Object.keys(state.d||{}).length})).catch(()=>{});
    if(snapshot===JSON.stringify(state)) dirty=false;   /* nothing changed mid-write */
    retries=0; stalled=false; lastSaved=new Date(); banner('');
  }catch(e){
    retries++; lastWriteAt=Date.now(); lastErr=(e&&e.message)||String(e);
    if(retries>=MAX_RETRIES){
      stalled=true;
      banner('Saving has failed '+retries+' times and has stopped retrying — reason: <b>'+lastErr+'</b>. Nothing on screen is lost. Tap <b>Copy backup</b> in the footer to keep this session, then reload. <button class="act" onclick="resumeSaving()">Try again now</button>');
    }else{
      schedule(Math.min(20000, 1500*Math.pow(2, retries-1)));
    }
  }finally{
    saving=false; paintSave();
    if(dirty && retries===0) schedule();
  }
}

function resumeSaving(){ retries=0; stalled=false; banner(''); schedule(0); }
window.resumeSaving=resumeSaving;

function paintLoad(){
  const el=$('loadInfo'); if(!el) return;
  if(readFailed) { el.textContent=t('LOG NOT READ'); return; }
  if(lostData)   { el.textContent=t('LOG WAS LOST'); return; }
  if(tier==='memory'){ el.textContent=t('not saving'); return; }
  el.textContent = loadedDays ? (loadedDays+' '+t(loadedDays===1?'day loaded':'days loaded')) : t('new log');
}
function paintSave(){
  paintLoad();
  const el=$('saveState'), dot=$('saveDot');
  const set=(txt,st)=>{ if(el){ el.textContent=txt; el.dataset.s=st; } if(dot) dot.dataset.s=st; };
  if(tier==='memory') return set(t('not saving'),'bad');
  if(!storeOk)   return set(t('paused'),'bad');
  if(stalled)    return set(t('FAILED'),'bad');
  if(saving)     return set(t('saving…'),'busy');
  if(dirty)      return set(t(retries?'retrying…':'queued'), retries>=2?'bad':'busy');
  set(lastSaved ? t('saved')+' '+lastSaved.toTimeString().slice(0,5) : t('saved'),'ok');
}

/* force anything pending out before the app can disappear */
document.addEventListener('visibilitychange', ()=>{ if(document.visibilityState==='hidden'){ clearTimeout(saveTimer); flush(true); } });
window.addEventListener('pagehide', ()=>{ clearTimeout(saveTimer); flush(true); });
window.addEventListener('blur', ()=>{ if(dirty){ clearTimeout(saveTimer); flush(true); } });
setInterval(()=>{ if(dirty && !saving && !stalled) flush(true); }, 4000);   /* safety net */

/* ===================== scoring ===================== */
function dayScore(date){
  const r=state.d[ymd(date)]; if(!r) return 0;
  const dl=isDeload(dayIndex(date));
  const s=sessionFor(date), total=s.ex.reduce((a,e)=>a+e.s,0);
  const done=Object.values(r.sets||{}).reduce((a,v)=>a+v.filter(Boolean).length,0);
  return ((r.daily.filter(Boolean).length/DAILY.length)+(total?done/total:0)+(r.meals.filter(Boolean).length/Math.max(1,r.meals.length)))/3;
}
function streakDays(){
  let n=0, d=new Date();
  if(dayScore(d)===0) d=addDays(d,-1);
  while(dayScore(d)>0 && dayIndex(d)>=0){ n++; d=addDays(d,-1); }
  return n;
}

/* ===================== muscle analytics ===================== */
function weekBounds(d){
  const off=(d.getDay()+6)%7;              // Monday start
  const mon=addDays(d,-off);
  return [mon, addDays(mon,6)];
}
function analytics(){
  const [mon]=weekBounds(sel), out={};
  Object.keys(GROUPS).forEach(g=>out[g]={done:0,prog:0});
  for(let i=0;i<7;i++){
    const d=addDays(mon,i), s=sessionFor(d), r=state.d[ymd(d)];
    const dl=isDeload(dayIndex(d));
    s.ex.forEach((e,n)=>{
      out[e.g].prog += e.s;
      if(r&&r.sets&&r.sets[n]) out[e.g].done += r.sets[n].filter(Boolean).length;
    });
  }
  return out;
}

/* ===================== render ===================== */
function renderPunch(){
  const g=$('punch'); g.innerHTML='';
  const tI=dayIndex(new Date()), sI=dayIndex(sel);
  let full=0, sessions=0;
  for(let i=0;i<DAYS;i++){
    const d=addDays(START,i), sc=dayScore(d);
    const b=document.createElement('button');
    b.className='cell';
    b.dataset.train=isLifting(d)?'1':'0';
    if(isLifting(d) && i<dayIndex(new Date()) && sc===0) b.dataset.missed='1';
    b.style.setProperty('--c', ACCENT[sessionFor(d).key]);
    b.dataset.state=sc>=0.99?'full':sc>0?'part':'none';
    if(i===tI) b.dataset.today='1';
    if(i===sI) b.dataset.sel='1';
    b.setAttribute('aria-label', d.toDateString()+' — '+Math.round(sc*100)+'% done');
    b.onclick=()=>{ sel=d; showTab('today'); renderAll(); window.scrollTo({top:0}); };
    g.appendChild(b);
    if(sc>=0.99) full++;
    if(isLifting(d)){
      const r=state.d[ymd(d)];
      if(r && Object.values(r.sets||{}).some(v=>v.some(Boolean))) sessions++;
    }
  }
  const pct=Math.round(full/DAYS*100);
  $('pct').textContent=pct+'%'; $('barfill').style.width=pct+'%';
  $('sess').textContent=sessions+' / '+sessionsScheduledSoFar();
  $('eyebrow').textContent=fmtD(START)+' – '+fmtD(endDate())+' '+endDate().getFullYear()+' · 90 '+(LANG==='ja'?'日間':LANG==='es'?'días':'days');
  $('left').textContent=Math.max(0,DAYS-dayIndex(new Date())-1);
  $('streak').textContent=streakDays()+' d';
}

const warmOpen={};   /* which warm-up rows the user opened or closed, this session only */
function renderWarm(){
  const on=!!state.opt.warm;
  $('warmSw').checked=on;
  $('warmTxt').textContent=t(on?'On':'Off');
  const tog=$('warmTog');
  tog.classList.toggle('off',!on); tog.disabled=!on;
  if(!on){ $('warm').hidden=true; $('warmMeta').textContent=''; tog.setAttribute('aria-expanded','false'); return; }
  const k=ymd(sel), r=rec(k), s=sessionFor(sel), list=WARM[s.key]||WARM.return||[];
  /* folds like the other sections: shut by choice, or by itself once every item is ticked */
  const wDone=list.filter((w,n)=>r.warm[n]).length;
  const shut = state.opt.warmShut===undefined ? (list.length>0 && wDone===list.length) : !!state.opt.warmShut;
  $('warm').hidden=shut; tog.setAttribute('aria-expanded', String(!shut));
  $('warmMeta').textContent=wDone+' / '+list.length;
  tog.onclick=()=>{ state.opt.warmShut=!shut; save(); renderWarm(); };
  $('warm').innerHTML='';
  /* like the exercise list: the next warm-up to do is open, the rest show as one line until tapped */
  const firstOpen=list.findIndex((w,n)=>!r.warm[n]);
  list.forEach((w,n)=>{
    const [nm,sub,secs]=w, done=!!r.warm[n], ok=k+':'+n, ph=warmPhoto(nm);
    const open = warmOpen[ok]!==undefined ? warmOpen[ok] : n===firstOpen;
    const el=document.createElement('div');
    el.className='row warm-row'+(done?' done':'')+(open?'':' shut');
    el.innerHTML=`<input type="checkbox" class="cb" ${done?'checked':''} aria-label="${t(nm)}">
      <span class="txt">
        <button class="exhead warm-head" aria-expanded="${open}">
          <span class="warm-ph${ph?'':' nophoto'}">${ph?`<img class="warm-img" src="${ph}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('nophoto');this.remove()">`:''}${picto(nm,'sm')}</span>
          <span class="hd"><span class="t">${t(nm)}</span>${secs?`<span class="s mono">${fmt(secs)}</span>`:''}</span>
          <span class="chev" aria-hidden="true"></span>
        </button>
        <span class="exbody">
          ${ph?`<img class="warm-big" src="${ph}" alt="${t(nm)}" loading="lazy" decoding="async" onerror="this.remove()">`:''}
          <span class="s warm-how">${t(sub)}</span>
          <span class="acts"></span>
        </span>
      </span>`;
    el.querySelector('input').onchange=e=>{ r.warm[n]=e.target.checked; if(e.target.checked) warmOpen[ok]=false; save(); renderAll(); };
    const head=el.querySelector('.warm-head');
    head.onclick=()=>{ const nowOpen=el.classList.contains('shut'); warmOpen[ok]=nowOpen; el.classList.toggle('shut',!nowOpen); head.setAttribute('aria-expanded',String(nowOpen)); };
    { const big=el.querySelector('.warm-big'); if(big) big.onclick=()=>openPhoto(big.src,big.alt); }
    if(secs){
      const b=document.createElement('button');
      b.className='act'; b.textContent=t('Start')+' '+fmt(secs);
      b.onclick=()=>startTimer(secs,'Warm-up · '+nm);
      el.querySelector('.acts').appendChild(b);
    }
    $('warm').appendChild(el);
  });
}

function renderDay(){
  const i=dayIndex(sel), k=ymd(sel), r=rec(k), dl=isDeload(i);
  const ph=phaseOf(Math.min(Math.max(i,0),DAYS-1));
  const s=sessionFor(sel), isTrain=s.key!=='rest';
  const overridden=!!(r.override && r.override!==(sessMap()[sel.getDay()]||REST).key);
  document.documentElement.style.setProperty('--accent', ACCENT[s.key]);
  paintBackdrops(s);

  $('dLabel').textContent=sel.toLocaleDateString(LOCALE(),{weekday:'long',day:'numeric',month:'short'});
  returnMode = s.key==='return';
  $('dType').textContent=SESSION_LABEL(s.key)+(overridden?' ·':'');
  $('dType').className='disp type '+(isTrain?'train':'rest');
  $('dPhase').textContent=isDeload(i)?t('Deload'):t(PHASE_NAME[ph]);
  $('dWeek').textContent=weekOf(i);
  { /* journey strip: where the selected day sits in the 90, by phase */
    const ci=Math.min(Math.max(i,0),DAYS-1), bounds=[[0,28],[28,56],[56,DAYS]];
    document.querySelectorAll('#journey .jr-seg i').forEach((el,n)=>{
      const [a0,b0]=bounds[n]; el.style.width=(Math.min(Math.max((ci+1-a0)/(b0-a0),0),1)*100).toFixed(1)+'%';
      el.style.background=n===ph?'var(--accent)':'';
    });
    document.querySelectorAll('#journey .jr-names span').forEach((el,n)=>{ el.textContent=t(PHASE_NAME[n]); el.classList.toggle('on',n===ph); });
    const left=DAYS-1-ci;
    $('jrDay').textContent=LANG==='ja' ? (DAYS+'日中 '+(ci+1)+'日目') : (LANG==='es'?'Día ':'Day ')+(ci+1)+(LANG==='es'?' de ':' of ')+DAYS;
    $('jrLeft').textContent=LANG==='ja' ? (left===0?'最終日':'残り'+left+'日') : left===0?(LANG==='es'?'último día':'last day'):(LANG==='es'?('quedan '+left+(left===1?' día':' días')):(left+(left===1?' day left':' days left')));
  }

  renderWarm();

  /* non-negotiables */
  const nnDone=r.daily.filter(Boolean).length;
  $('m1').textContent=nnDone+' / '+DAILY.length;
  $('nnFill').style.width=(nnDone/DAILY.length*100)+'%';
  /* shut by choice, or on its own once everything is ticked */
  const nnShut = state.opt.nnShut===undefined ? nnDone===DAILY.length : !!state.opt.nnShut;
  $('daily').hidden=nnShut; $('nnTog').setAttribute('aria-expanded', String(!nnShut));
  $('nnTog').onclick=()=>{ state.opt.nnShut=!nnShut; save(); renderDay(); };
  renderRing(r, s, isTrain, dl);
  $('daily').innerHTML='';
  const stepTarget=[8000,10000,12000][ph];
  DAILY.forEach((row,n)=>{
    const sub = typeof row[1]==='function' ? row[1](isTrain,ph) : row[1];
    const when = typeof row[2]==='function' ? row[2](isTrain,ph) : row[2];
    const el=document.createElement('label');
    el.className='row nn'+(r.daily[n]?' done':'');
    el.innerHTML=`<span class="when">${t(when)}</span>
      <span class="txt"><span class="t">${t(row[0])}</span>${sub?`<span class="s">${nums(t(sub))}</span>`:''}</span>
      <input type="checkbox" class="cb" ${r.daily[n]?'checked':''}>`;
    el.querySelector('input.cb').onchange=e=>{ r.daily[n]=e.target.checked; save(); renderAll(); };
    if(n===3){
      /* actual step count — reaching the target ticks the box for you */
      const wrap=document.createElement('span'); wrap.className='load'; wrap.style.marginTop='6px';
      const cur=r.steps??'';
      wrap.innerHTML=`<input type="number" step="100" inputmode="numeric" placeholder="${LANG==='ja'?'歩数':LANG==='es'?'pasos':'steps'}" value="${cur}" aria-label="steps today" style="width:92px">
        <span class="x hist">${cur? (cur>=stepTarget? '<span class="pb">'+t('target hit')+'</span>' : t('to go')+' '+(stepTarget-cur).toLocaleString()) : t('of')+' '+stepTarget.toLocaleString()}</span>`;
      const inp=wrap.querySelector('input');
      inp.onclick=e=>e.preventDefault();               /* do not toggle the checkbox */
      inp.oninput=()=>{ const v=parseInt(inp.value,10); r.steps=isNaN(v)?null:v; if(!isNaN(v)) r.daily[3]=v>=stepTarget; save(); };
      inp.onblur=()=>{ flush(true); renderAll(); };
      el.querySelector('.txt').appendChild(wrap);
    }
    $('daily').appendChild(el);
  });

  /* motivation */
  const mv=motivate(i, r, s, isTrain, dl) || {tone:'ok', text:''};
  $('motive').className='motive '+(mv.tone||'ok');
  $('motive').textContent=mv.text||'';
  $('motive').hidden=!mv.text;

  /* session */
  const totalSets=s.ex.reduce((a,e)=>a+e.s,0);
  const doneSets=Object.values(r.sets||{}).reduce((a,v)=>a+v.filter(Boolean).length,0);
  const gym=GYM[sel.getDay()] || (isTrain?['20:00','21:15']:null);
  $('m2').innerHTML=(gym?gym[0]+'–'+gym[1]+'<br>':'')+t(s.name)+'<br>'+doneSets+' / '+totalSets+' '+t('sets this week').split(' ')[0];
  {
    /* which muscles today hits, in their colours, sized by sets */
    let strip=$('mstrip');
    if(!strip){ strip=document.createElement('div'); strip.id='mstrip'; $('work').parentNode.insertBefore(strip, $('work')); }
    const by={}; s.ex.forEach(e=>{ by[e.g]=(by[e.g]||0)+e.s; });
    const order=Object.keys(by).filter(g=>g!=='cond').sort((a,b)=>by[b]-by[a]);
    strip.innerHTML=order.map(g=>`<span style="--mg:${MCOL[g]}"><i class="mdot"></i>${t(GROUPS[g])} <b>${by[g]}</b></span>`).join('');
    strip.hidden=!order.length;
  }
  $('work').innerHTML='';
  if(LIFT_KEYS[s.key]){
    const pv=previousSameSession(ymd(sel), s.key), pr=pv?sessionReview(pv.r, sessionFor(pv.d).ex):null;
    if(pr && !(r.gym&&r.gym.end)){
      const lc=document.createElement('div'); lc.className='row lastrev';
      lc.innerHTML=`<span class="txt"><span class="k">${t('Last time')} · ${SESSION_LABEL(s.key)} · ${pv.d.toLocaleDateString(LOCALE(),{day:'numeric',month:'short'})} · ${Math.round(pr.dur/60)} min · ${t('Session score')} ${pr.score}</span>
        <span class="t">${t('Focus today')}</span><ul class="rv-tips">${reviewTips(pr).slice(0,2).map(tp=>'<li>'+tipText(tp,sessionFor(pv.d).ex)+'</li>').join('')}</ul></span>`;
      $('work').appendChild(lc);
    }
  }
  if(LIFT_KEYS[s.key] || dl){
    const w=weekPlan(i), wc=document.createElement('div');
    wc.className='row wk'+(w.deload?' dl':'');
    wc.innerHTML=`<span class="txt"><span class="k">${wkLabel(Math.min(Math.max(weekOf(i),1),WEEKS.length))}</span><span class="t disp">${t(w.t)}</span><span class="s">${t(w.d)}</span><span class="eff">${t(EFFORT[w.rir])}</span></span>`;
    $('work').appendChild(wc);
  }

  /* make-up prompt: only on today, only when there is a recent miss and today is free */
  const tIdx=dayIndex(new Date()), mk=suggestedMakeup();
  if(i===tIdx && mk && mk.mode==='return' && s.key!=='return'){
    const el=document.createElement('div'); el.className='row makeup ret';
    el.innerHTML='<span class="txt"><span class="t">'+mk.gap+' '+t('days since you last lifted')+'</span><span class="s">'+
      t('Do not pick the rotation back up at full weight — that is how comebacks end in week one. Do a <b>Return</b> session today: full body, 60% loads, nothing to failure. Your next normal session eases in at 85%, then you are back to full numbers.')+'</span><span class="acts"></span></span>';
    const b=document.createElement('button'); b.className='act go'; b.textContent=t('Do Return session today');
    b.onclick=()=>setOverride(sel,'return');
    el.querySelector('.acts').appendChild(b);
    $('work').appendChild(el);
  }else if(i===tIdx && mk && !isTrain && !overridden){
    const el=document.createElement('div'); el.className='row makeup';
    const L=new Proxy({},{get:(_,k)=>SESSION_LABEL(k)});
    el.innerHTML = mk.mode==='restart'
      ? '<span class="txt"><span class="t">'+mk.missed+' '+t('sessions missed this week')+'</span><span class="s">'+t('Do not chase them. Pick the rotation back up with')+' '+L[mk.key]+' '+t('today and carry on from there.')+'</span><span class="acts"></span></span>'
      : '<span class="txt"><span class="t">'+t('Missed:')+' '+fmtD(mk.d)+' '+L[mk.key]+'</span><span class="s">'+t('Today is a rest day, so it is the right day to make it up. Do the missed session now and continue the normal rotation from tomorrow.')+'</span><span class="acts"></span></span>';
    const b=document.createElement('button'); b.className='act go';
    b.textContent=t('Do')+' '+SESSION_LABEL(mk.key)+' '+t('today');
    b.onclick=()=>setOverride(sel, mk.key);
    el.querySelector('.acts').appendChild(b);
    const rb=document.createElement('button'); rb.className='act'; rb.textContent=t('Or shuffle a full body');
    rb.onclick=()=>setRandom(sel,false);
    el.querySelector('.acts').appendChild(rb);
    $('work').appendChild(el);
  }
  /* session switcher — the plan is stated first; the alternatives sit behind Change */
  {
    const el=document.createElement('div'); el.className='row switcher';
    const natural=(sessMap()[sel.getDay()]||REST).key, moved=movedEarly(sel);
    const dayName=sel.toLocaleDateString(LOCALE(),{weekday:'long'});
    const planLine = moved ? t('You did this session a day early, so today is recovery.')
      : overridden ? t('You switched this day. The plan was')+' '+SESSION_LABEL(natural)+'.'
      : s.key==='random' ? t('One of each pattern, 3 × 10. Tap Random again to shuffle. Tap the scheduled day to go back.')
      : t('This is the planned session for today.');
    el.innerHTML='<span class="txt"><span class="plan-h"><span class="plan-t"><span class="k">'+(overridden?t('Switched to'):t("Today's plan"))+' · '+dayName+'</span><span class="t">'+SESSION_LABEL(s.key)+(s.key!=='rest'&&s.key!=='random'?' · '+t(s.name):s.key==='rest'?' · '+t(s.name):'')+'</span></span>'+
      '<button class="act plan-b" id="swToggle" aria-expanded="'+(swOpen?'true':'false')+'">'+(overridden?t('Back to plan'):t(swOpen?'Close':'Change'))+'</button></span>'+
      '<span class="s plan-s">'+planLine+'</span>'+
      '<span class="plan-alt"'+(swOpen?'':' hidden')+'><span class="acts seg" role="group" aria-label="Session type"></span><span class="s">'+t('The plan is Push on Tuesday, Pull on Thursday, Legs on Saturday. Every other day is recovery. Change a day only to make up a missed session or to train a day early.')+'</span></span></span>';
    const a=el.querySelector('.acts');
    [['push','Push'],['pull','Pull'],['legs','Legs'],['return','Return'],['random','Random'],['rest','Rest']].forEach(([k,lab])=>{
      const b=document.createElement('button');
      b.className='act'+(s.key===k?' on':'');
      b.textContent=t(lab);
      if(k===natural) b.classList.add('sched');
      b.title = k===natural ? t('Scheduled for this weekday') : '';
      b.onclick=()=>{ if(k==='random'){ setRandom(sel, s.key==='random'); return; } if(s.key===k) return; swOpen=false; setOverride(sel,k); };
      a.appendChild(b);
    });
    el.querySelector('#swToggle').onclick=()=>{ if(overridden){ swOpen=false; setOverride(sel,natural); return; } swOpen=!swOpen; renderDay(); };
    $('work').appendChild(el);
  }

  if(isTrain){
    const g=r.gym||{}, mins=gymDuration(g), running=!!(g.start&&!g.end), av=avgSession();
    const gr=document.createElement('div'); gr.className='row gymclock';
    const planned=GYM[sel.getDay()] || ['20:00','21:15'];
    let sub;
    if(g.start&&g.end)      sub=clockOf(g.start)+'–'+clockOf(g.end)+' · '+mins+' min'+(av&&av.n>1?' · '+t('your average')+' '+av.avg+' min':'');
    else if(running)        sub=t('Started')+' '+clockOf(g.start)+' · '+t('running')+' '+mins+' min';
    else                    sub=t('Planned')+' '+planned[0]+'–'+planned[1]+(av?' · '+t('your average')+' '+av.avg+' min '+t('over')+' '+av.n+' '+t('sessions'):'');
    gr.innerHTML='<span class="txt"><span class="t">'+t(running?'In the gym':(g.end?'Session logged':'Gym'))+'</span>'+(running?'<span class="sess-big mono sess-clock" aria-label="'+t('Session time')+'">'+plElapsed(g)+'</span>':'')+'<span class="s">'+sub+'</span></span><span class="acts"></span>';
    const ga=gr.querySelector('.acts');
    const btn=document.createElement('button');
    btn.className='act'+(running?' live':'');
    btn.textContent = t(running ? 'Finish session' : (g.end ? 'Log again' : 'Start session'));
    btn.onclick=()=>{ if(running){ finishWorkout(); } else { gymStart(ymd(sel)); openPlayer(); } };
    ga.appendChild(btn);
    if(g.start){
      const clr=document.createElement('button');
      clr.className='act'; clr.textContent=t('Clear');
      clr.onclick=()=>{ delete r.gym; delete r.ev; save(); renderAll(); };
      ga.appendChild(clr);
    }
    $('work').appendChild(gr);
  }

  const nextIdx = s.ex.findIndex((e,n)=>{ const v=r.sets[n]; return !v || v.length<e.s || !v.every(Boolean); });
  if(isTrain && s.ex.length){ const h=document.createElement('div'); h.className='row listhint'; h.innerHTML='<span class="s">'+t('Swipe a row right to tick a set, left to undo. Tap the picture to start there.')+'</span>'; $('work').appendChild(h); }
  s.ex.forEach((e0,n)=>{
    const e = e0;
    if(!r.sets[n]) r.sets[n]=Array(e.s).fill(false);
    if(r.sets[n].length!==e.s) r.sets[n]=r.sets[n].slice(0,e.s).concat(Array(Math.max(0,e.s-r.sets[n].length)).fill(false));
    const done=r.sets[n].every(Boolean);
    const doneCount=r.sets[n].filter(Boolean).length;
    /* a clean list: only the next exercise to do is open, unless the user opened or closed a row */
    const isNext = n===nextIdx;
    const open = r.open && r.open[n]!==undefined ? r.open[n] : isNext;
    const el=document.createElement('div');
    el.className='row ex'+(done?' done':'')+(open?'':' shut')+(isNext?' next':'');
    el.dataset.g=e.g; el.style.setProperty('--mg', MCOL[e.g]||MCOL.cond);
    el.innerHTML=`<span class="txt">
        <button class="exhead" aria-expanded="${open}" aria-controls="body-${n}">
          ${thumb(e.n)}
          <span class="hd">
            ${isNext?'<span class="nx">'+t('Next')+'</span>':''}<span class="t">${t(e.n)}</span>
            <span class="s">${e.s} × ${t(e.r[ph])} · ${muscleFig(e.g)}${t(e.m[0])}</span>
            ${e.tech&&e.tech.length?'<span class="techs">'+techChips(e)+'</span>':''}
          </span>
          <span class="tick mono">${doneCount}/${e.s}</span>
          <span class="chev" aria-hidden="true"></span>
        </button>
        <span class="exbody" id="body-${n}">
          <span class="muscles"></span>
          <span class="sets"></span>
          <span class="load"></span>
          <span class="acts"></span>
          <div class="cue" id="cue-${n}" hidden>${t(e.c)}</div>
        </span>
        <span class="exbar" aria-hidden="true"><i style="width:${e.s?doneCount/e.s*100:0}%"></i></span>
        <span class="swl" aria-hidden="true">${t('Undo')}</span><span class="swr" aria-hidden="true">+1</span>
      </span>`;

    const head=el.querySelector('.exhead');
    head.onclick=(ev)=>{
      if(el.dataset.swiped){ delete el.dataset.swiped; return; }
      if(ev && ev.target && ev.target.closest && ev.target.closest('.exthumb') && isTrain){ gymStart(ymd(sel)); openPlayer(); pIdx=n; renderPlayer(); return; }
      if(!r.open) r.open={};
      const nowOpen = el.classList.contains('shut');
      r.open[n]=nowOpen;
      el.classList.toggle('shut', !nowOpen);
      head.setAttribute('aria-expanded', String(nowOpen));
      save();
    };

    { let x0=null,y0=0,dx=0,lock=0;
      head.addEventListener('touchstart',ev=>{ const c=ev.touches[0]; x0=c.clientX; y0=c.clientY; dx=0; lock=0; },{passive:true});
      head.addEventListener('touchmove',ev=>{ if(x0===null) return; const c=ev.touches[0]; dx=c.clientX-x0; const dy=c.clientY-y0;
        if(!lock){ if(Math.abs(dx)>10 && Math.abs(dx)>Math.abs(dy)*1.2) lock=1; else if(Math.abs(dy)>10) lock=2; }
        if(lock===1){ const m=Math.max(-90,Math.min(90,dx)); head.style.transform='translateX('+m+'px)'; el.classList.toggle('sw-r',m>30); el.classList.toggle('sw-l',m<-30); } },{passive:true});
      const end=()=>{ if(x0===null) return; const go=lock===1?dx:0; x0=null; head.style.transform=''; el.classList.remove('sw-r','sw-l');
        if(Math.abs(go)<60) return;
        el.dataset.swiped='1'; setTimeout(()=>{ delete el.dataset.swiped; },350);
        const v=r.sets[n];
        if(go>0){ const x=v.indexOf(false); if(x>=0){ buzz(15); tickSet(r,n,x,e); } }
        else { const x=v.lastIndexOf(true); if(x>=0) tickSet(r,n,x,e); } };
      head.addEventListener('touchend',end,{passive:true}); head.addEventListener('touchcancel',end,{passive:true}); }
    const mus=el.querySelector('.muscles');
    e.m.forEach((m,mi)=>{
      const tg=document.createElement('span');
      tg.className='mus'+(mi===0?' p':''); tg.textContent=t(m);
      mus.appendChild(tg);
    });

    const box=el.querySelector('.sets');
    for(let x=0;x<e.s;x++){
      const p=document.createElement('button');
      p.className='pip'; p.textContent=x+1;
      p.setAttribute('aria-pressed', r.sets[n][x]?'true':'false');
      p.setAttribute('aria-label', e.n+' set '+(x+1));
      if(pulsePip===e.n+'#'+x){ p.classList.add('pop'); pulsePip=null; }
      p.onclick=()=>tickSet(r,n,x,e);
      box.appendChild(p);
    }

    /* suggested weights per set + progression rule */
    const plan=setWeights(e.n, e.s, e.r[ph]);
    if(plan){
      /* the weight sits under its set number, where you look while loading the bar */
      el.querySelectorAll('.sets .pip').forEach((pp,x)=>{ if(plan.list[x]!=null) pp.dataset.w=plan.list[x]; });
      const p=document.createElement('div');
      p.className='plan';
      const vk=plan.note.kind;
      const badge = vk==='up' ? '<span class="vd up">+'+plan.inc+' kg</span>'
                  : vk==='deload' ? '<span class="vd dn">'+t('Deload')+'</span>'
                  : vk==='hold' ? '<span class="vd hold">'+t('Repeat')+'</span>'
                  : vk==='return' ? '<span class="vd ret">'+t('Return')+'</span>'
                  : '<span class="vd est">'+t('Estimate')+'</span>';
      p.innerHTML=`${badge}<span class="mono" hidden>${plan.list.join(' → ')} kg</span><span class="pl2">${t(plan.note.text)}${plan.unit==='db'?' '+t('Per hand.'):''}</span>`;
      el.querySelector('.sets').after(p);
      const gl=document.createElement('div'); gl.className='gear'; gl.innerHTML=gearLine(e.n, plan, (r.load[n]||{}).w); p.after(gl);
    }

    /* load logging */
    if(e.g!=='cond'){
      const lw=el.querySelector('.load');
      const cur=r.load[n]||{};
      const last=state.last[e.n], pb=state.pb[e.n];
      const inc=incFor(e.n);
      lw.innerHTML=`<button class="stp" type="button" aria-label="${e.n} minus ${inc} kg">−</button><input type="number" step="0.5" inputmode="decimal" placeholder="${last&&last.w?last.w:'kg'}" value="${cur.w??''}" aria-label="${e.n} weight"><button class="stp" type="button" aria-label="${e.n} plus ${inc} kg">+</button>
        <span class="x">×</span>
        <input type="number" step="1" inputmode="numeric" placeholder="${last&&last.r?last.r:'reps'}" value="${cur.r??''}" aria-label="${e.n} reps">
        <span class="hist">${last?`${t('last')} ${last.w} × ${last.r}`:t('first time')}${pb?` · <span class="pb">${t('PB')} ${pb.w} kg</span>`:''}</span>`;
      const [wi,ri]=lw.querySelectorAll('input');
      const [minus,plus]=lw.querySelectorAll('.stp');
      const step=(dir)=>{
        /* start from what is typed, else the suggested working weight, else last */
        let base=parseFloat(wi.value);
        if(isNaN(base)){ const pl=setWeights(e.n,e.s,e.r[ph]); base = pl ? pl.list[pl.list.length-1] : (state.last[e.n]?state.last[e.n].w:0); }
        const v=Math.max(0, Math.round((base+dir*inc)*2)/2);
        wi.value=v; commit(true); clearTimeout(saveTimer); flush(true);
      };
      minus.onclick=()=>step(-1); plus.onclick=()=>step(1);
      const commit=(rerender)=>{
        const w=parseFloat(wi.value), rp=parseInt(ri.value,10);
        r.load[n]={w:isNaN(w)?null:w, r:isNaN(rp)?null:rp};
        if(!isNaN(w) && !returnMode){
          const entry={w, r:isNaN(rp)?null:rp, d:k};
          state.last[e.n]=entry;
          if(!state.pb[e.n]||w>state.pb[e.n].w){
            const wasPB=!!state.pb[e.n];
            state.pb[e.n]=entry;
            if(wasPB && (!prTold[e.n] || prTold[e.n]<w)){ prTold[e.n]=w; celebratePR(e.n,w); }
          }
          /* one history entry per exercise per day, overwritten as you edit */
          if(!state.hist[e.n]) state.hist[e.n]=[];
          const h=state.hist[e.n];
          if(h.length && h[h.length-1].d===k) h[h.length-1]=entry; else h.push(entry);
          if(h.length>24) h.shift();
        }
        save();
        if(rerender===true) renderDay();
      };
      wi.oninput=()=>{ commit(false); const gl=el.querySelector('.gear'); if(gl) gl.innerHTML=gearLine(e.n, plan, parseFloat(wi.value)); }; ri.oninput=()=>commit(false);
      wi.onblur=()=>{ commit(true); clearTimeout(saveTimer); flush(true); };
      ri.onblur=()=>{ commit(true); clearTimeout(saveTimer); flush(true); };
    }

    const acts=el.querySelector('.acts');
    const cb=document.createElement('button');
    cb.className='act'; cb.textContent=t('How to do it');
    cb.setAttribute('aria-expanded','false'); cb.setAttribute('aria-controls','cue-'+n);
    cb.onclick=()=>{ const c=el.querySelector('#cue-'+n), open=c.hidden; c.hidden=!open; cb.setAttribute('aria-expanded',String(open)); };
    acts.appendChild(cb);

    const hold=holdSeconds(e.r[ph]);
    if(hold){
      const tb=document.createElement('button');
      tb.className='act'; tb.textContent=t('Start')+' '+e.r[ph];
      tb.onclick=()=>startTimer(hold,e.n);
      acts.appendChild(tb);
    }
    /* New tabs are blocked inside the app's sandbox, so try to open and fall
       back to handing over a copyable link. */
    const url='https://www.youtube.com/results?search_query='+encodeURIComponent(e.n+' proper form');
    const v=document.createElement('a');
    v.className='act'; v.textContent=t('Watch form');
    v.href=url; v.target='_blank'; v.rel='noopener noreferrer';
    v.onclick=(ev)=>{
      let win=null;
      try{ win=window.open(url,'_blank','noopener'); }catch(err){}
      if(win){ return; }                       /* opened fine — let it be */
      ev.preventDefault();
      showLink(el, n, url, e.n);
    };
    acts.appendChild(v);

    $('work').appendChild(el);
  });

  if(s.fin){
    const el=document.createElement('div'); el.className='row';
    el.innerHTML=`<span class="txt"><span class="t">${t('Finisher')}</span><span class="s">${t(s.fin[ph])} · ${t(GROUPS.cond)}</span><span class="acts"></span></span>`;
    const a=el.querySelector('.acts');
    [['30s work',30],['60s easy',60]].forEach(([lab,sec])=>{
      const b=document.createElement('button'); b.className='act'; b.textContent=t(lab);
      b.onclick=()=>startTimer(sec,'Finisher · '+lab); a.appendChild(b);
    });
    $('work').appendChild(el);
  }

  /* reset controls */
  const rr=document.createElement('div'); rr.className='row';
  rr.innerHTML='<span class="txt"><span class="s" style="margin-top:0">'+t('Start this session over — clears every set, logged weight and warm-up tick for this day.')+'</span><span class="acts"></span></span>';
  const ra=rr.querySelector('.acts');
  ra.appendChild(dangerBtn('Reset session','Tap again to clear',()=>resetSession(sel)));
  ra.appendChild(dangerBtn('Reset whole day','Tap again — also clears food, habits, weigh-in',()=>resetDay(sel)));
  $('work').appendChild(rr);

  /* analytics */
  const A=analytics(); $('analytics').innerHTML='';
  Object.keys(GROUPS).forEach(g=>{
    const {done,prog}=A[g]; if(!prog) return;
    const pctv=Math.min(100,Math.round(done/prog*100));
    const el=document.createElement('div'); el.className='mbar';
    el.style.setProperty('--mg', MCOL[g]||MCOL.cond);
    el.innerHTML=`<div class="lab"><span class="n"><i class="mdot"></i>${t(GROUPS[g])}</span><span class="v">${done} / ${prog}</span></div>
      <div class="track"><i class="${pctv>=100?'full':''}" style="width:${pctv}%"></i></div>`;
    $('analytics').appendChild(el);
  });

  /* countdown to abs */
  const pj=projection();
  $('abs').innerHTML='';
  if(!pj){
    $('m7').textContent=t('needs a reading');
    const el=document.createElement('div'); el.className='row';
    el.innerHTML='<span class="txt"><span class="t">'+t('Log a body-fat reading')+'</span><span class="s">'+t('Enter weight and body fat below and this fills in — including the date you should hit each milestone.')+'</span></span>';
    $('abs').appendChild(el);
  }else{
    $('m7').textContent=pj.comp.bf.toFixed(1)+'% '+t('now')+' · '+t(pj.measured?'measured':'planned')+' '+pj.rate.toFixed(2)+' kg/wk';
    /* progress from the starting reading toward 10% */
    const goalW=pj.comp.lean/(1-goalBf()/100);
    const bfKeys=Object.keys(state.bf||{}).filter(x=>state.w[x]).sort();
    const startW=state.w[bfKeys[0]];
    const pct=Math.max(0,Math.min(100, (startW-pj.comp.w)/Math.max(0.1,startW-goalW)*100));
    const head=document.createElement('div'); head.className='mbar';
    head.innerHTML='<div class="lab"><span class="n">'+t(isF()?'Toward visible abs (20%)':'Toward a visible six-pack (10%)')+'</span><span class="v">'+
      Math.round(pct)+'%</span></div><div class="track"><i class="'+(pct>=100?'full':'')+'" style="width:'+pct+'%"></i></div>'+
      '<div class="s" style="margin-top:7px">'+pj.comp.fat.toFixed(1)+(LANG==='ja'?' kg 脂肪 · ':LANG==='es'?' kg de grasa · ':' kg fat · ')+pj.comp.lean.toFixed(1)+
      (isF() ? (LANG==='ja'?' kg 除脂肪。この除脂肪体重を保つことが、ただ小さくなるのではなく引き締まった体になる条件だ。':LANG==='es'?' kg magros. Mantener esa masa magra es lo que te deja definida y no solo más pequeña.':' kg lean. Holding that lean mass is what makes you look toned rather than just smaller.') : (LANG==='ja'?' kg 除脂肪。この除脂肪体重を保つことが、ただ小さくなるのではなくシックスパックになる条件だ。':LANG==='es'?' kg magros. Mantener esa masa magra es lo que hace de esto un six-pack y no solo una versión más pequeña de ti.':' kg lean. Holding that lean mass is what makes this a six-pack rather than just a smaller you.'))+'</div>';
    $('abs').appendChild(head);
    pj.out.forEach(m=>{
      const el=document.createElement('div'); el.className='row'+(m.hit?' done':'');
      const right = m.hit ? '<span class="tick mono">'+t('reached')+'</span>'
        : '<span class="tick mono">'+m.when.toLocaleDateString(LOCALE(),{day:'numeric',month:'short'})+'</span>';
      const sub = m.hit ? t(m.note)
        : t(m.note)+' · '+m.lose.toFixed(1)+' '+t('kg to go')+' ('+m.targetW.toFixed(1)+' kg) · '+
          (m.weeks<1?t('under a week'):Math.round(m.weeks)+' '+t('weeks'));
      el.innerHTML='<span class="txt" style="display:flex;align-items:center;gap:10px">'+
        '<span style="flex:1"><span class="t">'+m.bf+'% — '+t(m.label)+'</span><span class="s">'+sub+'</span></span>'+right+'</span>';
      $('abs').appendChild(el);
    });
    if(!pj.measured){
      const el=document.createElement('div'); el.className='row';
      el.innerHTML='<span class="txt"><span class="s" style="margin-top:0">'+t('Dates assume the planned 0.45 kg/week. Once you have two weeks of weigh-ins these switch to your measured rate. Scale body-fat readings drift by several points, so trust the direction more than the number.')+'</span></span>';
      $('abs').appendChild(el);
    }
  }

  /* coach */
  const call=calorieCall(), tr=trend();
  $('m6').textContent = tr.ok ? (tr.perWeek<0?'':'+')+tr.perWeek.toFixed(2)+' '+t('kg/week') : t('needs more data');
  $('coach').innerHTML='';
  const addCoach=(title,body,tone)=>{
    const el=document.createElement('div'); el.className='row coach'+(tone?' '+tone:'');
    el.innerHTML='<span class="txt"><span class="t">'+t(title)+'</span><span class="s">'+body+'</span></span>';
    $('coach').appendChild(el);
  };
  if(tr.ok){
    const lost=(tr.first-tr.latest);
    addCoach('Rate of loss',
      (tr.perWeek<0? (-tr.perWeek).toFixed(2)+' '+t('kg/week')+' ↓' : tr.perWeek.toFixed(2)+' '+t('kg/week')+' ↑')+
      ' · '+Math.round(tr.spanDays)+' d · '+(lost>=0?'−'+lost.toFixed(1):'+'+Math.abs(lost).toFixed(1))+' kg '+(LANG==='ja'?'開始から':LANG==='es'?'desde el inicio':'since you started')+'.',
      call.state==='good'?'ok':'warn');
  }
  addCoach('Calorie call', call.text, call.state==='good'?'ok':(call.state==='wait'?'':'warn'));
  const adj=(call.delta||0);
  if(adj) addCoach('Adjusted targets',
    t('Training days')+' '+(targets().train+adj).toLocaleString()+' kcal · '+t('rest days')+' '+(targets().rest+adj).toLocaleString()+' kcal. '+nums(t('Protein stays 175 g.')), 'warn');

  /* food */
  const TG=targets(), fTrain=foodIsTrain(sel);
  const kc=isF() ? [(fTrain?TG.train:TG.rest).toLocaleString()+' kcal', TG.p+' g P'] : (fTrain?KCAL.train:KCAL.rest).slice();
  if(adj) kc[0]=((fTrain?TG.train:TG.rest)+adj).toLocaleString()+' kcal';
  $('m3').textContent=kc.join(' · ');
  $('m3').title='No natto or neba-neba foods anywhere in this plan.';
  $('food').innerHTML='';
  const todayMeals=mealsFor(sel);
  if(!Array.isArray(r.meals) || r.meals.length<todayMeals.length) r.meals=(r.meals||[]).concat(Array(todayMeals.length-(r.meals||[]).length).fill(false));
  const targetK = (fTrain ? TG.train : TG.rest)+adj, targetP = TG.p;
  const gotK = todayMeals.reduce((a,m,n)=>a+(r.meals[n]?m[3]:0),0), gotP = todayMeals.reduce((a,m,n)=>a+(r.meals[n]?m[4]:0),0);
  const sc=document.createElement('div'); sc.className='fscore';
  sc.innerHTML=`<div class="fs-row"><span>${t('Calories')}</span><b>${gotK.toLocaleString()}</b><span class="of">/ ${targetK.toLocaleString()}</span></div><div class="track"><i style="width:${Math.min(100,gotK/targetK*100)}%"></i></div>
    <div class="fs-row"><span>${t('Protein')}</span><b>${gotP} g</b><span class="of">/ ${targetP} g</span></div><div class="track"><i class="p" style="width:${Math.min(100,gotP/targetP*100)}%"></i></div>`;
  $('food').appendChild(sc);
  renderFoodMode($('food'), sel, r);
  todayMeals.forEach((m,n)=>{
    const el=document.createElement('div');
    el.className='row meal'+(r.meals[n]?' done':''); el.dataset.n=n;
    el.innerHTML=`<input type="checkbox" class="cb" ${r.meals[n]?'checked':''} aria-label="${m[1]} logged">
      <span class="txt"><span class="t"><span class="clock mono">${m[0]}</span>${t(m[1])}</span>${foodIcons(m[2])}<span class="s">${portion(t(m[2]),m[5])}</span><span class="mac">${m[3]} kcal · ${m[4]} ${t('g protein')}</span></span>
      <span class="mbtns">${m[7]>1&&!r.meals[n]?`<button class="act swapb" aria-label="${t('Swap this meal for another with the same calories')}" title="${t('Swap this meal for another with the same calories')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h13l-3.5-3.5M19 16H6l3.5 3.5"/></svg>${t('Swap')}</button>`:''}<button class="act logb${r.meals[n]?' on':''}">${t(r.meals[n]?'Logged':'Log')}</button></span>`;
    const toggle=()=>{ r.meals[n]=!r.meals[n]; save(); renderAll(); };
    el.querySelector('input').onchange=e=>{ r.meals[n]=e.target.checked; save(); renderAll(); };
    el.querySelector('.logb').onclick=toggle;
    { const sb=el.querySelector('.swapb'); if(sb) sb.onclick=()=>{ if(!r.swap) r.swap={}; r.swap[m[8]]=(m[6]+1)%m[7]; save(); renderAll(); }; }
    $('food').appendChild(el);
  });
  const gy=GYM[sel.getDay()] || (isTrain?['20:00','21:15']:null);
  if(gy){
    const el=document.createElement('div'); el.className='row';
    el.innerHTML=`<span class="txt"><span class="t"><span class="clock mono hot">${gy[0]}</span>${t('Gym')} — ${t(s.name)}</span><span class="s">${t('Finish by')} ${gy[1]}. ${t('Lights out')} ${BEDTIME[sel.getDay()]}.</span></span>`;
    $('food').insertBefore(el, $('food').querySelector('.row.meal[data-n="4"]'));
  }
  renderShop();


  /* weight */
  $('wt').value=state.w[k]??'';
  $('bf').value=state.bf[k]??'';
  $('ht').value=heightCm();
  renderFrame();
  const first=Object.keys(state.w).sort()[0];
  $('delta').textContent=(first&&state.w[k])?((state.w[k]-state.w[first])>0?'+':'')+(state.w[k]-state.w[first]).toFixed(1)+' kg '+t('since your first weigh-in'):'';
}
/* ===================== dog training =====================
   A second 90-day plan in its own tab, for the owner's Shiba, Tequila: obedience for a dog that
   already knows the basics. Reliability is built the usual way: duration, then distance, then
   distraction, then the street. It keeps its own log in state.dog so it never touches the lifting log.
   state.dog = { start:'ymd', name, d:{[ymd]:[bool × 5]} }   (three drills + two daily habits)
   Every string is registered in all three languages where it is written (D3), so nothing can be missed. */
const D3=(en,es,ja)=>{ if(!(en in I18N.es)) I18N.es[en]=es; if(!(en in I18N.ja)) I18N.ja[en]=ja; return en; };
const DOG_DRILL={
  att:  [D3('Attention','Atención','アテンション'), D3('Say {dog} once. The moment the eyes meet yours, say “yes” and treat. Never repeat the name.','Di {dog} una vez. En cuanto te mire a los ojos, di «sí» y premia. Nunca repitas el nombre.','{dog}と一度だけ呼ぶ。目が合った瞬間に「イエス」と言っておやつ。名前は繰り返さない。')],
  sit:  [D3('Sit','Sienta','おすわり'), D3('One cue, one time. Reward only when the bottom is down and stays down until you release.','Una orden, una vez. Premia solo cuando el trasero está en el suelo y se queda hasta que liberas.','合図は一度だけ。お尻が床につき、解除するまで動かないときだけ褒める。')],
  down: [D3('Down','Tumba','ふせ'), D3('From a sit, cue once. Reward on the floor between the paws so the elbows stay down.','Desde sentado, una orden. Premia en el suelo entre las patas para que los codos no se levanten.','おすわりから合図は一度。肘が浮かないよう、前足の間の床でおやつをあげる。')],
  stay: [D3('Stay','Quieto','まて'), D3('Cue, pause, walk back to the dog, then reward. Always go back to reward. Do not call out of a stay.','Orden, pausa, vuelve hasta el perro y premia. Vuelve siempre tú a premiar. No lo llames desde el quieto.','合図、間をおく、犬のところへ戻ってから褒める。必ず自分が戻る。「まて」から呼び寄せない。')],
  come: [D3('Recall','Llamada','おいで'), D3('Long line on. Say “come” once in a happy voice, reward generously at your feet, then let go again. Never call to end the fun.','Con la correa larga puesta. Di «ven» una vez con voz alegre, premia mucho a tus pies y vuelve a soltar. Nunca llames para acabar la diversión.','ロングリードをつけたまま。明るい声で「おいで」を一度、足元でたっぷり褒めて、また自由にする。楽しい時間を終わらせるために呼ばない。')],
  lead: [D3('Loose lead','Correa floja','リードを張らない'), D3('The lead goes tight, you stop. It goes slack, you walk. Reward at your knee while the lead hangs loose.','La correa se tensa, te paras. Se afloja, andas. Premia junto a tu rodilla mientras cuelga floja.','リードが張ったら止まる。緩んだら歩く。リードが緩んでいる間に膝の横で褒める。')],
  leave:[D3('Leave it','Déjalo','リーブイット'), D3('Cover the food and wait for the look away. Say “yes” and reward from the other hand, never with the item itself.','Tapa la comida y espera a que aparte la mirada. Di «sí» y premia con la otra mano, nunca con eso mismo.','食べ物を手で隠し、目をそらすのを待つ。「イエス」と言って反対の手から褒める。その物自体は与えない。')],
  drop: [D3('Drop it','Suelta','ちょうだい'), D3('Trade the toy for a treat at the nose. Say “drop” as the mouth opens, then give the toy back.','Cambia el juguete por un premio en la nariz. Di «suelta» cuando abra la boca y devuélvele el juguete.','鼻先のおやつとおもちゃを交換。口が開く瞬間に「ちょうだい」と言い、そのあとおもちゃを返す。')],
  place:[D3('Place','A tu sitio','ハウス（マット）'), D3('Send to the mat and reward lying down on it. The mat means stay there until released.','Mándalo a la manta y premia cuando esté tumbado en ella. La manta significa quedarse hasta que liberes.','マットへ送り、その上で伏せたら褒める。マットは「解除までそこにいる」という意味。')],
  wait: [D3('Wait at doors','Espera en las puertas','ドアの前でまて'), D3('The door opens only while {dog} holds still. Movement closes it. Release with “okay”.','La puerta solo se abre mientras {dog} está quieto. Si se mueve, se cierra. Libera con «vale».','{dog}が動かない間だけドアが開く。動いたら閉める。「オーケー」で解除する。')],
  heel: [D3('Heel','Junto','ヒール'), D3('Short stretches at your left knee, treat at the seam of your trousers. A few steps, then release to sniff.','Tramos cortos junto a tu rodilla izquierda, premio en la costura del pantalón. Unos pasos y libera para olfatear.','左膝の横で短い距離を歩き、ズボンの縫い目の位置でおやつ。数歩歩いたら解除して匂いを嗅がせる。')],
  calm: [D3('Settle','Calma','落ち着く'), D3('On the mat with life going on around. Reward quiet looking around. No cues, just pay for calm.','En la manta con movimiento alrededor. Premia que mire tranquilo. Sin órdenes: solo paga la calma.','周りに動きがある中でマットの上に。静かに周りを見ていたら褒める。合図は出さず、落ち着きにだけ報酬を。')]
};
const DOG_WEEKS=[
  {t:D3('Reset the basics','Repasar la base','基本をやり直す'), d:D3('One cue, one response. Find what {dog} will work for and stop repeating commands.','Una orden, una respuesta. Descubre por qué trabaja {dog} y deja de repetir órdenes.','合図は一度、反応も一度。{dog}が何のためなら動くかを見つけ、合図の繰り返しをやめる。'),
   x:[['att',D3('10 reps indoors, no distractions','10 repeticiones en casa, sin distracciones','室内で10回、気が散るものなし')],['sit',D3('10 reps, release word every time','10 repeticiones, palabra de liberación siempre','10回、毎回解除の言葉を使う')],['lead',D3('5 minutes in the hallway or a quiet street','5 minutos en el pasillo o una calle tranquila','廊下か静かな道で5分')]]},
  {t:D3('Duration','Duración','持続時間'), d:D3('Same cues, held longer. Add seconds, not distance.','Las mismas órdenes, más tiempo. Suma segundos, no distancia.','同じ合図を、より長く。距離ではなく秒数を足す。'),
   x:[['sit',D3('Hold 10 seconds before the reward','Aguanta 10 segundos antes del premio','褒める前に10秒キープ')],['down',D3('Hold 10 seconds','Aguanta 10 segundos','10秒キープ')],['stay',D3('Build to 20 seconds, standing next to {dog}','Llega a 20 segundos, de pie junto a {dog}','{dog}の隣に立ったまま20秒まで伸ばす')]]},
  {t:D3('Distance','Distancia','距離'), d:D3('Step away and come back. If {dog} breaks, halve the distance.','Aléjate y vuelve. Si {dog} se levanta, reduce la distancia a la mitad.','離れて、戻る。{dog}が動いたら距離を半分にする。'),
   x:[['stay',D3('5 steps away and back, 5 reps','5 pasos y vuelta, 5 repeticiones','5歩離れて戻る、5回')],['place',D3('Send from 2 steps, hold 30 seconds','Envíalo desde 2 pasos, 30 segundos','2歩の距離から送り、30秒キープ')],['come',D3('Long line, 5 metres, 5 reps','Correa larga, 5 metros, 5 repeticiones','ロングリード、5メートル、5回')]]},
  {t:D3('Impulse control','Autocontrol','衝動のコントロール'), d:D3('Food and doors are the two best teachers.','La comida y las puertas son los dos mejores maestros.','食べ物とドアが、いちばんの先生になる。'),
   x:[['leave',D3('Covered food on the floor, 8 reps','Comida tapada en el suelo, 8 repeticiones','床の食べ物を手で隠して8回')],['wait',D3('Every door and every meal bowl today','Hoy en cada puerta y en cada comida','今日はすべてのドアと食事の前で')],['drop',D3('5 trades during play','5 intercambios durante el juego','遊びの中で5回交換')]]},
  {t:D3('Outside, quiet places','Fuera, en sitios tranquilos','外の静かな場所で'), d:D3('Everything from weeks 1 to 4, moved outdoors. Expect it to fall apart at first. Lower the bar and pay well.','Todo lo de las semanas 1 a 4, en la calle. Al principio se desmorona. Baja el listón y paga bien.','1〜4週目の内容を外で行う。最初は崩れるもの。ハードルを下げて、しっかり褒める。'),
   x:[['att',D3('10 reps on a quiet street','10 repeticiones en una calle tranquila','静かな道で10回')],['lead',D3('10 minutes, stop every time it goes tight','10 minutos, párate cada vez que se tense','10分、リードが張るたびに止まる')],['come',D3('Long line, 8 metres, 5 reps','Correa larga, 8 metros, 5 repeticiones','ロングリード、8メートル、5回')]]},
  {t:D3('Recall week','Semana de la llamada','おいでの週'), d:D3('The one that matters most for a Shiba. The long line stays on all week.','La que más importa en un Shiba. La correa larga no se quita en toda la semana.','柴犬にとっていちばん大事な練習。今週はずっとロングリードをつけたまま。'),
   x:[['come',D3('10 metres, 8 reps, the best treats you have','10 metros, 8 repeticiones, los mejores premios','10メートル、8回、いちばん良いおやつで')],['att',D3('Name once while {dog} is sniffing, 10 reps','El nombre una vez mientras {dog} olfatea, 10 repeticiones','{dog}が匂いを嗅いでいるときに名前を一度、10回')],['stay',D3('Stay, walk to the end of the line, return','Quieto, camina hasta el final de la correa y vuelve','まて、リードの端まで歩いて戻る')]]},
  {t:D3('Distractions','Distracciones','気が散る状況'), d:D3('Add one distraction at a time: a toy, food on the ground, a person.','Añade una distracción cada vez: un juguete, comida en el suelo, una persona.','気が散るものは一度に一つだけ足す。おもちゃ、地面の食べ物、人。'),
   x:[['leave',D3('Food on the ground on a walk, 5 passes','Comida en el suelo durante el paseo, 5 pasadas','散歩中に地面の食べ物の横を5回通る')],['sit',D3('Sit while a person walks past, 5 reps','Sentado mientras pasa una persona, 5 repeticiones','人が通り過ぎる間おすわり、5回')],['lead',D3('Past another dog, at a distance {dog} can handle','Junto a otro perro, a una distancia que {dog} tolere','他の犬の横を、{dog}が落ち着いていられる距離で通る')]]},
  {t:D3('Longer stays','Quietos más largos','長いまて'), d:D3('One minute is the target. Build it in small steps.','El objetivo es un minuto. Constrúyelo poco a poco.','目標は1分。少しずつ伸ばす。'),
   x:[['stay',D3('Down-stay 1 minute, you 5 steps away','Tumbado quieto 1 minuto, tú a 5 pasos','ふせでまて1分、5歩離れて')],['place',D3('On the mat for 3 minutes while you move around','En la manta 3 minutos mientras te mueves','自分が動き回る間、マットの上で3分')],['wait',D3('Wait at the kerb on every crossing','Espera en el bordillo en cada cruce','横断のたびに縁石で待つ')]]},
  {t:D3('Easy week','Semana suave','軽めの週'), d:D3('Short, fun sessions. Only things {dog} gets right. Keep the streak, lower the effort.','Sesiones cortas y divertidas. Solo lo que {dog} hace bien. Mantén la racha, baja el esfuerzo.','短く楽しいセッション。{dog}が確実にできることだけ。連続は守り、負荷は下げる。'),
   x:[['att',D3('5 easy reps','5 repeticiones fáciles','簡単に5回')],['come',D3('3 easy recalls, big reward','3 llamadas fáciles, gran premio','簡単なおいでを3回、大きなご褒美')],['calm',D3('5 minutes on the mat at home','5 minutos en la manta en casa','家でマットの上に5分')]]},
  {t:D3('Heel','Junto','ヒール'), d:D3('Close walking for short stretches, then free to sniff. Sniffing is the reward.','Caminar pegado en tramos cortos y luego libre para olfatear. Olfatear es el premio.','短い距離をぴったり歩き、そのあと自由に匂いを嗅がせる。匂い嗅ぎがご褒美。'),
   x:[['heel',D3('10 steps at the knee, 6 reps','10 pasos junto a la rodilla, 6 repeticiones','膝の横で10歩、6回')],['lead',D3('15 minutes, loose all the way','15 minutos, floja todo el tiempo','15分、最後までリードを緩めたまま')],['leave',D3('Walk past dropped food without a cue','Pasa junto a comida caída sin dar la orden','合図なしで落ちている食べ物の横を通る')]]},
  {t:D3('Busy places','Sitios concurridos','人の多い場所'), d:D3('Station front, the park at the weekend, a café terrace. Stay far enough away that {dog} can still eat.','La estación, el parque en fin de semana, una terraza. Quédate lo bastante lejos para que {dog} aún acepte comida.','駅前、週末の公園、カフェのテラス。{dog}がおやつを食べられる距離を保つ。'),
   x:[['calm',D3('10 minutes on the mat outside a café','10 minutos en la manta en una terraza','カフェの外でマットの上に10分')],['att',D3('10 reps in a busy place','10 repeticiones en un sitio concurrido','人の多い場所で10回')],['heel',D3('20 steps past people','20 pasos pasando junto a gente','人の横を20歩')]]},
  {t:D3('Put it together','Unirlo todo','ひとつにまとめる'), d:D3('Chain the cues into one routine and reward only at the end.','Encadena las órdenes en una rutina y premia solo al final.','合図をつなげて一連の流れにし、最後にだけ褒める。'),
   x:[['sit',D3('Sit, down, stay 30 seconds, come: one reward at the end','Sienta, tumba, quieto 30 segundos, ven: un premio al final','おすわり、ふせ、まて30秒、おいで。ご褒美は最後に一度')],['place',D3('Send to the mat from across the room, 2 minutes','Envíalo a la manta desde el otro lado de la sala, 2 minutos','部屋の反対側からマットへ送り、2分')],['come',D3('Recall away from play, 5 reps','Llamada en mitad del juego, 5 repeticiones','遊びの途中から呼び戻す、5回')]]},
  {t:D3('Test week','Semana de prueba','テストの週'), d:D3('Run every cue once, cold, outdoors. Write down what held and what did not. That list is the next 90 days.','Haz cada orden una vez, en frío, en la calle. Apunta qué aguantó y qué no. Esa lista son los próximos 90 días.','すべての合図を、準備なしで、外で一度ずつ。できたこと、できなかったことを書き出す。それが次の90日の計画になる。'),
   x:[['att',D3('Name once in a busy place: pass or not','El nombre una vez en un sitio concurrido: pasa o no','人の多い場所で名前を一度。できたか、できなかったか')],['stay',D3('Down-stay 1 minute outdoors','Tumbado quieto 1 minuto en la calle','外でふせのまて1分')],['come',D3('Recall on the long line past a distraction','Llamada con la correa larga junto a una distracción','気が散るものの横を通ってロングリードで呼び戻す')]]}
];
const DOG_HABITS=[
  [D3('Walk','Paseo','散歩'), D3('30 minutes on a loose lead. Let {dog} sniff. That is the walk.','30 minutos con la correa floja. Deja que {dog} olfatee. Eso es el paseo.','リードを緩めて30分。{dog}に匂いを嗅がせる。それが散歩。')],
  [D3('Two short sessions','Dos sesiones cortas','短いセッションを2回'), D3('5 minutes each. Stop while {dog} still wants more.','5 minutos cada una. Para cuando {dog} todavía quiera más.','1回5分。{dog}がまだやりたがっているうちに終える。')]
];
const DOG_RULES=[
  D3('Short sessions. A Shiba quits when bored. Five minutes beats twenty.','Sesiones cortas. Un Shiba se planta cuando se aburre. Cinco minutos valen más que veinte.','セッションは短く。柴犬は飽きるとやめる。20分より5分。'),
  D3('Pay well. Chicken or cheese outdoors, normal food indoors.','Paga bien. Pollo o queso en la calle, su comida normal en casa.','報酬はしっかり。外では鶏肉かチーズ、室内ではいつものフード。'),
  D3('Say it once, wait, then reward or reset. No repeating, no scolding.','Dilo una vez, espera, y premia o vuelve a empezar. Sin repetir, sin regañar.','一度言って、待って、褒めるかやり直す。繰り返さない、叱らない。'),
  D3('Outside fenced areas the long line stays on. Most Shibas are never safe off lead near roads.','Fuera de zonas valladas la correa larga no se quita. La mayoría de los Shiba nunca son fiables sueltos cerca de carreteras.','囲いのない場所ではロングリードを外さない。ほとんどの柴犬は、道路の近くでノーリードにできるほど確実にはならない。')
];
D3('Dog','Perro','犬'); D3("Today's training",'Entrenamiento de hoy','今日のトレーニング'); D3('Start a 5 min session','Empezar sesión de 5 min','5分のセッションを始める');
D3('Dog session','Sesión del perro','犬のセッション'); D3('Rules for a Shiba','Reglas para un Shiba','柴犬のルール'); D3('Restart dog plan from today','Reiniciar el plan del perro desde hoy','犬のプランを今日からやり直す');
D3('Week by week','Semana a semana','週ごとの流れ'); D3('90 days','90 días','90日間'); D3('Dog name','Nombre del perro','犬の名前'); D3('streak','racha','連続'); D3('This week','Esta semana','今週'); D3('Shiba Inu','Shiba Inu','柴犬');
D3('days trained','días entrenados','日トレーニング済み');
const DOG_PHOTO={   /* AI pictures made from two photos on Tequila's own Instagram, 30 Nov */
  att:'hf_20261130_143032_d90a4032-5076-4c6c-b5b7-f5d29399ed41.png',
  sit:'hf_20261130_143033_355d8da4-5d08-47f8-ae98-0ea084e32b71.png',
  down:'hf_20261130_143034_85320953-6d80-4f3f-8149-3f5a1c8ec234.png',
  stay:'hf_20261130_143044_c7f7a636-8684-4deb-87bf-01bf8fb3db39.png',
  come:'hf_20261130_143030_157614cc-d701-437e-bd6a-e6178832d54b.png',
  lead:'hf_20261130_143031_8ede4d63-a482-48b7-82c8-3c56d526dd04.png',
  leave:'hf_20261130_143032_9bcd26d6-d1f3-4a80-b4d9-fe762fa7285f.png',
  drop:'hf_20261130_143039_dcaad9d7-f31f-47dc-ab35-3afa57299975.png',
  place:'hf_20261130_143038_a57fffa3-0e8a-4585-868f-9edfd9cdad83.png',
  wait:'hf_20261130_143037_c0fe872b-f3f3-4a44-9b17-fe8cf796a5e8.png',
  heel:'hf_20261130_143036_e9fef37c-de18-4976-bf10-22f24544650c.png',
  calm:'hf_20261130_143038_5729db65-d531-4d6a-a23f-2005c3ead4f5.png'
};
function dogState(){ const g=(state.dog&&typeof state.dog==='object')?state.dog:{}; return { start:g.start||null, name:(g.name||'Tequila'), d:g.d||{} }; }
function dogWrite(fn){ if(!state.dog||typeof state.dog!=='object') state.dog={}; if(!state.dog.d) state.dog.d={}; fn(state.dog); save(); }
const dogText = str => t(str).replace(/\{dog\}/g, dogState().name);
function dogDayIndex(){ const g=dogState(); if(!g.start) return 0; const a=new Date(g.start+'T00:00:00'), b=new Date(ymd(new Date())+'T00:00:00'); return Math.max(0, Math.min(DAYS-1, Math.round((b-a)/86400000))); }
const dogWeek = i => Math.min(DOG_WEEKS.length-1, Math.floor(i/7));
function dogItems(i){ const w=DOG_WEEKS[dogWeek(i)]; return w.x.map(([k,goal])=>({k, name:DOG_DRILL[k][0], how:DOG_DRILL[k][1], goal})).concat(DOG_HABITS.map(h=>({k:'habit', name:h[0], how:h[1], goal:''}))); }
const dogDone = k => { const a=dogState().d[k]; return Array.isArray(a) ? a.filter(Boolean).length : 0; };
function dogStreak(){ let n=0; const d=new Date(); if(!dogDone(ymd(d))) d.setDate(d.getDate()-1); while(dogDone(ymd(d))>0 && n<400){ n++; d.setDate(d.getDate()-1); } return n; }
function renderDog(){
  const root=$('dogRoot'); if(!root) return;
  const g=dogState(), i=dogDayIndex(), wk=dogWeek(i), W=DOG_WEEKS[wk], today=ymd(new Date());
  const items=dogItems(i), ticks=(g.d[today]||[]), done=items.filter((x,n)=>ticks[n]).length;
  const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const dayLine = LANG==='ja' ? `90日中 ${i+1}日目 · 第${wk+1}週` : LANG==='es' ? `Día ${i+1} de 90 · semana ${wk+1}` : `Day ${i+1} of 90 · week ${wk+1}`;
  const trained=Object.keys(g.d).filter(k=>dogDone(k)>0).length;
  let cells='';
  if(g.start){ for(let n=0;n<DAYS;n++){ const k=ymd(addDays(new Date(g.start+'T00:00:00'),n)), c=dogDone(k); cells+=`<i class="${c>=5?'full':c>0?'part':''}${n===i?' now':''}"></i>`; } }
  else { for(let n=0;n<DAYS;n++) cells+=`<i class="${n===0?'now':''}"></i>`; }
  root.innerHTML=`
    <header class="dog-head">
      <div class="dog-id"><span class="disp dog-name">${esc(g.name)}</span><span class="dog-breed">${t('Shiba Inu')}</span></div>
      <div class="dog-sub"><span>${dayLine}</span><span>${t('streak')} ${dogStreak()} d</span></div>
      <div class="track"><i style="width:${(i+1)/DAYS*100}%"></i></div>
    </header>
    <section aria-labelledby="dg1">
      <div class="sect-h"><h3 class="disp" id="dg1">${t("Today's training")}</h3><span class="meta" id="dogMeta">${done} / ${items.length}</span></div>
      <div class="card" id="dogList">
        <div class="row dog-week"><span class="txt"><span class="t">${t('This week')}: ${dogText(W.t)}</span><span class="s">${dogText(W.d)}</span></span></div>
        ${items.map((x,n)=>`<label class="row dog-item${ticks[n]?' done':''}"><input type="checkbox" class="cb" data-n="${n}" ${ticks[n]?'checked':''}>
          ${DOG_PHOTO[x.k]?`<img class="dog-ph" src="${PHOTO_BASE+DOG_PHOTO[x.k]}" alt="" loading="lazy" decoding="async" onerror="this.remove()">`:''}
          <span class="txt"><span class="t">${dogText(x.name)}</span>${x.goal?`<span class="dog-goal">${dogText(x.goal)}</span>`:''}<span class="s">${dogText(x.how)}</span></span></label>`).join('')}
      </div>
      <button class="start-cta" id="dogGo">${t('Start a 5 min session')}</button>
    </section>
    <section aria-labelledby="dg2">
      <div class="sect-h"><h3 class="disp" id="dg2">${t('90 days')}</h3><span class="meta">${trained} ${t('days trained')}</span></div>
      <div class="card dog-grid" id="dogGrid">${cells}</div>
    </section>
    <section aria-labelledby="dg3">
      <div class="sect-h"><h3 class="disp" id="dg3">${t('Week by week')}</h3></div>
      <div class="card" id="dogWeeks">${DOG_WEEKS.map((w,n)=>`<div class="row dog-wk${n===wk?' cur':''}${n<wk?' past':''}"><span class="dog-wn mono">${n+1}</span><span class="txt"><span class="t">${dogText(w.t)}</span><span class="s">${dogText(w.d)}</span></span></div>`).join('')}</div>
    </section>
    <section aria-labelledby="dg4">
      <div class="sect-h"><h3 class="disp" id="dg4">${t('Rules for a Shiba')}</h3></div>
      <div class="card">${DOG_RULES.map(r=>`<div class="row"><span class="txt"><span class="s dog-rule">${dogText(r)}</span></span></div>`).join('')}</div>
    </section>
    <div class="musicset dog-set"><label for="dogName">${t('Dog name')}</label><div class="ms-in"><input id="dogName" type="text" maxlength="20" autocomplete="off" value="${esc(g.name)}"><button class="act" id="dogNameSave">${t('Save')}</button></div></div>
    <div class="tools" id="dogTools"></div>`;
  root.querySelectorAll('#dogList .cb').forEach(cb=>{ cb.onchange=()=>{ const n=+cb.dataset.n;
    dogWrite(d=>{ if(!d.start) d.start=today; const a=Array.isArray(d.d[today])?d.d[today]:[]; while(a.length<items.length) a.push(false); a[n]=cb.checked; d.d[today]=a; });
    renderDog(); }; });
  $('dogGo').onclick=()=>{ startTimer(300, t('Dog session')); };
  $('dogNameSave').onclick=()=>{ const v=$('dogName').value.trim().slice(0,20); dogWrite(d=>{ if(v) d.name=v; else delete d.name; }); flush(true); renderDog(); };
  $('dogTools').appendChild(dangerBtn('Restart dog plan from today','Tap again — today becomes day 1',()=>{ dogWrite(d=>{ d.start=ymd(new Date()); }); flush(true); renderDog(); }));
}

function renderAll(){ renderDog(); renderPunch(); renderDay(); renderWeeks(); tickSession(); renderReviews(); paintMusic(); renderWeightChart(); renderLifts(); renderHeat(); renderMilestones(); renderStartCta(); renderPhysique(); renderLibrary(); if(playerOpen) renderPlayer(); }

/* ===================== redesign: ring, tabs, swipe, charts ===================== */
let pulsePip=null;
const CIRC=2*Math.PI*52;
function renderRing(r, s, isTrain, dl){
  const fill=$('ringFill'), num=$('ringNum'); if(!fill||!num) return;
  let done, total;
  if(isTrain){
    total=s.ex.reduce((a,e)=>a+e.s,0);
    done=Object.values(r.sets||{}).reduce((a,v)=>a+v.filter(Boolean).length,0);
  }else{
    total=DAILY.length; done=r.daily.filter(Boolean).length;
  }
  const f=total? Math.min(1,done/total):0;
  fill.style.strokeDashoffset=String(CIRC*(1-f));
  num.innerHTML=done+'<small>/'+total+'</small>';
  $('ringBtn').title = isTrain ? 'Sets done today' : 'Non-negotiables done today';
}
$('ringBtn').onclick=()=>{
  const t=$('sessionSection'); if(t) t.scrollIntoView({behavior:'smooth',block:'start'});
};

let curTab='today';
function showTab(name){
  curTab=name;
  document.querySelectorAll('.tab').forEach(t=>{ t.hidden = t.dataset.tab!==name; });
  document.querySelectorAll('#tabs button').forEach(b=>{
    if(b.dataset.go===name) b.setAttribute('aria-current','page'); else b.removeAttribute('aria-current');
  });
  try{ localStorage.setItem('hardreset-tab', name); }catch(e){}
}
document.querySelectorAll('#tabs button').forEach(b=>{ b.onclick=()=>{ showTab(b.dataset.go); window.scrollTo({top:0}); }; });
try{ const t=localStorage.getItem('hardreset-tab'); if(t && document.querySelector('.tab[data-tab="'+t+'"]')) showTab(t); }catch(e){}

/* swipe left/right on the Today tab changes the day */
(function(){
  const el=document.querySelector('.tab[data-tab="today"]'); if(!el) return;
  let x0=null, y0=null, t0=0;
  el.addEventListener('touchstart', e=>{ const t=e.touches[0]; x0=t.clientX; y0=t.clientY; t0=Date.now(); }, {passive:true});
  el.addEventListener('touchend', e=>{
    if(x0===null) return;
    const t=e.changedTouches[0], dx=t.clientX-x0, dy=t.clientY-y0, dt=Date.now()-t0;
    x0=null;
    if(dt>600 || Math.abs(dx)<60 || Math.abs(dy)>Math.abs(dx)*0.6) return;   /* must be a clear horizontal flick */
    if(e.target.closest('input,textarea,.pip,.stp,.exhead')) return;
    sel=addDays(sel, dx<0?1:-1); renderAll(); window.scrollTo({top:0});
  }, {passive:true});
})();

function renderWeightChart(){
  const host=$('wchart'); if(!host) return;
  const ks=Object.keys(state.w||{}).sort();
  if(ks.length<2){ host.innerHTML='<div class="chart-empty">'+t('Two weigh-ins draw the line. Three a week, fasted, same scale.')+'</div>'; return; }
  const pts=ks.slice(-30).map(k=>({k, t:new Date(k+'T12:00:00').getTime()/86400000, w:state.w[k]}));
  const W=360,H=170,L=34,R=10,T=14,B=26;
  const tMin=pts[0].t, tMax=pts[pts.length-1].t||tMin+1;
  const goalW = (()=>{ const c=latestComp(); return c ? c.lean/0.89 : null; })();
  let wMin=Math.min(...pts.map(p=>p.w)), wMax=Math.max(...pts.map(p=>p.w));
  if(goalW){ wMin=Math.min(wMin,goalW); }
  const pad=Math.max(0.6,(wMax-wMin)*0.15); wMin-=pad; wMax+=pad;
  const X=t=>L+((t-tMin)/Math.max(1,tMax-tMin))*(W-L-R);
  const Y=w=>T+(1-(w-wMin)/(wMax-wMin))*(H-T-B);
  /* least-squares trend over the plotted points */
  const n=pts.length, mx=pts.reduce((a,p)=>a+p.t,0)/n, my=pts.reduce((a,p)=>a+p.w,0)/n;
  let num=0,den=0; pts.forEach(p=>{ num+=(p.t-mx)*(p.w-my); den+=(p.t-mx)*(p.t-mx); });
  const slope=den?num/den:0, icpt=my-slope*mx;
  const line=pts.map((p,i)=>(i?'L':'M')+X(p.t).toFixed(1)+' '+Y(p.w).toFixed(1)).join(' ');
  const trend='M'+X(tMin).toFixed(1)+' '+Y(icpt+slope*tMin).toFixed(1)+' L'+X(tMax).toFixed(1)+' '+Y(icpt+slope*tMax).toFixed(1);
  const ticks=[wMin+pad, (wMin+wMax)/2, wMax-pad].map(v=>Math.round(v*2)/2);
  const first=pts[0], last=pts[pts.length-1];
  const fmt=d=>new Date(d+'T12:00:00').toLocaleDateString(LOCALE(),{day:'numeric',month:'short'});
  host.innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Weight over time">
    ${ticks.map(v=>`<line class="ax" x1="${L}" x2="${W-R}" y1="${Y(v).toFixed(1)}" y2="${Y(v).toFixed(1)}"/><text class="lbl" x="${L-6}" y="${(Y(v)+4).toFixed(1)}" text-anchor="end">${v.toFixed(1)}</text>`).join('')}
    ${goalW? `<line class="goal" x1="${L}" x2="${W-R}" y1="${Y(goalW).toFixed(1)}" y2="${Y(goalW).toFixed(1)}"/><text class="lbl" x="${W-R}" y="${(Y(goalW)-5).toFixed(1)}" text-anchor="end">11% at ${goalW.toFixed(1)} kg</text>`:''}
    <path class="trend" d="${trend}"/>
    <path class="line" d="${line}"/>
    ${pts.map((p,i)=>`<circle class="dot${i===n-1?' on':''}" data-i="${i}" cx="${X(p.t).toFixed(1)}" cy="${Y(p.w).toFixed(1)}" r="4"><title>${fmt(p.k)}: ${p.w} kg</title></circle>`).join('')}
    <text class="val" id="wval" x="${X(last.t).toFixed(1)}" y="${(Y(last.w)-10).toFixed(1)}" text-anchor="${X(last.t)>W-60?'end':'middle'}">${last.w} kg</text>
    <text class="lbl" x="${L}" y="${H-8}">${fmt(first.k)}</text>
    <text class="lbl" x="${W-R}" y="${H-8}" text-anchor="end">${fmt(last.k)}</text>
  </svg>
  <div class="chart-cap"><span>${(last.w-first.w)>0?'+':''}${(last.w-first.w).toFixed(1)} kg ${t('since')} ${fmt(first.k)}</span><span>${t('trend')} <b>${(slope*7)>0?'+':''}${(slope*7).toFixed(2)} ${t('kg/week')}</b></span></div>`;
  host.querySelectorAll('.dot').forEach(c=>{
    c.onclick=()=>{
      host.querySelectorAll('.dot').forEach(o=>o.classList.remove('on')); c.classList.add('on');
      const p=pts[+c.dataset.i], v=$('wval');
      v.textContent=p.w+' kg · '+fmt(p.k); v.setAttribute('x',c.getAttribute('cx')); v.setAttribute('y',(+c.getAttribute('cy')-10).toFixed(1));
      v.setAttribute('text-anchor', +c.getAttribute('cx')>W-80?'end':(+c.getAttribute('cx')<80?'start':'middle'));
    };
  });
}

function renderLifts(){
  const host=$('lifts'); if(!host) return;
  const names=Object.keys(state.hist||{}).filter(n=>(state.hist[n]||[]).filter(h=>h.w).length>=2);
  if(!names.length){ host.innerHTML='<div class="chart-empty">'+t('Log weights on your lifts and the trends appear here after the second session.')+'</div>'; return; }
  /* heaviest, most-trained first */
  names.sort((a,b)=>(state.hist[b].length-state.hist[a].length)||((state.last[b]?.w||0)-(state.last[a]?.w||0)));
  host.innerHTML='';
  names.forEach(n=>{
    const h=state.hist[n].filter(x=>x.w).slice(-12), ws=h.map(x=>x.w);
    const lo=Math.min(...ws), hi=Math.max(...ws), span=Math.max(0.5,hi-lo);
    const W=96,H=30, X=i=>2+i*((W-4)/Math.max(1,h.length-1)), Y=w=>H-3-((w-lo)/span)*(H-6);
    const d=ws.map((w,i)=>(i?'L':'M')+X(i).toFixed(1)+' '+Y(w).toFixed(1)).join(' ');
    const first=ws[0], last=ws[ws.length-1], delta=last-first, pb=state.pb[n];
    const el=document.createElement('div'); el.className='lift';
    el.innerHTML=`<span class="nm"><span class="t">${t(n)}</span><span class="s">${h.length} ${t('sessions')} · ${delta>0?'<b>+'+delta+' kg</b>':delta<0?delta+' kg':t('flat')}${pb?' · '+t('best')+' '+pb.w:''}</span></span>
      <svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><path class="sp" d="${d}"/><circle class="spd" cx="${X(h.length-1).toFixed(1)}" cy="${Y(last).toFixed(1)}" r="2.5"/></svg>
      <span class="num">${last}<small>kg</small></span>`;
    host.appendChild(el);
  });
}

/* Sandboxed views block new tabs. Rather than a dead button, hand the person a
   link they can copy, plus a tap target in case their client allows it. */
function showLink(row, n, url, name){
  const id='lnk-'+n;
  let box=row.querySelector('#'+id);
  if(box){ box.hidden=!box.hidden; return; }
  box=document.createElement('div');
  box.className='linkbox'; box.id=id;
  box.innerHTML='<div class="lb-t">Search YouTube for <b>'+name+' proper form</b></div>'+
    '<input class="lb-u" readonly value="'+url+'">'+
    '<div class="lb-a"><button class="act lb-copy">Copy link</button>'+
    '<a class="act" href="'+url+'" target="_blank" rel="noopener noreferrer">Open</a>'+
    '<button class="act lb-x">Close</button></div>';
  row.querySelector('.exbody').appendChild(box);
  const inp=box.querySelector('.lb-u');
  inp.onclick=()=>{ inp.select(); };
  box.querySelector('.lb-copy').onclick=async(ev)=>{
    const b=ev.currentTarget;
    let done=false;
    try{ await navigator.clipboard.writeText(url); done=true; }
    catch(err){
      try{ inp.select(); inp.setSelectionRange(0,99999); done=document.execCommand('copy'); }catch(e2){}
    }
    b.textContent = done ? 'Copied ✓' : 'Select above and copy';
    b.classList.toggle('go', done);
    setTimeout(()=>{ b.textContent='Copy link'; b.classList.remove('go'); }, 2200);
  };
  box.querySelector('.lb-x').onclick=()=>{ box.remove(); };
}

/* ===================== body-fat projection =====================
   Lean mass is assumed held — that is the whole point of lifting heavy in a
   deficit. Every kilo lost is therefore counted as fat, which is optimistic by
   design and matches what the programme is built to achieve. */
const MILESTONES = [
  {bf:13, label:'Top abs appear',        note:'Upper two show in good light.'},
  {bf:12, label:'Four-pack visible',     note:'Clear definition standing relaxed.'},
  {bf:11, label:'Six-pack in good light',note:'Full set visible, not yet at rest.'},
  {bf:10, label:'Six-pack visible',      note:'Showing most of the time. This is the goal.'},
  {bf:9,  label:'Defined at rest',       note:'Obliques start to show.'}
];
/* Women carry more essential fat, so the same look sits about ten points higher and the plan stops at 19%. */
const MILESTONES_F = [
  {bf:24, label:'Waist tightens',     note:'Midsection flatter, clothes fit differently.'},
  {bf:22, label:'Ab outline appears', note:'Upper lines show in good light.'},
  {bf:21, label:'Abs in good light',  note:'Clear lines when tensed.'},
  {bf:20, label:'Abs visible',        note:'Showing most of the time. This is the goal.'},
  {bf:19, label:'Defined at rest',    note:'Past the goal. Hold it, do not go lower.'}
];
const miles = ()=> isF() ? MILESTONES_F : MILESTONES;
const goalBf = ()=> isF() ? 20 : 10;
/* height in cm — a fixed fact about the frame, kept in opt so restarts and resets leave it alone */
const heightCm = ()=>{ const h=+(state.opt&&state.opt.height); return (h>=120&&h<=230)?h:(isF()?163:186); };
function renderFrame(){
  const el=$('frame'); if(!el) return;
  const hm=heightCm()/100, ks=Object.keys(state.w||{}).sort();
  if(!ks.length){ el.innerHTML=''; return; }
  const w=state.w[ks[ks.length-1]], c=latestComp();
  const cell=(v,l)=>`<div class="f"><b>${v}</b><span>${t(l)}</span></div>`;
  let h=cell((w/(hm*hm)).toFixed(1),'BMI');
  if(c){
    const ffmi=c.lean/(hm*hm);
    const FA=isF()?17:20, FT=isF()?19:22, FG=isF()?18:21;
    const need=Math.max(0, FG*hm*hm-c.lean);
    h+=cell(c.lean.toFixed(1)+' kg','Lean mass')+cell(ffmi.toFixed(1),'FFMI');
    h+=`<div class="note">${LANG==='ja'
      ? `FFMIは身長に対する筋肉量。${FA}は平均的なトレーニング経験者、${FT}以上ははっきり筋肉質に見える。${need>0.05?`身長${heightCm()}cmでは、${FG}まで除脂肪体重があと${need.toFixed(1)}kg。`:`すでに${FG}以上。`}`
      : LANG==='es'
      ? `FFMI es músculo en relación con tu altura: ${FA} es un cuerpo entrenado normal, ${FT} o más se ve claramente musculoso. ${need>0.05?`A ${heightCm()} cm, ${FG} son ${need.toFixed(1)} kg más de masa magra.`:`Ya estás en ${FG} o más.`}`
      : `FFMI is muscle for your height: ${FA} is an average trained build, ${FT} and up reads as clearly muscular. ${need>0.05?`At ${heightCm()} cm, ${FG} is ${need.toFixed(1)} kg more lean mass.`:`You are at ${FG} or above.`}`}</div>`;
  }
  el.innerHTML=h;
}
function latestComp(){
  const ks=Object.keys(state.bf||{}).filter(x=>state.w[x]).sort();
  if(!ks.length) return null;
  const k=ks[ks.length-1], w=state.w[k], bf=state.bf[k];
  return {k, w, bf, fat:w*bf/100, lean:w*(1-bf/100)};
}
/* kg/week actually being lost — measured if there is enough data, else planned */
function lossRate(){
  const t=trend();
  if(t.ok && -t.perWeek>0.08) return {rate:-t.perWeek, measured:true};
  return {rate:0.45, measured:false};
}
function projection(){
  const c=latestComp(); if(!c) return null;
  const {rate, measured}=lossRate();
  const out=miles().map(m=>{
    const targetW=c.lean/(1-m.bf/100);
    const lose=c.w-targetW;
    if(lose<=0.05) return {...m, targetW, lose:0, hit:true};
    const weeks=lose/rate;
    const when=new Date(); when.setDate(when.getDate()+Math.round(weeks*7));
    return {...m, targetW, lose, weeks, when, hit:false};
  });
  return {comp:c, rate, measured, out};
}
/* ===================== missed sessions & make-ups =====================
   A lifting day in the past with no set ticked is a miss. The rule for
   recovering is enforced in the UI rather than left to memory: do the missed
   session on the next rest day, never stack two in one day, never chase more
   than one week back. */
function missedSessions(){
  const out=[], tI=dayIndex(new Date());
  for(let i=Math.max(0,tI-14); i<Math.min(tI,DAYS); i++){
    const d=addDays(START,i);
    if(!isLifting(d)) continue;
    const r=state.d[ymd(d)];
    const done=r && Object.values(r.sets||{}).some(v=>v.some(Boolean));
    if(!done) out.push({d, i, key:sessionFor(d).key, name:sessionFor(d).name});
  }
  return out;
}
/* one or two misses: make up the oldest. Three or more: the week is gone —
   pick up the rotation from the last session you actually completed. */
const ROTATION=['push','pull','legs'];
function lastCompletedKey(){
  const tI=dayIndex(new Date());
  for(let i=Math.min(tI,DAYS-1); i>=0; i--){
    const d=addDays(START,i); if(!isLifting(d)) continue;
    const r=state.d[ymd(d)];
    if(r && Object.values(r.sets||{}).some(v=>v.some(Boolean))) return sessionFor(d).key;
  }
  return null;
}
function daysSinceLift(){
  const tI=dayIndex(new Date());
  for(let i=Math.min(tI,DAYS-1); i>=0; i--){
    const r=state.d[ymd(addDays(START,i))];
    if(r && Object.values(r.sets||{}).some(v=>v.some(Boolean))) return tI-i;
  }
  return tI+1;    /* never lifted in this plan */
}
function needsReturn(){ return daysSinceLift()>=10 && sessionsScheduledSoFar()>0 && lastCompletedKey()!==null; }
function suggestedMakeup(){
  const tI=dayIndex(new Date());
  if(needsReturn()) return {key:'return', mode:'return', gap:daysSinceLift()};
  const m=missedSessions().filter(x=>tI-x.i<=7);
  if(!m.length) return null;
  if(daysSinceLift()<=3) return null;              /* just lifted — do not nag */
  if(m.length<3) return {...m[0], mode:'makeup'};
  const last=lastCompletedKey();
  const next=last ? ROTATION[(ROTATION.indexOf(last)+1)%3] : 'push';
  return {key:next, mode:'restart', missed:m.length};
}
function setOverride(date, key){
  const r=rec(ymd(date));
  const natural=(sessMap()[date.getDay()]||REST).key;
  if(!key || key===natural) delete r.override; else r.override=key;
  delete r.randomEx;
  r.sets={}; r.load={}; r.warm={}; r.open={};
  save(); flush(true); renderAll();
}
function sessionsScheduledSoFar(){
  const tI=Math.min(dayIndex(new Date())+1, DAYS);
  let n=0; for(let i=0;i<tI;i++) if(isLifting(addDays(START,i))) n++;
  return n;
}
function restartFromToday(){
  state.opt.start=ymd(new Date());
  applyStart();
  sel=new Date();
  save(); flush(true); renderAll();
}

/* ===================== gym session clock ===================== */
function gymLog(k){ const r=rec(k); if(!r.gym) r.gym={}; return r.gym; }
function gymStart(k){
  const g=gymLog(k);
  if(g.start && !g.end) return;              /* already running */
  g.start=Date.now(); delete g.end; delete rec(k).ev; save(); renderAll();
}
function gymStop(k){
  const g=gymLog(k);
  if(!g.start || g.end) return;
  g.end=Date.now(); save(); renderAll();
}
function gymDuration(g){
  if(!g||!g.start) return 0;
  return Math.round(((g.end||Date.now())-g.start)/60000);
}
const clockOf = ms => new Date(ms).toTimeString().slice(0,5);
/* average session length across logged sessions */
function avgSession(){
  const all=Object.values(state.d||{}).map(r=>r.gym).filter(g=>g&&g.start&&g.end)
    .map(g=>Math.round((g.end-g.start)/60000)).filter(m=>m>5&&m<240);
  if(!all.length) return null;
  return { avg:Math.round(all.reduce((a,b)=>a+b,0)/all.length), n:all.length };
}

/* ===================== motivation =====================
   Lines are chosen by situation, not at random, so they land as a nudge that
   fits the moment rather than a fortune cookie. */
function motivate(i, r, s, isTrain, dl){
  const done=Object.values(r.sets||{}).reduce((a,v)=>a+v.filter(Boolean).length,0);
  const total=s.ex.reduce((a,e)=>a+e.s,0);
  const week=weekOf(i), left=Math.max(0,DAYS-i-1);
  const st=streakDays();
  const pick=arr=>t(arr[((Math.max(i,0)+done)%arr.length+arr.length)%arr.length]);
  if(s.key==='return' && total && done>=total) return {tone:'done', text:t('Return day done. You will be sore tomorrow and that is normal. Next session: ease in at 85%, then the plan resumes.')};
  if(s.key==='return') return {tone:'go', text:t('Return day. Light on purpose. Leave three reps in the tank on everything and walk out feeling like you could have done more — that is the point.')};

  if(isTrain && total && done>=total) return {tone:'done', text:pick([
    'Session logged. That is the whole job — nothing else today can undo it.',
    'Done. The work is banked and the weight goes up next time.',
    'Finished. Three of these a week for thirteen weeks is what changes the mirror.'])};

  if(isTrain && done>=total*0.75) return {tone:'push', text:pick([
    'Last few sets. This is the part everyone shortens — do not.',
    'You are through the hard part. Finish the accessories properly.',
    'Nearly there. The final sets are the ones that actually drive the adaptation.'])};

  if(isTrain && done>0) return {tone:'push', text:pick([
    'Already started. Momentum is doing the work now — keep ticking.',
    'In it. Beat one number from last session and today counts.',
    'Halfway is not done. Keep the rest periods honest and push on.'])};

  if(isTrain && dl) return {tone:'go', text:
    t('Deload week — same weights, fewer sets. Resist the urge to add more. This is what lets weeks 10 to 13 be heavy.')};

  if(isTrain) return {tone:'go', text:pick([
    t(s.key==='push'?'Push day':s.key==='pull'?'Pull day':'Leg day')+t('. You will not feel like it beforehand and you will not regret it afterwards.'),
    'Ninety minutes. That is the entire ask today.',
    'The session you do not feel like doing is the one that separates week 13 from week 3.',
    'Start with the warm-up. Deciding whether to train is the hardest set of the day.',
    'Turn up and do the first exercise. The rest follows on its own.'])};

  /* rest days */
  if(st>=7) return {tone:'ok', text:st+' '+t('days unbroken. Rest days are where the fat actually comes off — hit your steps and protect it.')};
  if(week>=6 && week<=9) return {tone:'ok', text:
    t('Weeks six to nine are where people quit. You are in it. Nothing dramatic today — just steps, protein, and sleep.')};
  return {tone:'ok', text:pick([
    'Rest day. Steps, protein, sleep. The unglamorous three that decide this.',
    'No lifting today. That does not mean nothing — walk and eat properly.',
    left+' '+t('days left. The ones with no session are still part of the count.')])};
}

/* ===================== resets ===================== */
function clearSession(date){
  const k=ymd(date), r=state.d[k]; if(!r) return;
  sessionFor(date).ex.forEach(e=>{
    /* roll back records that came from this day, so a mistyped PB does not stick */
    if(state.hist[e.n]){
      state.hist[e.n]=state.hist[e.n].filter(x=>x.d!==k);
      if(!state.hist[e.n].length) delete state.hist[e.n];
      const h=state.hist[e.n];
      if(h && h.length) state.last[e.n]=h[h.length-1]; else delete state.last[e.n];
      /* recompute the personal best from what survives */
      if(h && h.length){ state.pb[e.n]=h.reduce((a,b)=>b.w>a.w?b:a); } else delete state.pb[e.n];
    }else{
      if(state.last[e.n] && state.last[e.n].d===k) delete state.last[e.n];
      if(state.pb[e.n]   && state.pb[e.n].d===k)   delete state.pb[e.n];
    }
  });
  r.sets={}; r.load={}; r.warm={}; r.open={}; delete r.gym; delete r.ev;
}
function resetSession(date){ clearSession(date); save(); flush(true); renderAll(); }
function resetDay(date){
  const k=ymd(date);
  clearSession(date);
  const r=rec(k);
  r.daily=Array(DAILY.length).fill(false);
  r.meals=Array(6).fill(false);
  delete state.w[k];
  save(); flush(true); renderAll();
}
function resetAll(){
  const keepDog=state.dog;   /* the dog plan has its own restart */
  state={ d:{}, w:{}, pb:{}, last:{}, hist:{}, bf:{}, opt:state.opt };
  if(keepDog) state.dog=keepDog;
  save(); flush(true); sel=new Date(); renderAll();
}
/* two-tap confirmation — no native dialogs, which artifacts can block */
function dangerBtn(label, confirmLabel, fn){
  const b=document.createElement('button');
  b.className='act danger'; b.textContent=(I18N[LANG]&&I18N[LANG][label])||label; b.dataset.t=label;
  let armed=false, t=null;
  b.onclick=()=>{
    if(!armed){
      armed=true; b.textContent=I18N[LANG]&&I18N[LANG][confirmLabel]||confirmLabel; b.classList.add('armed');
      t=setTimeout(()=>{ armed=false; b.textContent=I18N[LANG]&&I18N[LANG][label]||label; b.classList.remove('armed'); },4000);
      return;
    }
    clearTimeout(t); armed=false; fn();
  };
  return b;
}

/* ===================== timer ===================== */
let tmTotal=60, tmLeft=60, tmTick=null, tmEnd=0, spoken=new Set();
const HEAVY=['bench','squat','deadlift','row','pulldown','pull-up','press','thrust','lunge','leg press'];
/* rest between sets: 30 s for abs/core, 60 s for everything else (owner's choice). After the last set of
   an exercise the changeover gets NEXT_REST. The late-phase "cut" still trims accessory rests. */
const NEXT_REST=90;
function restFor(name){
  const core=[PUSH,PULL,LEGS,REST,RETURN].some(s=>s.ex.some(x=>x.n===name&&x.g==='core'));
  if(core) return 30;
  if(HEAVY.some(h=>name.toLowerCase().includes(h)) && !name.toLowerCase().includes('calf')) return 60;
  return Math.max(30, 60-(weekPlan(dayIndex(sel)).cut||0));
}
function holdSeconds(reps){ const m=String(reps).match(/^(\d+)\s*s/); return m?parseInt(m[1],10):0; }
const fmt = s => Math.floor(s/60)+':'+String(s%60).padStart(2,'0');
function paint(){
  const tb=$('timer'); if(tb) tb.classList.toggle('running', !!tmTick);
  $('tmDisp').textContent=fmt(Math.max(0,tmLeft));
  $('tmDisp').className='mono'+(tmTick?' run':(tmLeft===0?' fin':''));
  $('tmGo').textContent=t(tmTick?'Pause':(tmLeft===0?'Restart':'Start'));
}
function stopT(){ clearInterval(tmTick); tmTick=null; paint(); }
function runT(){
  if(tmTick) return;
  if(tmLeft<=0) tmLeft=tmTotal;
  tmEnd=Date.now()+tmLeft*1000;
  tmTick=setInterval(()=>{
    tmLeft=Math.max(0,Math.round((tmEnd-Date.now())/1000));
    if(tmLeft>0 && tmLeft<=3) countdownTick(tmLeft);
    if(tmLeft<=0){ stopT(); ping(); }
    paint();
  },250);
  paint();
}
function startTimer(sec,label){ stopT(); spoken.clear(); tmTotal=sec; tmLeft=sec; $('tmLabel').textContent=label||t('Rest timer'); runT(); }
/* A short double buzz rather than a long alarm — enough to notice, not enough
   to make everyone look. */
function buzz(pattern){
  try{ if(navigator.vibrate) navigator.vibrate(pattern); }catch(e){}
}
/* soft marimba-ish tone instead of a hard beep */
function tone(freq, when, dur, vol){
  try{
    if(!window.__ac) window.__ac=new (window.AudioContext||window.webkitAudioContext)();
    const ctx=window.__ac;
    if(ctx.state==='suspended') ctx.resume();
    const o=ctx.createOscillator(), g=ctx.createGain();
    o.type='sine'; o.frequency.value=freq;
    const t=ctx.currentTime+when;
    g.gain.setValueAtTime(0.0001,t);
    g.gain.exponentialRampToValueAtTime(vol||0.14, t+0.015);
    g.gain.exponentialRampToValueAtTime(0.0001, t+(dur||0.18));
    o.connect(g); g.connect(ctx.destination);
    o.start(t); o.stop(t+(dur||0.18)+0.02);
  }catch(e){}
}
/* speech if the device offers it, tones as the fallback.
   The coach is the deepest male voice the phone has for the language, pitched down. */
const MALE_VOICE=/daniel|aaron|arthur|gordon|oliver|alex|fred|reed|rocko|eddy|rishi|jorge|diego|carlos|juan|otoya|hattori|ichiro|male|男/i;
function coachVoice(){
  try{
    const lang=LANG==='es'?'es':LANG==='ja'?'ja':'en';
    const vs=window.speechSynthesis.getVoices().filter(v=>(v.lang||'').toLowerCase().startsWith(lang));
    return vs.find(v=>MALE_VOICE.test(v.name)) || null;
  }catch(e){ return null; }
}
try{ if('speechSynthesis' in window) window.speechSynthesis.getVoices(); }catch(e){}
let voiceOK=null;
function speak(text, rate){
  try{
    if(!('speechSynthesis' in window)) return false;
    const u=new SpeechSynthesisUtterance(text);
    u.rate=rate||1.0; u.pitch=0.6; u.volume=1; u.lang=LANG==='es'?'es-ES':LANG==='ja'?'ja-JP':'en-GB';
    const v=coachVoice(); if(v) u.voice=v;
    window.speechSynthesis.speak(u);
    return true;
  }catch(e){ return false; }
}
/* fires once per second over the last three: 3, 2, 1, then "Go. Next!" */
function countdownTick(secLeft){
  if(spoken.has(secLeft)) return;
  spoken.add(secLeft);
  if(state.opt.voice!==false && speak(String(secLeft))) { buzz(18); return; }
  tone(660, 0, 0.12, 0.10); buzz(18);
}
function ping(){
  spoken.clear();
  if(state.opt.voice!==false) speak(LANG==='ja'?'ゴー。次！':LANG==='es'?'¡Ya! ¡Siguiente!':'Go. Next!', 0.95);
  /* rising two-note chime, then a short double buzz */
  tone(784, 0,    0.20, 0.16);
  tone(1046, 0.16, 0.30, 0.16);
  buzz([40,90,40]);
}

/* ===================== wiring ===================== */
$('tmGo').onclick=()=>{ tmTick?stopT():runT(); };
$('tmReset').onclick=()=>{ stopT(); spoken.clear(); tmLeft=tmTotal; paint(); };
/* quick ±15 s on the bar while a countdown runs */
const nudgeTimer = d => { if(!tmTick) return; tmEnd=Math.max(Date.now()+1000, tmEnd+d*1000); if(d>0) tmTotal+=d; tmLeft=Math.max(0,Math.round((tmEnd-Date.now())/1000)); if(tmLeft>5) spoken.clear(); paint(); buzz(8); };
$('tmMinus').onclick=()=>nudgeTimer(-15); $('tmPlus').onclick=()=>nudgeTimer(15);
function paintVoice(){
  const b=$('tmVoice'); if(!b) return;
  const on=state.opt.voice!==false;
  b.setAttribute('aria-pressed', String(on));
  b.classList.toggle('go', on);
  b.textContent = t(on ? 'Voice' : 'Muted');
}
$('tmVoice').onclick=()=>{
  state.opt.voice = state.opt.voice===false;
  save(); paintVoice();
  /* unlock audio and speech on this first user gesture */
  if(state.opt.voice!==false){ speak(LANG==='ja'?'音声オン':LANG==='es'?'Voz activada':'Voice on', 1.05); tone(880,0,0.12,0.10); }
};
$('sessPill').onclick=()=>{ const run=runningGym(); if(!run) return; const [y,m,d]=run.k.split('-').map(Number); sel=new Date(y,m-1,d); showTab('today'); renderAll(); openPlayer(); };
$('tmMore').onclick=()=>{ const o=$('timer').classList.toggle('open'); $('tmMore').setAttribute('aria-expanded',String(o)); };
document.querySelectorAll('.tm-pre button[data-s]').forEach(b=>{
  b.onclick=()=>startTimer(parseInt(b.dataset.s,10),'Rest '+b.textContent);
});
{
  const lw=document.createElement('div'); lw.className='langsw';
  lw.innerHTML='<span data-t="Language">'+t('Language')+'</span><button class="act'+(LANG==='en'?' on':'')+'" data-l="en">English</button><button class="act'+(LANG==='es'?' on':'')+'" data-l="es">Español</button><button class="act'+(LANG==='ja'?' on':'')+'" data-l="ja">日本語</button>';
  lw.querySelectorAll('button').forEach(b=>{ b.onclick=()=>{ setLang(b.dataset.l); lw.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x.dataset.l===LANG)); }; });
  $('footTools').parentNode.insertBefore(lw, $('footTools'));
  /* which plan: men's (default) or women's */
  const sw=document.createElement('div'); sw.className='plansw'; sw.id='sexSw';
  sw.innerHTML='<span data-t="Plan for">'+t('Plan for')+'</span><button class="act'+(isF()?'':' on')+'" data-s="m" data-t="Men">'+t('Men')+'</button><button class="act'+(isF()?' on':'')+'" data-s="f" data-t="Women">'+t('Women')+'</button>';
  sw.querySelectorAll('button').forEach(b=>{ b.onclick=()=>{ if(b.dataset.s==='f') state.opt.sex='f'; else delete state.opt.sex;
    sw.querySelectorAll('button').forEach(x=>x.classList.toggle('on',(x.dataset.s==='f')===isF())); save(); flush(true); renderAll(); }; });
  $('footTools').parentNode.insertBefore(sw, $('footTools'));
  /* music: one Spotify playlist link, opened from Today and from the player */
  const mw=document.createElement('div'); mw.className='musicset'; mw.id='musicSet';
  mw.innerHTML='<label for="spLink" data-t="Spotify playlist">'+t('Spotify playlist')+'</label><div class="ms-in"><input id="spLink" type="url" inputmode="url" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="https://open.spotify.com/playlist/…"><button class="act" id="spSave" data-t="Save">'+t('Save')+'</button></div><p class="ms-note" id="spNote"></p>';
  $('footTools').parentNode.insertBefore(mw, $('footTools'));
  const ver=document.createElement('p'); ver.id='ver'; ver.style.cssText='text-align:center;font-size:12px;color:var(--muted);margin:14px 0 0';
  ver.textContent='Version 36 · 4 Dec 2026';
  $('footTools').parentNode.appendChild(ver);
}
$('spSave').onclick=()=>{
  const raw=$('spLink').value, u=cleanSpotify(raw), note=$('spNote');
  if(!raw.trim()){ delete state.opt.spotify; note.textContent=''; }
  else if(!u){ note.textContent=t('That is not a Spotify link. In Spotify: Share, then Copy link.'); note.className='ms-note bad'; return; }
  else { state.opt.spotify=u; $('spLink').value=u; note.textContent=t('Saved ✓'); note.className='ms-note ok'; }
  save(); flush(true); renderAll();
};
$('footTools').appendChild(dangerBtn('Restart plan from today','Tap again — today becomes day 1',()=>{
  restartFromToday();
  $('backupMsg').textContent=t('Day 1 is now')+' '+fmtD(START)+'. '+t('Lift history, PBs and weigh-ins kept.');
  setTimeout(()=>{ $('backupMsg').textContent=''; },5000);
}));
$('footTools').appendChild(dangerBtn('Erase all 90 days','Tap again — this cannot be undone',()=>{
  resetAll();
  $('backupMsg').textContent='Log erased.';
  setTimeout(()=>{ $('backupMsg').textContent=''; },4000);
}));

$('restore').onclick=()=>{
  const box=$('restoreBox');
  if(box.hidden){ box.hidden=false; box.focus(); $('backupMsg').textContent='Paste a backup, then tap Restore again.'; return; }
  const txt=(box.value||'').trim();
  if(!txt){ box.hidden=true; $('backupMsg').textContent=''; return; }
  try{
    const parsed=JSON.parse(txt);
    if(!parsed || typeof parsed!=='object' || !parsed.d) throw new Error('not a backup');
    state={ d:parsed.d||{}, w:parsed.w||{}, pb:parsed.pb||{}, last:parsed.last||{}, hist:parsed.hist||{}, bf:parsed.bf||{}, opt:parsed.opt||{warm:false} };
    if(parsed.dog && typeof parsed.dog==='object') state.dog=parsed.dog;
    box.hidden=true; box.value='';
    save(); flush(true); renderAll();
    $('backupMsg').textContent='Backup restored.';
  }catch(e){ $('backupMsg').textContent='That is not a valid backup.'; }
  setTimeout(()=>{ $('backupMsg').textContent=''; },5000);
};

$('saveNow').onclick=async()=>{
  const b=$('saveNow'); if(b.disabled) return;
  const reset=(ms)=>setTimeout(()=>{ b.textContent='Save now'; b.classList.remove('ok','bad'); b.disabled=false; }, ms);
  b.disabled=true; b.classList.remove('ok','bad');

  if(tier==='memory'){ b.textContent='No storage'; b.classList.add('bad'); return reset(2600); }

  retries=0; stalled=false; banner('');
  clearTimeout(saveTimer);
  dirty=true;                       /* force a write even if nothing changed */
  b.textContent='Saving…'; paintSave();
  await flush(true);

  if(dirty){ b.textContent='Failed'; b.classList.add('bad'); reset(2600); }
  else     { b.textContent='Saved ✓'; b.classList.add('ok'); reset(1800); }
  paintSave();
};

$('diag').onclick=async()=>{
  const out=[];
  out.push('tier in use: <b>'+tier+'</b>'+(setShape?' (shape: '+setShape+')':''));
  out.push('window.storage present: '+(hostPresent()?'yes':'NO'));
  out.push('log size: '+JSON.stringify(state).length+' chars');
  out.push('writes confirmed this session: '+(verified?'yes':'not yet'));
  out.push('log loaded from: <b>'+(loadedFrom||'nothing — started blank')+'</b> ('+loadedDays+' days)');
  out.push('read failure flag: '+(readFailed?'YES — saving disabled to protect your data':'no'));
  out.push('layers: host='+(hostOK?'ok':'no')+' local='+(localOK?'ok':'no')+
           ' · last write went to: '+(lastWrittenTo||'nothing yet'));
  out.push('last read came from: '+(lastReadFrom||'—')+(readSummary?' · found: '+readSummary:''));
  try{ const f=await rawGet(FLAG); out.push('save marker: '+(f? f : 'none — no past session saved')); }
  catch(e){ out.push('save marker: read failed'); }
  /* can the main key be read back right now? */
  try{ const v=await rawGet(KEY);
    out.push('read main key now: '+(v? (String(v).length+' chars found') : 'empty/absent')); }
  catch(e){ out.push('read main key now: <b>'+((e&&e.message)||e)+'</b>'); }
  try{ const v=await rawGet(BAK);
    out.push('read backup key : '+(v? (String(v).length+' chars found') : 'empty/absent')); }
  catch(e){ out.push('read backup key : '+((e&&e.message)||e)); }

  /* live end-to-end test of both call shapes */
  if(hostPresent()){
    const stamp='d'+Date.now();
    for(const shape of ['scoped','plain']){
      const label = shape==='scoped' ? 'set(key,val,false)' : 'set(key,val)';
      try{
        await hostSet(PROBE, stamp, shape);
        let back;
        try{ back=unwrap(await hostGet(PROBE, shape)); }
        catch(e){ out.push(label+' → wrote, but GET failed: '+((e&&e.message)||e)); continue; }
        out.push(label+' → '+(back===stamp ? 'OK, read-back matches' : 'wrote but read back '+JSON.stringify(back)));
      }catch(e){ out.push(label+' → <b>'+((e&&e.message)||e)+'</b>'); }
    }
    /* does a full-size payload behave differently to a tiny one? */
    try{
      await hostSet(PROBE, JSON.stringify(state), setShape||'scoped');
      out.push('full-size write → OK');
    }catch(e){ out.push('full-size write → <b>'+((e&&e.message)||e)+'</b>'); }
  }
  if(probeLog.length) out.push('startup probe: '+probeLog.join(' | '));
  banner('<b>Storage diagnostic</b><br>'+out.join('<br>')+
    '<br><button class="act" onclick="navigator.clipboard&&navigator.clipboard.writeText(document.getElementById(\'err\').innerText)">Copy this</button>');
};

$('prev').onclick=()=>{ sel=addDays(sel,-1); renderAll(); };
$('next').onclick=()=>{ sel=addDays(sel,1); renderAll(); };
$('today').onclick=()=>{ sel=new Date(); renderAll(); };
$('warmSw').onchange=e=>{ state.opt.warm=e.target.checked; save(); renderAll(); };
$('backup').onclick=async()=>{
  const txt=JSON.stringify(state);
  try{ await navigator.clipboard.writeText(txt); $('backupMsg').textContent='Copied — paste it somewhere safe.'; }
  catch(e){ $('backupMsg').textContent='Clipboard blocked — select and copy manually.'; }
  setTimeout(()=>{ $('backupMsg').textContent=''; },4000);
};
$('bf').onchange=e=>{
  const k=ymd(sel), v=parseFloat(e.target.value);
  if(isNaN(v)) delete state.bf[k]; else state.bf[k]=v;
  save(); flush(true); renderDay();
};
$('ht').onchange=e=>{
  const v=parseFloat(e.target.value);
  if(isNaN(v)||v<120||v>230) delete state.opt.height; else state.opt.height=Math.round(v);
  save(); flush(true); renderDay();
};
$('wt').onchange=e=>{
  const k=ymd(sel), v=parseFloat(e.target.value);
  if(isNaN(v)) delete state.w[k]; else state.w[k]=v;
  save(); renderDay();
};

paint();
if('serviceWorker' in navigator){
  window.addEventListener('load', ()=>{ navigator.serviceWorker.register('sw.js').catch(()=>{}); });
}
(async function init(){
  const slow=setTimeout(()=>{ const sk=$('skel'); if(sk && !sk.hidden) sk.textContent='Reading your saved log…'; }, 700);
  await load();
  applyStart();
  LANG = (state.opt && state.opt.lang) || (()=>{ try{ return localStorage.getItem('hardreset-lang'); }catch(e){ return null; } })() || 'en';
  if(LANG!=='es' && LANG!=='ja') LANG='en';
  applyLang();
  clearTimeout(slow);
  paintVoice();
  paintSave();
  $('skel').hidden=true; $('app').hidden=false;
  renderAll();
})();


/* ===================== live workout: player, summary, PRs, heatmap, milestones ===================== */
const prTold={};
function tickSet(r,n,x,e){
  r.sets[n][x]=!r.sets[n][x];
  logTick(r,n,x,r.sets[n][x]);
  const nowDone=r.sets[n].every(Boolean);
  if(!r.open) r.open={};
  if(nowDone) delete r.open[n]; else if(r.open[n]===undefined) r.open[n]=true;
  if(r.sets[n][x]) pulsePip=e.n+'#'+x;
  save(); renderAll();
  if(r.sets[n][x] && x<e.s-1) startTimer(restFor(e.n),t('rest')+' · '+t(e.n));
  else if(r.sets[n][x] && nowDone && r.gym && r.gym.start && !r.gym.end){
    /* exercise finished mid-session: a longer break to change station */
    const exs=sessionExercises(), nx=exs.findIndex((q,qi)=>qi!==n && !(r.sets[qi]||[]).every(Boolean) && (r.sets[qi]||[]).length);
    if(nx>=0) startTimer(NEXT_REST, t('Next:')+' '+t(exs[nx].n));
  }
}
function toast(html, tone){
  let t=$('toast'); if(!t){ t=document.createElement('div'); t.id='toast'; document.body.appendChild(t); }
  t.innerHTML=html; t.className='show '+(tone||'');
  clearTimeout(t._h); t._h=setTimeout(()=>{ t.className=''; }, 2600);
}
function celebratePR(name,w){
  toast('<b>'+t('New best')+'</b> '+t(name)+' · '+w+' kg','pr');
  buzz([30,60,30,60,80]);
  tone(880,0,0.12,0.12); tone(1174,0.12,0.16,0.12); tone(1568,0.26,0.3,0.14);
  const ring=$('ringBtn'); if(ring){ ring.classList.add('flash'); setTimeout(()=>ring.classList.remove('flash'),900); }
}

/* --- player --- */
let playerOpen=false, pIdx=0;
function sessionExercises(){
  const i=dayIndex(sel), dl=isDeload(i), s=sessionFor(sel);
  return s.ex.map(e0=> e0);
}
function openPlayer(){
  const ex=sessionExercises(), r=rec(ymd(sel));
  pIdx=Math.max(0, ex.findIndex((e,n)=> !(r.sets[n]||[]).every(Boolean) || !(r.sets[n]||[]).length));
  if(pIdx<0) pIdx=0;
  playerOpen=true; document.body.classList.add('player-open');
  renderPlayer();
}
let plClockT=null, plCtx=null, plSlide=0;
/* ---- one clock for the whole session: gym row, player header and a pill on every tab ---- */
function runningGym(){
  const now=Date.now(); let best=null;
  Object.keys(state.d||{}).forEach(k=>{ const g=state.d[k]&&state.d[k].gym; if(g&&g.start&&!g.end&&now-g.start<5*3600000&&(!best||g.start>best.g.start)) best={k,g}; });
  return best;
}
function tickSession(){
  const run=runningGym(), pill=$('sessPill');
  if(pill){ pill.hidden=!run; if(run) pill.querySelector('b').textContent=plElapsed(run.g); }
  if(run) document.querySelectorAll('.sess-clock').forEach(el=>{ el.textContent=plElapsed(run.g); });
}
setInterval(()=>{ try{ if(typeof state!=='undefined'&&state.d) tickSession(); }catch(e){} },1000);
/* player gestures: left/right changes exercise (also during rest), up from the bottom opens the queue, down closes it */
function plStep(d){
  if(!plCtx) return false;
  const n=pIdx+d; if(n<0||n>=plCtx.ex.length) return false;
  pIdx=n; plSlide=d; renderPlayer(); return true;
}
function bindPlayerSwipe(p){
  let x0=0,y0=0,t0=0,tg=null;
  p.addEventListener('touchstart',e=>{ const c=e.touches[0]; x0=c.clientX; y0=c.clientY; t0=Date.now(); tg=e.target; },{passive:true});
  p.addEventListener('touchend',e=>{
    const c=e.changedTouches[0], dx=c.clientX-x0, dy=c.clientY-y0, dt=Date.now()-t0;
    if(dt>700 || !tg || (tg.closest&&tg.closest('input'))) return;
    const q=$('plQueue');
    if(Math.abs(dx)>=60 && Math.abs(dy)<Math.abs(dx)*0.6){ if(!q) plStep(dx<0?1:-1); return; }
    if(Math.abs(dy)>=60 && Math.abs(dx)<Math.abs(dy)*0.6){
      if(q){ const l=q.querySelector('.pq-list'); if(dy>0 && (!l||l.scrollTop<=0)) closeQueue(); return; }
      if(dy<0 && plCtx){
        const bd=p.querySelector('.pl-body'), low=tg.closest&&(tg.closest('.pl-up')||tg.closest('.pl-foot')||tg.closest('.pl-rest'));
        const atEnd=!bd || bd.scrollHeight-bd.scrollTop-bd.clientHeight<4;
        if(low || (atEnd && y0>window.innerHeight*0.5)) openQueue(plCtx.ex,plCtx.r,plCtx.ph);
      }
    }
  },{passive:true});
}
/* elapsed gym time as m:ss (h:mm:ss past the hour) for the player header */
function plElapsed(g){
  const sec=Math.max(0,Math.floor((Date.now()-g.start)/1000)), h=Math.floor(sec/3600), m=Math.floor(sec%3600/60), x=String(sec%60).padStart(2,'0');
  return h? h+':'+String(m).padStart(2,'0')+':'+x : m+':'+x;
}
/* the whole session as a sheet: where you are, what is done, tap to jump */
function openQueue(ex,r,ph){
  closeQueue();
  const q=document.createElement('div'); q.id='plQueue'; q.setAttribute('role','dialog'); q.setAttribute('aria-label',t('Session queue'));
  q.innerHTML=`<div class="pq-sheet"><div class="pq-grab" aria-hidden="true"></div>
    <div class="pq-h"><h3 class="disp">${t('This session')}</h3><button class="pq-x" id="pqClose">${t('Close')}</button></div>
    <div class="pq-list">${ex.map((x,xi)=>{ const ss=r.sets[xi]||[], d=ss.filter(Boolean).length, fin=d>=x.s;
      return `<button class="pq-row${xi===pIdx?' cur':''}${fin?' fin':''}" data-i="${xi}" style="--mg:${MCOL[x.g]||MCOL.cond}">${picto(x.n,'row')}
        <span class="hd"><span class="t">${t(x.n)}</span><span class="s">${x.s} × ${t(x.r[ph])} · ${muscleFig(x.g)}${t(x.m[0])}</span></span>
        <span class="n mono">${fin?'✓':d+'/'+x.s}</span></button>`; }).join('')}</div></div>`;
  $('player').appendChild(q);
  q.onclick=e=>{ if(e.target===q) closeQueue(); };
  $('pqClose').onclick=closeQueue;
  q.querySelectorAll('.pq-row').forEach(b=>{ b.onclick=()=>{ pIdx=+b.dataset.i; renderPlayer(); }; });
  const c=q.querySelector('.pq-row.cur'); if(c&&c.scrollIntoView) c.scrollIntoView({block:'center'});
}
/* Owner's own generated photos, by exercise. Motivation only — the pictogram and the cue stay the form reference.
   Hosted off-site for now; if one fails to load the pictogram shows instead. */
const PHOTO_BASE='https://d8j0ntlcm91z4.cloudfront.net/user_3Bj7Y96YEAFFlDeCbU2PhJxfSlW/';
const PHOTO={   /* second pass, 30 Nov: same shots, eyes on the lift instead of the camera */
  'Barbell bench press':'hf_20261130_120535_6439ec02-0eaa-4fda-b239-05f5b4adf2fe.png',
  'Pull-up or lat pulldown':'hf_20261130_120540_589ecf4e-b41e-4e8b-9167-b095f0e3b483.png',
  'Back squat':'hf_20261130_120540_2cf2ad80-8804-429f-9415-6d67239b49e2.png',
  'Incline dumbbell press':'hf_20261130_120536_8c380858-5edb-47a5-8a9f-822c4fed0e80.png',
  'Seated dumbbell shoulder press':'hf_20261130_120539_c09cd757-d73b-4096-9a59-a5cb7df33479.png',
  'Cable lateral raise':'hf_20261130_120544_c07a6c1f-a902-44f3-8eec-21f0044ce449.png',
  'Bulgarian split squat':'hf_20261130_120541_55eef29c-b068-4c6c-bc24-2d36a943fc1d.png',
  'Leg extension':'hf_20261130_120538_d8e1cebc-4ecd-41b6-9a21-f262785dd76b.png',
  'Standing calf raise':'hf_20261130_120537_951019ac-2ca7-4877-9f3c-7053ff663387.png',
  'Standing calf raise — heavy':'hf_20261130_120537_951019ac-2ca7-4877-9f3c-7053ff663387.png',
  'Rope triceps pushdown':'hf_20261130_120540_a8423816-2397-4dc0-92ff-9e9f8de0786b.png',
  'Weighted hanging knee raise':'hf_20261130_120542_3c05b3e4-0989-4ba1-9322-91da1d7d2e23.png',
  'Cable crunch':'hf_20261130_120541_2fbbdf06-3a7f-4e58-ad5f-c24ee9e45dc1.png',
  'Barbell or chest-supported row':'hf_20261130_120650_c1079f83-7c1f-41e5-b50e-7e5e9f015dae.png',
  'Seated cable row':'hf_20261130_120648_867cad04-579b-4ee2-8c2f-0f26d1340624.png',
  'Barbell hip thrust':'hf_20261130_120645_4e747850-7235-4851-be30-804458acca2f.png',
  'Lying leg curl':'hf_20261130_120644_e15f25e3-cf67-4c33-a616-4a5400646692.png',
  'Seated calf raise':'hf_20261130_120643_37c84610-8787-4163-a315-c948832b8091.png',
  'Seated calf raise — volume':'hf_20261130_120643_37c84610-8787-4163-a315-c948832b8091.png',
  'Face pull':'hf_20261130_120644_2e8bf159-6040-46bd-a5aa-53be9b78d87d.png',
  'Dumbbell curl':'hf_20261130_120647_58cf6c10-f2c5-4367-8484-25c3932d2f1c.png',
  'Hammer curl':'hf_20261130_120653_bfab5c56-5505-424d-8e77-6ab4469bc6e2.png',
  'Weighted decline sit-up':'hf_20261130_120648_d4dbfbc5-9768-49ec-b2e0-968df9ae3e87.png',
  'Plank':'hf_20261130_120649_fd25ce6f-7b80-46d8-a669-f3e38206b554.png',
  'Romanian deadlift':'hf_20261130_120645_befb0d01-a162-407a-bcba-903f276826b8.png',
  'Leg press':'hf_20261130_120647_65cfdc88-9456-43d0-9511-3a9ed2e1beb3.png',
  'Walking lunge':'hf_20261130_120658_eec0d54e-8895-4917-a1df-56598d97a2f3.png',
  'Ab wheel rollout':'hf_20261130_120656_ad3b3881-ad85-46bb-b836-2e3a7ec0e379.png',
  'Hanging leg raise':'hf_20261130_120659_69583736-22c2-4d26-82dc-6303c5d9e86e.png',
  'Easy movement 20–30 min':'hf_20261130_120656_240dcc19-d15b-4deb-bdae-d0b84fabdf23.png',
  'Hollow hold':'hf_20261130_120657_14ba3498-ffb6-4b82-91df-6238d81bf52f.png',
  'Reverse crunch':'hf_20261130_120657_8e22a7ff-38b7-44f9-839a-89651094e8ee.png',
  'Side plank':'hf_20261130_120658_33589aff-9820-448d-a958-d8b8da9aedd4.png',
  'Dead bug':'hf_20261130_120656_7583520c-4e3d-45b4-abf9-25ba6d951df1.png',
  'Hanging knee raise':'hf_20261130_120659_10c9f0a4-aa8c-43f1-8221-8452df7aa1aa.png'
};
/* the women's plan has its own model; until her pictures exist the pictogram shows instead of the owner */
const PHOTO_F={   /* fictional model, neon UVX shoes, 30 Nov */
  'Barbell hip thrust':'hf_20261130_132825_58f5887c-0c44-497b-9a21-6de91f64c4c5.png',
  'Back squat':'hf_20261130_132823_8e551a13-1303-4719-8139-3eb4eefea6c4.png',
  'Bulgarian split squat':'hf_20261130_132827_9e3d424b-ef3a-4f0f-a97b-2a2800402aad.png',
  'Seated dumbbell shoulder press':'hf_20261130_132821_d6d740be-0891-4c64-a12c-ab3cf7f35d4f.png',
  'Cable lateral raise':'hf_20261130_132826_c763998f-9208-46e2-b27a-6c862f276748.png',
  'Incline dumbbell press':'hf_20261130_132821_1303c6ac-ea19-48c4-beed-8a9b9493dd15.png',
  'Rope triceps pushdown':'hf_20261130_132824_34e06695-849f-4762-9b40-4c78dc31c561.png',
  'Cable crunch':'hf_20261130_132819_41fcfee7-1513-4582-a78c-93aea142ee6d.png',
  'Hanging knee raise':'hf_20261130_132821_56f4144e-cbca-4661-99e4-b3b27dc4b9b1.png',
  'Weighted hanging knee raise':'hf_20261130_132821_56f4144e-cbca-4661-99e4-b3b27dc4b9b1.png',
  'Pull-up or lat pulldown':'hf_20261130_132828_24d65925-a027-4b42-a6d6-50bbdf14402e.png',
  'Seated cable row':'hf_20261130_132824_625aad14-efcb-4643-8f54-fa4153fd835d.png',
  'Romanian deadlift':'hf_20261130_132826_6fcddf0b-fec4-49b0-aa18-e1fdf98481ce.png',
  'Lying leg curl':'hf_20261130_132946_31489b55-a5cb-47fe-beb9-5dc8bcaa34dc.png',
  'Face pull':'hf_20261130_132942_65993dac-79bd-4543-825a-2b6fc98f244b.png',
  'Dumbbell curl':'hf_20261130_132947_eefa16fb-95ce-4fed-9e14-bb5ff177c27a.png',
  'Seated calf raise':'hf_20261130_133352_005de992-7792-407c-8d85-e01626ca4c94.png',
  'Seated calf raise — volume':'hf_20261130_133352_005de992-7792-407c-8d85-e01626ca4c94.png',
  'Weighted decline sit-up':'hf_20261130_132938_0b41e91a-3557-4963-8301-063436de9939.png',
  'Plank':'hf_20261130_133351_07f7c850-02b8-4d4e-9996-8abcf2a222e3.png',
  'Leg press':'hf_20261130_132948_bd4b3729-2b05-4bce-909d-2732ed439584.png',
  'Walking lunge':'hf_20261130_132945_7f4289a7-28d3-473a-8e42-e5e6362b6416.png',
  'Leg extension':'hf_20261130_133336_2f7ef54a-c2fc-41a2-96a1-0bd0077ce091.png',
  'Standing calf raise':'hf_20261130_133337_3e30d251-63b2-4ab9-833e-de6522b15255.png',
  'Standing calf raise — heavy':'hf_20261130_133337_3e30d251-63b2-4ab9-833e-de6522b15255.png',
  'Ab wheel rollout':'hf_20261130_132943_da543db8-5e6c-434d-8369-be0dc46887da.png',
  'Hanging leg raise':'hf_20261130_132937_d62a41b8-541a-4f13-89c7-8a673f233f2b.png',
  'Barbell bench press':'hf_20261130_132951_1b84e3b6-4865-409d-84e5-7336f1f83661.png',
  'Barbell or chest-supported row':'hf_20261130_132951_9311af45-3162-4a00-a284-55c053aca00d.png',
  'Hammer curl':'hf_20261130_132955_63a7d054-c1e8-406e-bb34-1a18df3c83e8.png',
  'Easy movement 20–30 min':'hf_20261130_132950_82baf670-072e-4425-9a22-9f9811dd6d79.png',
  'Hollow hold':'hf_20261130_132953_a069979d-210a-4781-8efe-434ff86beb4e.png',
  'Reverse crunch':'hf_20261130_132954_0bfb267d-5443-48f5-b3da-5198f41e08d3.png',
  'Side plank':'hf_20261130_132953_9fad96be-29f2-4ad6-a2b3-dde4a930aa40.png',
  'Dead bug':'hf_20261130_132953_2c23d41f-6e03-432d-b643-7f7b264cf7fd.png'
}, VIDEO_F={/*VIDEOS_F*/};
const photoUrl = name => { const M=isF()?PHOTO_F:PHOTO; return M[name] ? PHOTO_BASE+M[name] : ''; };
/* room backdrops: an empty industrial gym behind the whole app, and a hero picture behind the ring —
   the day's first lift on training days, the rack on rest days. Both only appear once they have loaded. */
const BG_ROOM=PHOTO_BASE+'hf_20261130_121329_e733cf05-b1eb-4693-8be8-059b5aecb86c.png';
const BG_RACK=PHOTO_BASE+'hf_20261130_121330_e8929ce9-17ac-403a-876f-9c6302bb86a5.png';
const bgSeen={};
function whenLoaded(u,fn){ if(bgSeen[u]===true){ fn(); return; } if(bgSeen[u]) { bgSeen[u].push(fn); return; } bgSeen[u]=[fn];
  try{ const im=new Image(); im.onload=()=>{ const q=bgSeen[u]; bgSeen[u]=true; q.forEach(f=>f()); }; im.onerror=()=>{ bgSeen[u]=[]; }; im.src=u; }catch(e){} }
function paintBackdrops(sn){
  const bg=$('bg'); if(bg && !bg.dataset.set){ bg.dataset.set='1'; whenLoaded(BG_ROOM,()=>{ bg.style.backgroundImage='url("'+BG_ROOM+'")'; bg.classList.add('on'); }); }
  const hero=$('hero'); if(!hero) return;
  const first=sn.ex.find(e=>photoUrl(e.n)&&e.g!=='cond'), u=(sn.key!=='rest'&&first)?photoUrl(first.n):BG_RACK;
  if(hero.dataset.img===u) return; hero.dataset.img=u; hero.style.setProperty('--hero-op','0');
  whenLoaded(u,()=>{ if(hero.dataset.img!==u) return; hero.style.setProperty('--hero-img','url("'+u+'")'); hero.style.setProperty('--hero-op', sn.key==='rest'?'.55':'.5'); });
}
/* short clips of each lift, filled in below; the photo is the poster and the fallback */
const VIDEO={
  'Barbell bench press':'hf_20261130_121333_c4113a82-fef9-41fa-9a80-f76bdce28b27.mp4',
  'Pull-up or lat pulldown':'hf_20261130_125021_473fe524-642c-469b-90a0-98096b3c8ef1.mp4',
  'Back squat':'hf_20261130_125023_b21b9689-49b7-4450-b9a0-b030aba70850.mp4',
  'Incline dumbbell press':'hf_20261130_125021_78235f2c-24db-4a8d-811b-4eb6ac2e8ca6.mp4',
  'Seated dumbbell shoulder press':'hf_20261130_125021_ea88e04a-b242-4e0c-8203-946244313283.mp4',
  'Cable lateral raise':'hf_20261130_125020_76ea9271-a5a0-47b5-a718-a3a6208b70e8.mp4',
  'Bulgarian split squat':'hf_20261130_125022_20d648e4-8172-4ad5-8bf0-0254acb98bdb.mp4',
  'Leg extension':'hf_20261130_125020_eb9434a8-669d-473f-8df9-09b1cc141e67.mp4',
  'Standing calf raise':'hf_20261130_125020_3c013bbe-95e9-4aba-95cf-6423223104b6.mp4',
  'Standing calf raise — heavy':'hf_20261130_125020_3c013bbe-95e9-4aba-95cf-6423223104b6.mp4',
  'Rope triceps pushdown':'hf_20261130_125025_2e991423-d433-496d-b945-01418af88097.mp4',
  'Weighted hanging knee raise':'hf_20261130_125021_b87e7988-50c9-4fe0-82b9-88c5075c1ed8.mp4',
  'Cable crunch':'hf_20261130_125024_6667b51c-eb2c-4288-a51e-066c7e05b18e.mp4',
  'Barbell or chest-supported row':'hf_20261130_125020_e9efa70a-a3c1-4164-81ef-e83cd658417b.mp4',
  'Seated cable row':'hf_20261130_125031_6639d66d-467b-4ae2-a1ac-32cbc85051fc.mp4',
  'Barbell hip thrust':'hf_20261130_125031_9327674b-d5f4-43cf-b1b4-f8ce525afcef.mp4',
  'Lying leg curl':'hf_20261130_125029_6175ddfa-c6ca-4b24-b7c0-8567b87fc9f5.mp4',
  'Seated calf raise':'hf_20261130_125029_45528bd0-3956-4b7b-bb4f-27ca1a459c60.mp4',
  'Seated calf raise — volume':'hf_20261130_125029_45528bd0-3956-4b7b-bb4f-27ca1a459c60.mp4',
  'Face pull':'hf_20261130_125035_ecc85e9a-2a97-485f-8cee-0b778367bcc0.mp4',
  'Dumbbell curl':'hf_20261130_125030_61e99a6d-f289-4144-a065-b8eb664347bf.mp4',
  'Hammer curl':'hf_20261130_125030_4af47f31-59d7-4f9b-bd91-1fb2f819fb5a.mp4',
  'Weighted decline sit-up':'hf_20261130_125029_6dcc9b10-1d0a-401c-b7f5-7bab09e8681a.mp4',
  'Plank':'hf_20261130_125030_3418574c-f9eb-4136-9c9c-844ac5564892.mp4',
  'Romanian deadlift':'hf_20261130_125029_2809b3f2-e1a7-45de-9f2b-d088ce60603e.mp4',
  'Leg press':'hf_20261130_125029_afece83b-7ff1-49f3-b687-efe9b939e6d6.mp4',
  'Walking lunge':'hf_20261130_125030_3c8c98c4-9cb1-42fe-93d7-9c2a6af6eab7.mp4',
  'Ab wheel rollout':'hf_20261130_125039_2aec0c22-590a-4b47-ac07-bb7c7921f9c1.mp4',
  'Hanging leg raise':'hf_20261130_125039_974cbf5f-e2b6-4525-8894-39b0d5422993.mp4',
  'Easy movement 20–30 min':'hf_20261130_125038_624331f9-6c0c-4373-ba4d-fdac08276bbe.mp4',
  'Hollow hold':'hf_20261130_125039_64c08287-495c-4424-9a8d-ddad922dda90.mp4',
  'Reverse crunch':'hf_20261130_125040_9cb34644-b9b8-4364-a49e-52ec75dbf7ea.mp4',
  'Side plank':'hf_20261130_125040_c28edbf6-3a6a-4d57-b3c5-fccba4f0a85b.mp4',
  'Dead bug':'hf_20261130_125039_b0354731-a18c-4a64-827d-ce3e2f6f1a5d.mp4',
  'Hanging knee raise':'hf_20261130_125039_6d237bd3-d999-414c-b104-2ece77c86ff8.mp4'
};
/* warm-up pictures of the owner; the women's plan shows only her own (or the pictogram) */
const WARM_PHOTO={
  '5 min bike or rower':'hf_20261130_194807_aeccebff-18c0-4304-ad55-a5a67a7094ed.png',
  '5 min bike':'hf_20261130_194807_aeccebff-18c0-4304-ad55-a5a67a7094ed.png',
  '8 min bike or rower':'hf_20261130_194807_aeccebff-18c0-4304-ad55-a5a67a7094ed.png',
  'Arm circles':'hf_20261130_194806_22dede05-0043-4272-b3eb-513dca6015e9.png',
  'Band pull-apart':'hf_20261130_194808_b3b9b857-5bfc-4a8e-aef0-97799d4bfac6.png',
  'Scapular push-up':'hf_20261130_194806_c30e3338-e170-4ccc-9c03-7d1f68981031.png',
  'Empty bar bench':'hf_20261130_194806_9f222268-97f3-4e67-90f7-5fb3b0252bc4.png',
  'Bodyweight squat':'hf_20261130_194807_fac7819f-9121-46fb-876d-c3a1066df7ed.png',
  'Dead hang':'hf_20261130_194807_0c3fc73a-737a-4b78-aa9b-06854fc6733d.png',
  'Scapular pull-up':'hf_20261130_194808_5c2b08f4-97d2-4464-a305-eebff6696d06.png',
  'Cat-cow':'hf_20261130_194812_7fe04767-64a8-426f-bcfa-74aca00f2df8.png',
  'Glute bridge':'hf_20261130_194811_fce65165-bf05-4a62-a8a8-8182f898260a.png',
  'Leg swings':'hf_20261130_194812_80725686-e812-40ae-bb71-a29e389c4aed.png',
  'Empty bar squat':'hf_20261130_194811_00d83191-b41e-40e8-987a-2645314c159d.png',
  'Bodyweight calf raise':'hf_20261130_194813_a6ed8164-9a19-467f-a63e-2fd9d43ab0bb.png',
  'Hip flexor stretch':'hf_20261130_194812_4e58e296-fc86-4eda-b4d0-fea96138af55.png',
  'Thoracic rotation':'hf_20261130_194812_bae1e75b-fb8d-4023-acb2-ce649f6e15c9.png'
};
const warmPhoto = name => { const f=isF() ? PHOTO_F[name] : (WARM_PHOTO[name]||PHOTO[name]); return f ? PHOTO_BASE+f : ''; };
const videoUrl = name => { const M=isF()?VIDEO_F:VIDEO; return M[name] ? PHOTO_BASE+M[name] : ''; };
/* clip if there is one, else the photo, with the pictogram underneath as the last fallback */
function hero(name){
  const u=photoUrl(name), v=videoUrl(name);
  if(!u) return picto(name,'big');
  const img=`<img class="pl-photo" src="${u}" alt="${t(name)}" decoding="async" onerror="this.parentNode.classList.add('nophoto');this.remove()">`;
  if(!v) return `<div class="pl-hero">${img}${picto(name,'big')}</div>`;
  return `<div class="pl-hero hasvid"><video class="pl-photo pl-video" src="${v}" poster="${u}" muted loop playsinline autoplay preload="metadata" aria-label="${t(name)}" onerror="this.parentNode.classList.remove('hasvid');this.remove()"></video>${img}${picto(name,'big')}</div>`;
}
function openPhoto(u,alt){
  const o=document.createElement('div'); o.id='photoBox'; o.setAttribute('role','dialog'); o.setAttribute('aria-label',alt);
  o.innerHTML=`<img src="${u}" alt="${alt}"><button aria-label="${t('Close')}">✕</button>`;
  o.onclick=()=>o.remove(); document.body.appendChild(o);
}
/* ---- music ---- */
const MUSIC_SVG='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V6l10-2v12"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="16.5" cy="16" r="2.5"/></svg>';
function spotifyLink(){ const u=(state.opt&&state.opt.spotify)||''; return /^https:\/\/open\.spotify\.com\//.test(u) ? u : ''; }
function cleanSpotify(v){
  v=String(v||'').trim();
  const m=v.match(/^spotify:(playlist|album|artist|track|show):([A-Za-z0-9]+)$/);
  if(m) return 'https://open.spotify.com/'+m[1]+'/'+m[2];
  const w=v.match(/^https?:\/\/open\.spotify\.com\/(?:intl-[a-z-]+\/)?(playlist|album|artist|track|show)\/([A-Za-z0-9]+)/);
  return w ? 'https://open.spotify.com/'+w[1]+'/'+w[2] : '';
}
/* motivation speeches, audio only: searches that open in the music apps, which keep playing behind this one */
const MOTI=[['Spotify','https://open.spotify.com/search/gym%20motivation%20speeches'],['YouTube Music','https://music.youtube.com/search?q=gym+motivation+speeches']];
/* a real link, so iOS hands it to the Spotify app; with no link saved it leads to the setting instead */
function musicBtn(cls){
  const u=spotifyLink();
  return u ? `<a class="music ${cls||''}" href="${u}" target="_blank" rel="noopener" aria-label="${t('Open playlist')}">${MUSIC_SVG}<span>${t('Open playlist')}</span></a>`
           : `<button class="music ${cls||''} unset" data-music="set" aria-label="${t('Add your playlist')}">${MUSIC_SVG}<span>${t('Add your playlist')}</span></button>`;
}
function gotoMusicSetting(){ closePlayer(); showTab('plan'); setTimeout(()=>{ const f=$('spLink'); if(f){ f.scrollIntoView({block:'center'}); f.focus(); } },120); }
function paintMusic(){
  let m=$('musicToday'); const cta=$('startCta');
  if(!m && cta){ m=document.createElement('div'); m.id='musicToday'; cta.after(m); }
  if(m){ m.innerHTML=musicBtn('wide')+`<div class="moti"><span>${t('Motivation audio')}</span>${MOTI.map(x=>`<a href="${x[1]}" target="_blank" rel="noopener">${x[0]}</a>`).join('')}</div>`; const b=m.querySelector('[data-music]'); if(b) b.onclick=gotoMusicSetting; }
  const f=$('spLink'); if(f && document.activeElement!==f) f.value=(state.opt&&state.opt.spotify)||'';
}
function closeQueue(){ const q=$('plQueue'); if(q) q.remove(); }
function closePlayer(){ clearInterval(plClockT); playerOpen=false; document.body.classList.remove('player-open'); const p=$('player'); if(p) p.hidden=true; }
/* iPhone Safari does not honour object-fit on video reliably, so the clip gets an exact pixel box in its own
   shape, as large as the space the player leaves for it. The photo shows until the clip has a size. */
function fitVideo(vd){
  const hero=vd && vd.parentNode; if(!hero || !vd.videoWidth || !vd.videoHeight) return;
  const W=hero.clientWidth, H=hero.clientHeight, ar=vd.videoWidth/vd.videoHeight;
  if(!W || !H) return;
  let h=H, w=h*ar; if(w>W){ w=W; h=w/ar; }
  vd.style.width=Math.floor(w)+'px'; vd.style.height=Math.floor(h)+'px';
  hero.classList.add('vidready');
}
window.addEventListener('resize',()=>{ const vd=document.querySelector('#player video.pl-video'); if(vd) fitVideo(vd); });
function renderPlayer(){
  let p=$('player');
  if(!p){ p=document.createElement('div'); p.id='player'; document.body.appendChild(p); }
  p.hidden=false;
  const k=ymd(sel), r=rec(k), ex=sessionExercises(), s=sessionFor(sel), i=dayIndex(sel), ph=phaseOf(Math.min(Math.max(i,0),DAYS-1));
  if(!ex.length){ closePlayer(); return; }
  pIdx=Math.min(Math.max(0,pIdx), ex.length-1);
  const e=ex[pIdx], n=pIdx;
  if(!r.sets[n]) r.sets[n]=Array(e.s).fill(false);
  const done=r.sets[n].filter(Boolean).length, nextSet=r.sets[n].findIndex(v=>!v);
  const totalDone=Object.values(r.sets).reduce((a,v)=>a+v.filter(Boolean).length,0), total=ex.reduce((a,x)=>a+x.s,0);
  const g=r.gym||{}, mins=gymDuration(g), running=!!(g.start&&!g.end);
  const plan=setWeights(e.n,e.s,e.r[ph]);
  const cur=r.load[n]||{}, last=state.last[e.n];
  const hold=holdSeconds(e.r[ph]);
  const nextEx=ex[pIdx+1];
  const L=SESSION_LABEL(s.key==='rest'?'rest':s.key);
  p.innerHTML=`
    <div class="pl-top">
      <button class="pl-x" id="plClose" aria-label="${t('Close player')}">✕</button>
      ${musicBtn('mini')}
      <span class="pl-title">${L} <b>${totalDone}/${total}</b></span>
      <span class="pl-clock mono" id="plClock">${running? '<small>'+t('Session time')+'</small><b class="sess-clock">'+plElapsed(g)+'</b>' : (g.end? t('done') : '')}</span>
    </div>
    <div class="pl-segs" aria-hidden="true">${ex.map((x,xi)=>{ const ss=r.sets[xi]||[]; return '<span class="sg'+(xi===n?' cur':'')+'" style="flex:'+x.s+'">'+Array.from({length:x.s},(_,q)=>'<i class="'+(ss[q]?'on':'')+'"></i>').join('')+'</span>'; }).join('')}</div>
    <div class="pl-body">
      <div class="pl-count">${pIdx+1} ${t('of')} ${ex.length}</div>
      ${hero(e.n)}
      <h2 class="disp pl-name">${t(e.n)}</h2>
      <div class="muscles" style="--mg:${MCOL[e.g]||MCOL.cond}">${muscleFig(e.g,'lg')}${e.m.map((m,mi)=>'<span class="mus'+(mi===0?' p':'')+'">'+t(m)+'</span>').join('')}</div>
      <div class="pl-target disp">${e.s} × ${t(e.r[ph])}</div>
      ${e.tech&&e.tech.length?'<div class="techs pl">'+techChips(e)+'</div>':''}
      <div class="sets pl-sets">${r.sets[n].map((v,x)=>'<button class="pip'+(v?' on':'')+'" aria-pressed="'+v+'" data-x="'+x+'">'+(x+1)+'</button>').join('')}</div>
      ${plan? `<div class="pl-plan">${plan.list.map((w,x)=>'<span class="'+(x===nextSet?'now':'')+'">'+w+'</span>').join('<i>→</i>')} <small>kg${plan.unit==='db'?' '+t('each'):''}</small></div><div class="pl-gear" id="plGear">${gearText(e.n, cur.w!=null&&cur.w!==''?cur.w:plan.list[Math.max(0,nextSet)])}</div>`:''}
      ${e.g!=='cond'? `<div class="pl-log">
        <button class="stp" data-d="-1" aria-label="minus">−</button>
        <input id="plW" type="number" step="0.5" inputmode="decimal" placeholder="${last&&last.w?last.w:'kg'}" value="${cur.w??''}" aria-label="weight">
        <button class="stp" data-d="1" aria-label="plus">+</button>
        <span class="x">×</span>
        <input id="plR" type="number" step="1" inputmode="numeric" placeholder="${last&&last.r?last.r:'reps'}" value="${cur.r??''}" aria-label="reps">
      </div>`:''}
      ${last? `<div class="pl-last">${t('Last time')} ${last.w} kg × ${last.r??'—'}${state.pb[e.n]?' · '+t('best')+' '+state.pb[e.n].w+' kg':''}</div>`:''}
      <div class="pl-cue"><span class="cue-t">${t(e.c)}</span>${BUILDS[pictoKey(e.n)]?'<div class="pl-build">'+t(BUILDS[pictoKey(e.n)])+'</div>':''}</div>
    </div>
    <button class="pl-up" id="plUp" aria-haspopup="dialog">
      ${nextEx? picto(nextEx.n,'row') : '<span class="pl-flag" aria-hidden="true"></span>'}
      <span class="hd"><span class="k">${nextEx? t('Up next') : t('Last exercise')}</span><span class="t">${nextEx? t(nextEx.n) : t('Finish strong')}</span>${nextEx? '<span class="s">'+nextEx.s+' × '+t(nextEx.r[ph])+'</span>':''}</span>
      <span class="q">${t('All')} ${ex.length}</span>
    </button>
    <div class="pl-foot">
      <button class="pl-nav" id="plPrev" ${pIdx===0?'disabled':''}>${t('‹ Prev')}</button>
      ${nextSet>=0
        ? (hold? `<button class="pl-go" id="plHold">${t('Start')} ${e.r[ph]}</button>` : `<button class="pl-go" id="plLog">${t('Log set')} ${nextSet+1}</button>`)
        : (nextEx? `<button class="pl-go" id="plNext2">${t('Next:')} ${t(nextEx.n)}</button>` : `<button class="pl-go done" id="plFinish">${t('Finish workout')}</button>`)}
      <button class="pl-nav" id="plNext" ${pIdx===ex.length-1?'disabled':''}>${t('Next ›')}</button>
    </div>`;
  $('plClose').onclick=closePlayer;
  plCtx={ex,r,ph};
  { const mb=p.querySelector('[data-music]'); if(mb) mb.onclick=gotoMusicSetting; }
  $('plUp').onclick=()=>openQueue(ex,r,ph);
  if(plSlide){ const bd=p.querySelector('.pl-body'); if(bd) bd.classList.add(plSlide>0?'in-r':'in-l'); plSlide=0; }
  if(!p.dataset.sw){ p.dataset.sw='1'; bindPlayerSwipe(p); }
  { const im=p.querySelector('img.pl-photo'); if(im) im.onclick=()=>openPhoto(im.src,im.alt);
    const vd=p.querySelector('video.pl-video'); if(vd){ vd.addEventListener('loadedmetadata',()=>fitVideo(vd)); if(vd.readyState>=1) fitVideo(vd); vd.onclick=()=>{ if(vd.paused){ const q=vd.play(); if(q&&q.catch) q.catch(()=>{}); } else vd.pause(); }; try{ const q=vd.play(); if(q&&q.catch) q.catch(()=>{}); }catch(e){} } }
  { const cue=p.querySelector('.pl-cue'); if(cue){ cue.tabIndex=0; cue.setAttribute('role','button'); cue.setAttribute('aria-expanded','false');
      const flip=()=>{ const o=cue.classList.toggle('open'); cue.setAttribute('aria-expanded',String(o)); }; cue.onclick=flip; cue.onkeydown=ev=>{ if(ev.key==='Enter'||ev.key===' '){ ev.preventDefault(); flip(); } }; } }
  clearInterval(plClockT);
  /* the clock itself is driven by the app-wide session ticker */
  $('plPrev').onclick=()=>{ pIdx--; renderPlayer(); };
  $('plNext').onclick=()=>{ pIdx++; renderPlayer(); };
  p.querySelectorAll('.pl-sets .pip').forEach(b=>{ b.onclick=()=>tickSet(r,n,+b.dataset.x,e); });
  const logOne=()=>{
    if(nextSet<0) return;
    const wi=$('plW'), ri=$('plR');
    if(wi){ const w=parseFloat(wi.value), rp=parseInt(ri.value,10); commitLoad(r,n,e,k,w,rp); }
    tickSet(r,n,nextSet,e);
    if(r.sets[n].every(Boolean) && pIdx<ex.length-1){ setTimeout(()=>{ if(playerOpen){ pIdx++; renderPlayer(); } }, 650); }
  };
  if($('plLog')) $('plLog').onclick=logOne;
  if($('plHold')) $('plHold').onclick=()=>{ startTimer(hold, e.n); const b=$('plHold'); b.textContent=t('Holding…'); b.disabled=true;
    const chk=setInterval(()=>{ if(!tmTick){ clearInterval(chk); tickSet(r,n,nextSet,e); } },300); };
  if($('plNext2')) $('plNext2').onclick=()=>{ pIdx++; renderPlayer(); };
  if($('plFinish')) $('plFinish').onclick=finishWorkout;
  p.querySelectorAll('.pl-log .stp').forEach(b=>{
    b.onclick=()=>{
      const wi=$('plW'); let base=parseFloat(wi.value);
      if(isNaN(base)) base = plan ? plan.list[Math.max(0,nextSet)] : (last?last.w:0);
      const inc=incFor(e.n);
      wi.value=Math.max(0, Math.round((base+(+b.dataset.d)*inc)*2)/2);
      wi.dispatchEvent(new Event('input'));
    };
  });
  if($('plW')){ const wi=$('plW'), ri=$('plR');
    const c=()=>{ commitLoad(r,n,e,k,parseFloat(wi.value),parseInt(ri.value,10)); const pg=$('plGear'); if(pg){ const tv=parseFloat(wi.value); pg.textContent=gearText(e.n, isNaN(tv)?(plan?plan.list[Math.max(0,nextSet)]:null):tv); } };
    wi.onblur=c; ri.onblur=c; }
  /* rest overlay inside the player */
  renderRestOverlay();
}
function commitLoad(r,n,e,k,w,rp){
  r.load[n]={w:isNaN(w)?null:w, r:isNaN(rp)?null:rp};
  if(!isNaN(w) && !returnMode){
    const entry={w, r:isNaN(rp)?null:rp, d:k};
    state.last[e.n]=entry;
    if(!state.pb[e.n]||w>state.pb[e.n].w){
      const wasPB=!!state.pb[e.n]; state.pb[e.n]=entry;
      if(wasPB && (!prTold[e.n]||prTold[e.n]<w)){ prTold[e.n]=w; celebratePR(e.n,w); }
    }
    if(!state.hist[e.n]) state.hist[e.n]=[];
    const h=state.hist[e.n];
    if(h.length && h[h.length-1].d===k) h[h.length-1]=entry; else h.push(entry);
    if(h.length>24) h.shift();
  }
  save();
}
function renderRestOverlay(){
  const p=$('player'); if(!p) return;
  let o=p.querySelector('.pl-rest');
  if(!tmTick){ if(o) o.remove(); return; }
  if(!o){ o=document.createElement('div'); o.className='pl-rest'; p.appendChild(o); }
  const f = tmTotal ? tmLeft/tmTotal : 0;
  o.innerHTML=`<svg viewBox="0 0 120 120" class="ring"><circle class="ring-track" cx="60" cy="60" r="52"/><circle class="ring-fill" cx="60" cy="60" r="52" style="stroke-dashoffset:${CIRC*(1-f)}"/></svg>
    <div class="pl-rest-in"><span class="disp pl-rest-t">${fmt(tmLeft)}</span><span>${t('rest')}</span></div>
    <div class="pl-rest-a"><button class="act" id="plRestMinus">−15s</button><button class="act go" id="plSkip">${t('Skip')}</button><button class="act" id="plRestPlus">+15s</button></div>`;
  $('plSkip').onclick=()=>{ stopT(); tmLeft=0; paint(); renderRestOverlay(); };
  $('plRestMinus').onclick=()=>{ tmEnd-=15000; };
  $('plRestPlus').onclick=()=>{ tmEnd+=15000; tmTotal+=15; };
}
/* keep the overlay ticking with the timer */
const _paint=paint;
paint=function(){ _paint(); if(playerOpen) renderRestOverlay(); };

/* --- finish + summary --- */
function sessionVolume(r, ex){
  let vol=0, sets=0;
  ex.forEach((e,n)=>{ const d=(r.sets[n]||[]).filter(Boolean).length, l=r.load[n]; sets+=d; if(l&&l.w&&l.r) vol+=l.w*l.r*d; });
  return {vol:Math.round(vol), sets};
}
/* ===================== session review =====================
   r.ev = [[seconds since the session clock started, exercise index, set index], …]
   written by tickSet() while a session is running. Optional field: days without it simply have no review.
   A "gap" is the time from one ticked set to the next, so it includes the set itself (SET_TIME is that allowance). */
const SET_TIME=40;
function logTick(r,n,x,on){
  const g=r.gym; if(!g||!g.start||g.end) return;
  r.ev=(r.ev||[]).filter(v=>!(v[1]===n&&v[2]===x));
  if(on) r.ev.push([Math.round((Date.now()-g.start)/1000), n, x]);
}
const mmss = sec => { sec=Math.max(0,Math.round(sec)); return Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'); };
function sessionReview(r, ex){
  const g=(r&&r.gym)||{}; const ev=((r&&r.ev)||[]).filter(v=>ex[v[1]]).slice().sort((a,b)=>a[0]-b[0]);
  if(!g.start || ev.length<2) return null;
  const dur=Math.max(ev[ev.length-1][0], Math.round(((g.end||Date.now())-g.start)/1000));
  const total=ex.reduce((a,e)=>a+e.s,0), done=ex.reduce((a,e,n)=>a+((r.sets[n]||[]).filter(Boolean).length),0);
  const gaps=[];
  for(let q=1;q<ev.length;q++){ const a=ev[q-1], b=ev[q];
    gaps.push({sec:b[0]-a[0], n:b[1], kind:a[1]===b[1]?'set':'move', target:restFor(ex[b[1]].n)+SET_TIME}); }
  const setG=gaps.filter(x=>x.kind==='set'), moveG=gaps.filter(x=>x.kind==='move');
  const avg=setG.length? setG.reduce((a,x)=>a+x.sec,0)/setG.length : 0;
  const tgt=setG.length? setG.reduce((a,x)=>a+x.target,0)/setG.length : 0;
  const by={}; setG.forEach(x=>{ (by[x.n]=by[x.n]||[]).push(x); });
  let worst=null, rushed=null;
  Object.keys(by).forEach(n=>{ const a=by[n], m=a.reduce((q,x)=>q+x.sec,0)/a.length, over=m-a[0].target;
    if(over>45 && (!worst||over>worst.over)) worst={n:+n,m,over,target:a[0].target};
    if(HEAVY.some(h=>ex[n].n.toLowerCase().includes(h)) && m<a[0].target*0.6 && (!rushed||m<rushed.m)) rushed={n:+n,m,target:a[0].target}; });
  const stallG=moveG.slice().sort((a,b)=>b.sec-a.sec)[0]||null, stall=stallG?stallG.sec:0;
  const comp=total?done/total:0;
  const pace=tgt? Math.max(0,1-Math.max(0,avg-tgt)/tgt) : 1;
  const flow=Math.max(0,1-Math.max(0,stall-240)/480);
  const score=Math.round(100*(0.5*comp+0.3*pace+0.2*flow));
  const longest=gaps.slice().sort((a,b)=>b.sec-a.sec)[0];
  return {ev,dur,total,done,gaps,setG,moveG,avg,tgt,worst,rushed,stallG,stall,comp,pace,flow,score,longest};
}
/* up to three things to do differently, most important first */
function reviewTips(v){
  const o=[];
  if(v.done<v.total) o.push({k:'left', n:v.total-v.done});
  if(v.worst) o.push({k:'long', n:v.worst.n, m:v.worst.m, t:v.worst.target});
  if(v.rushed) o.push({k:'rush', n:v.rushed.n, m:v.rushed.m, t:v.rushed.target});
  if(v.stall>300) o.push({k:'stall', n:v.stallG.n, m:v.stall});
  if(v.dur>85*60) o.push({k:'len', m:v.dur});
  if(!o.length) o.push({k:'clean'});
  return o.slice(0,3);
}
function tipText(tp, ex){
  const nm=tp.n!==undefined&&ex[tp.n]?t(ex[tp.n].n):'', m=mmss(tp.m||0), tt=mmss(tp.t||0), min=Math.round((tp.m||0)/60);
  const J=LANG==='ja', S=LANG==='es';
  switch(tp.k){
    case 'left':  return J?`${tp.n}セットが未完了。重量を上げる前に、まずリストをやり切る。`:S?`Dejaste ${tp.n} series sin hacer. Termina la lista antes de subir peso.`:`You left ${tp.n} sets undone. Finish the list before adding weight anywhere.`;
    case 'long':  return J?`${nm}：セット間が平均${m}。予定は約${tt}。タイマーが終わったら次のセットを始める。`:S?`${nm}: ${m} de media entre series; el plan es ${tt} aprox. Empieza la siguiente serie cuando acabe el temporizador.`:`${nm}: ${m} between sets on average, the plan is about ${tt}. Start the next set when the timer ends.`;
    case 'rush':  return J?`${nm}：セット間が${m}しかない。高重量種目は約${tt}しっかり取り、最後のセットの質を保つ。`:S?`${nm}: solo ${m} entre series. Tómate unos ${tt} en los ejercicios pesados para que las últimas series salgan fuertes.`:`${nm}: only ${m} between sets. Take about ${tt} on heavy lifts so the last sets stay strong.`;
    case 'stall': return J?`${nm}の前に${m}空いた。最後のレスト中に次の種目の準備をする。`:S?`Pasaron ${m} antes de ${nm}. Prepara el siguiente puesto durante tu último descanso.`:`${m} passed before ${nm}. Set up the next station during your last rest.`;
    case 'len':   return J?`セッションは${min}分。予定は75分。補助種目のレストを短くすれば届く。`:S?`La sesión duró ${min} min. El plan son 75. Descansos más cortos en los accesorios te llevarán ahí.`:`The session ran ${min} min. The plan is 75. Shorter rests on the accessory lifts will get you there.`;
    default:      return t('Clean session: full list, rests on plan. Same pace next time, and more weight wherever you hit the top of the rep range.');
  }
}
function reviewCharts(v, ex){
  const W=320, x=tm=>(tm/v.dur*W).toFixed(1);
  /* timeline: a band per exercise from its first to its last set, a mark per set */
  const span={}; v.ev.forEach(e=>{ const q=span[e[1]]=span[e[1]]||[e[0],e[0]]; q[1]=e[0]; });
  const bands=Object.keys(span).map(n=>`<rect x="${x(span[n][0])}" y="16" width="${Math.max(3,(span[n][1]-span[n][0])/v.dur*W).toFixed(1)}" height="26" rx="4" fill="${MCOL[ex[n].g]||MCOL.cond}" opacity=".22"/>`).join('');
  const marks=v.ev.map(e=>`<rect x="${(e[0]/v.dur*W-1.5).toFixed(1)}" y="16" width="3" height="26" rx="1.5" fill="${MCOL[ex[e[1]].g]||MCOL.cond}"/>`).join('');
  const tl=`<svg viewBox="0 0 ${W} 60" class="rv-svg" role="img" aria-label="${t('Timeline')}"><rect x="0" y="16" width="${W}" height="26" rx="5" class="rv-track"/>${bands}${marks}
    <text x="0" y="56" class="rv-ax">0:00</text><text x="${W/2}" y="56" class="rv-ax" text-anchor="middle">${mmss(v.dur/2)}</text><text x="${W}" y="56" class="rv-ax" text-anchor="end">${mmss(v.dur)}</text></svg>`;
  /* gaps: one bar per gap in order; the tick on each bar is the plan for that lift */
  const H=96, top=Math.max(240, ...v.gaps.map(g=>g.sec)), bw=Math.min(14,(W-24)/Math.max(1,v.gaps.length)), y=sec=>(H-(Math.min(sec,top)/top)*H);
  const bars=v.gaps.map((g,q)=>{ const bx=24+q*bw, c=g.kind==='move'?'var(--muted)':(MCOL[ex[g.n].g]||MCOL.cond);
    return `<rect x="${bx.toFixed(1)}" y="${y(g.sec).toFixed(1)}" width="${Math.max(2,bw-2).toFixed(1)}" height="${(H-y(g.sec)).toFixed(1)}" rx="2" fill="${c}" opacity="${g.kind==='move'?.45:(g.sec>g.target+45?1:.7)}"/>`+
      (g.kind==='set'?`<rect x="${(bx-1).toFixed(1)}" y="${(y(g.target)-.75).toFixed(1)}" width="${bw.toFixed(1)}" height="1.5" class="rv-plan"/>`:''); }).join('');
  const gp=`<svg viewBox="0 0 ${W} ${H+14}" class="rv-svg" role="img" aria-label="${t('Time between sets')}"><line x1="24" x2="${W}" y1="${H}" y2="${H}" class="rv-base"/>
    <text x="0" y="9" class="rv-ax">${mmss(top)}</text><text x="0" y="${H}" class="rv-ax">0:00</text>${bars}</svg>`;
  return {tl,gp};
}
function reviewHTML(v, ex){
  const c=reviewCharts(v,ex), bar=(lab,f)=>`<div class="rv-bar"><span>${t(lab)}</span><i><b style="width:${Math.round(f*100)}%"></b></i><em class="mono">${Math.round(f*100)}</em></div>`;
  return `<div class="rv">
    <div class="rv-top"><div class="rv-score"><b class="disp">${v.score}</b><span>${t('Session score')}</span></div>
      <div class="rv-bars">${bar('Sets done',v.comp)}${bar('Rest discipline',v.pace)}${bar('Flow between lifts',v.flow)}</div></div>
    <div class="rv-stats"><div><b class="mono">${mmss(v.avg)}</b><span>${t('between sets')} · ${t('plan')} ${mmss(v.tgt)}</span></div>
      <div><b class="mono">${mmss(v.longest.sec)}</b><span>${t('longest gap')} · ${t(ex[v.longest.n].n)}</span></div>
      <div><b class="mono">${(v.ev.length/(v.dur/600)).toFixed(1)}</b><span>${t('sets per 10 min')}</span></div></div>
    <h4>${t('Timeline')}</h4>${c.tl}<p class="rv-note">${t('Each mark is a set you ticked. Empty stretches are rest, set-up or moving between lifts.')}</p>
    <h4>${t('Time between sets')}</h4>${c.gp}<p class="rv-note">${t('One bar per gap, in order. It includes the set itself. The white line is the plan for that lift; grey bars are changes of exercise.')}</p>
    <h4>${t('Next time')}</h4><ul class="rv-tips">${reviewTips(v).map(tp=>'<li>'+tipText(tp,ex)+'</li>').join('')}</ul></div>`;
}
/* reopen a past session's review from the Plan tab */
function showReview(k){
  const d=new Date(k+'T12:00:00'), r=state.d[k]; if(!r) return;
  const sn=sessionFor(d), v=sessionReview(r, sn.ex); if(!v) return;
  let sh=$('summary'); if(!sh){ sh=document.createElement('div'); sh.id='summary'; document.body.appendChild(sh); }
  sh.innerHTML=`<div class="sm-card"><h2 class="disp">${SESSION_LABEL(sn.key)} · ${d.toLocaleDateString(LOCALE(),{day:'numeric',month:'short'})}</h2>${reviewHTML(v,sn.ex)}<button class="pl-go done" id="smDone">${t('Done')}</button></div>`;
  sh.hidden=false; document.body.classList.add('summary-open');
  $('smDone').onclick=()=>{ sh.hidden=true; document.body.classList.remove('summary-open'); };
}
function renderReviews(){
  const host=$('reviews'); if(!host) return;
  const rows=Object.keys(state.d).filter(k=>state.d[k].ev&&state.d[k].ev.length>1).sort().reverse().slice(0,8).map(k=>{
    const d=new Date(k+'T12:00:00'), sn=sessionFor(d), v=sessionReview(state.d[k], sn.ex); return v?{k,d,sn,v}:null; }).filter(Boolean);
  if(!rows.length){ host.innerHTML='<p class="rv-empty">'+t('Start the session clock and tick each set as you finish it. Your first review appears here.')+'</p>'; return; }
  host.innerHTML=rows.map(o=>`<button class="rvrow" data-k="${o.k}"><span class="hd"><span class="t">${SESSION_LABEL(o.sn.key)} · ${o.d.toLocaleDateString(LOCALE(),{weekday:'short',day:'numeric',month:'short'})}</span>
    <span class="s">${Math.round(o.v.dur/60)} min · ${o.v.done}/${o.v.total} · ${mmss(o.v.avg)} ${t('between sets')}</span></span>
    <span class="sc"><i><b style="width:${o.v.score}%"></b></i><em class="mono">${o.v.score}</em></span></button>`).join('');
  host.querySelectorAll('.rvrow').forEach(b=>{ b.onclick=()=>showReview(b.dataset.k); });
}
function previousSameSession(k, key){
  const kI=dayIndex(new Date(k+'T12:00:00'));
  for(let i=kI-1;i>=0;i--){ const d=addDays(START,i), rr=state.d[ymd(d)];
    if(rr && sessionFor(d).key===key && Object.values(rr.sets||{}).some(v=>v.some(Boolean))) return {d, r:rr}; }
  return null;
}
function finishWorkout(){
  const k=ymd(sel), r=rec(k), ex=sessionExercises(), s=sessionFor(sel);
  gymStop(k);
  closePlayer();
  const now=sessionVolume(r,ex), total=ex.reduce((a,x)=>a+x.s,0);
  const prs=Object.keys(state.pb).filter(n=>state.pb[n].d===k);
  const prev=previousSameSession(k,s.key);
  const prevVol = prev ? sessionVolume(prev.r, prev.r.override ? byKey()[prev.r.override].ex : sessionFor(prev.d).ex).vol : null;
  const mins=gymDuration(r.gym);
  let sh=$('summary'); if(!sh){ sh=document.createElement('div'); sh.id='summary'; document.body.appendChild(sh); }
  const delta = prevVol!=null ? now.vol-prevVol : null;
  const L=SESSION_LABEL(s.key);
  sh.innerHTML=`<div class="sm-card">
    <div class="sm-ring"><svg viewBox="0 0 120 120" class="ring"><circle class="ring-track" cx="60" cy="60" r="52"/><circle class="ring-fill" cx="60" cy="60" r="52" style="stroke-dashoffset:${CIRC*(1-(total?now.sets/total:0))}"/></svg>
      <div class="ring-in"><span class="ring-num disp">${now.sets}<small>/${total}</small></span><span class="disp type">${L}</span></div></div>
    <h2 class="disp">${t(now.sets>=total?'Session complete':'Session logged')}</h2>
    <div class="sm-grid">
      <div><b>${mins||'—'}</b><span>min</span></div>
      <div><b>${now.vol.toLocaleString()}</b><span>${t('kg lifted')}</span></div>
      <div><b>${prs.length}</b><span>${t(prs.length===1?'new best':'new bests')}</span></div>
      <div><b>${delta==null?'—':(delta>0?'+':'')+delta.toLocaleString()}</b><span>${t('vs last')} ${L}</span></div>
    </div>
    ${prs.length? '<div class="sm-prs">'+prs.map(n=>'<span>'+t(n)+' · '+state.pb[n].w+' kg</span>').join('')+'</div>':''}
    <p class="sm-line">${t(now.sets>=total ? 'Banked. Protein, water, bed by 23:00 — that is where this session actually gets built.' : (now.sets/total>0.7 ? 'Most of it done. Log what is missing or leave it — the next session matters more than this one.' : 'Short session logged. It still counts. Back on schedule next time.'))}</p>
    ${(()=>{ const v=sessionReview(r,ex); return v?reviewHTML(v,ex):'<p class="rv-empty">'+t('Start the session clock and tick each set as you finish it. Your first review appears here.')+'</p>'; })()}
    <button class="pl-go done" id="smDone">${t('Done')}</button>
  </div>`;
  sh.hidden=false; document.body.classList.add('summary-open');
  $('smDone').onclick=()=>{ sh.hidden=true; document.body.classList.remove('summary-open'); renderAll(); };
  buzz([40,80,40]); tone(784,0,0.2,0.14); tone(1046,0.18,0.35,0.14);
}

/* --- big start button on the Today tab --- */
function renderStartCta(){
  let c=$('startCta');
  const hero=$('hero'); if(!hero) return;
  if(!c){ c=document.createElement('button'); c.id='startCta'; c.className='start-cta'; hero.after(c); }
  const r=rec(ymd(sel)), s=sessionFor(sel), isTrain=s.key!=='rest';
  const g=r.gym||{}, running=!!(g.start&&!g.end), ex=sessionExercises();
  const done=Object.values(r.sets||{}).reduce((a,v)=>a+v.filter(Boolean).length,0), total=ex.reduce((a,x)=>a+x.s,0);
  if(!isTrain || (g.end && done>=total)){ c.hidden=true; paintMusic(); return; }
  c.hidden=false;
  c.textContent = t(running ? 'Continue workout' : (done>0 ? 'Resume workout' : 'Start workout'));
  c.onclick=()=>{ if(!running && !g.end) gymStart(ymd(sel)); openPlayer(); };
  paintMusic();
}

/* --- muscle heatmap (Plan tab) --- */
const HEAT_TARGET={chest:9,back:12,shoulders:9,arms:9,quads:12,post:9,calves:9,core:12};
function renderHeat(){
  const host=$('heat'); if(!host) return;
  const A=analytics();
  const lvl=g=>{ const t=HEAT_TARGET[g]||9, d=(A[g]&&A[g].done)||0; return Math.min(1,d/t); };
  /* every region shows its own colour even untrained, so the map is readable; it brightens with sets */
  const col=(v,g)=> `color-mix(in srgb, ${MCOL[g]} ${Math.round(22+v*78)}%, var(--panel))`;
  const F=(id,g)=>`fill="${col(lvl(g),g)}" data-g="${g}"`;
  host.innerHTML=`
   <div class="heat-wrap">
    ${anatFigure('front',g=>col(lvl(g),g),'Front')}
    ${anatFigure('back',g=>col(lvl(g),g),'Back')}
   </div>
   <div class="heat-key">${Object.keys(HEAT_TARGET).map(g=>`<span><i style="background:${MCOL[g]};opacity:${0.35+lvl(g)*0.65}"></i>${t(GROUPS[g])} ${(A[g]&&A[g].done)||0}/${HEAT_TARGET[g]}</span>`).join('')}</div>
   <p class="hint">${t('Each group has its own colour. It brightens with sets this week against a weekly target — anything still dim on Sunday is what next week should hit first.')}</p>`;
  host.querySelectorAll('[data-g]').forEach(el=>{ el.onclick=()=>toast(t(GROUPS[el.dataset.g])+': '+((A[el.dataset.g]&&A[el.dataset.g].done)||0)+' '+t('of')+' '+HEAT_TARGET[el.dataset.g]+' '+t('sets this week')); });
}

/* --- milestones (Plan tab) --- */
function milestoneState(){
  const days=Object.values(state.d||{});
  const lifted=Object.keys(state.d||{}).filter(k=>Object.values(state.d[k].sets||{}).some(v=>v.some(Boolean))).sort();
  const sessions=lifted.length, tI=dayIndex(new Date());
  const wk=(()=>{ /* any ISO week with 3 lifting days */
    const m={}; lifted.forEach(k=>{ const d=new Date(k+'T12:00:00'); const [mon]=weekBounds(d); m[ymd(mon)]=(m[ymd(mon)]||0)+1; });
    return Object.values(m).some(n=>n>=3); })();
  const pbs=Object.keys(state.pb||{}).filter(n=>(state.hist[n]||[]).length>=2).length;
  const deloadDone=lifted.some(k=>isDeload(dayIndex(new Date(k+'T12:00:00'))));
  const weighIns=Object.keys(state.w||{}).length;
  return [
    {id:'first', t:'First session', on:sessions>=1},
    {id:'week3', t:'Three in a week', on:wk},
    {id:'ten', t:'10 sessions', on:sessions>=10},
    {id:'pb', t:'First new best', on:pbs>=1},
    {id:'streak7', t:'7-day streak', on:streakDays()>=7},
    {id:'weigh10', t:'10 weigh-ins', on:weighIns>=10},
    {id:'half', t:'Halfway', on:tI>=44 && sessions>=12},
    {id:'deload', t:'Deload honoured', on:deloadDone},
    {id:'thirty', t:'30 sessions', on:sessions>=30},
    {id:'ninety', t:'90 days done', on:tI>=DAYS-1 && sessions>=30}
  ];
}
function renderMilestones(){
  const host=$('milestones'); if(!host) return;
  const ms=milestoneState(), got=ms.filter(m=>m.on).length;
  host.innerHTML=`<div class="ms-head"><span>${got} ${t('of')} ${ms.length}</span></div><div class="ms-grid">`+
    ms.map(m=>`<span class="ms${m.on?' on':''}">${t(m.t)}</span>`).join('')+`</div>`;
}


/* ===================== physique ladder =====================
   A schematic, not a photo: shoulders widen, waist narrows, abs and chest
   lines appear as body fat drops. Each stage is pinned to the sessions and
   the date your own weigh-in trend says it arrives. */
const STAGES=[
  {bf:14.8, t:'Now',        see:'Flat midsection. Shoulders and arms read as one line.'},
  {bf:13,   t:'Top abs',    see:'Upper two abs show in good light. Shoulders start to cap.'},
  {bf:12,   t:'Four-pack',  see:'Waist clearly narrower than the shoulders. Chest line separates.'},
  {bf:11,   t:'Six-pack',   see:'Full set in good light. Arms look bigger without growing — the fat over them is gone.'},
  {bf:10,   t:'Visible',    see:'Six-pack standing relaxed. Obliques. This is the goal.'},
  {bf:9,    t:'Defined',    see:'Cut at rest, serratus showing. Past the goal — hold it, do not chase it.'}
];
const STAGES_F=[
  {bf:26, t:'Now',        see:'Soft midsection. The shape is there, the lines are not yet.'},
  {bf:24, t:'Tighter',    see:'Waist pulls in. Shoulders and glutes start to show shape.'},
  {bf:22, t:'Ab outline', see:'Upper ab lines in good light. Legs look firmer.'},
  {bf:21, t:'Lines',      see:'Clear ab lines when tensed. Glutes sit higher and rounder.'},
  {bf:20, t:'Visible',    see:'Abs visible standing relaxed. This is the goal.'},
  {bf:19, t:'Defined',    see:'Lean and defined at rest. Past the goal. Hold it, do not go lower.'}
];
const stages = ()=> isF() ? STAGES_F : STAGES;
let stageSel=null, stageSex=null;
/* ===================== anatomy: one human figure, three uses =====================
   A tall (8-head) front and back figure drawn as the LEFT half only and mirrored.
   Regions are keyed by muscle group so the same drawing serves the physique ladder
   (Body), the weekly heatmap (Plan) and the small muscle marker beside each exercise.
   w = half waist width, h = half hip width: only the ladder changes them. */
function anatHalf(w,h){
  const W=60-w, H=60-h;
  return {
    arm:`M41 38.5 C34 37 27 41 25.5 49 C24 56 22.5 64 22.5 71 C22.5 77 23.5 81 24 85 C21 92 20 100 21.5 108 C22 112 22.5 115 23 118 C21 122 20.5 128 22 133 C24 136 27 135 28 131 C28.5 126 28.5 122 28.5 118 C31 108 32.5 98 32.5 88 C34 80 35.5 70 36.5 62 C37 54 38 46 41 38.5 Z`,
    torso:`M60 31 L55 31 C54 34 50 36 44 38 L41 39 L38 44 C36 52 36 58 37 62 C35.5 72 ${W-1} 88 ${W} 100 C${W-0.5} 108 ${H} 112 ${H} 120 C${H-1.5} 136 ${H+1} 158 ${H+4} 174 C${H+2.5} 186 ${H+2} 198 ${H+5} 212 L45 230 L41 238 C41 241.5 50 241.5 51 238 L50.5 230 C53 214 54 196 52 180 C54 160 57 140 58.5 128 L60 127 Z`,
    front:{
      shoulders:[`M41 38.8 C34 37.5 27.5 41.5 26 49 C25.6 51.5 25.3 53.5 25 55.5 C29 57 33 54.5 35.5 50 C37.5 46.5 39 42.5 41 38.8 Z`],
      chest:[`M59 41.5 L43 40.5 C40 44 37.5 50 37.8 57 C42 62 52 62.5 59 60 Z`],
      arms:[`M24.8 57.5 C22.8 64 22.6 72 24 80 L31.5 81.5 C33.5 74 35 66 35.8 59 C32.5 60 28 59.5 24.8 57.5 Z`,
            `M24 86.5 C21 93 20.4 102 22 110 L23.2 117 L28.3 117 C30.5 108 32 98 32.2 89 Z`],
      core:[`M52.5 63.5 L58.8 62.5 L58.8 70.5 L52 71 Z`,`M52 73 L58.8 72.5 L58.8 80.5 L51.8 81 Z`,`M51.8 83 L58.8 82.5 L58.8 91 L52 91.5 Z`,
            `M52 93.5 L58.8 93 L58.8 114 C56 110 53.5 103 52 93.5 Z`,
            `M50 64 C46 70 ${W+1.5} 86 ${W+1.5} 99 C${W+2} 105 46 110 50.5 112 C50 100 49.5 80 50 64 Z`],
      quads:[`M${H+1} 122 C${H-0.5} 138 ${H+1.5} 158 ${H+5} 172 L47 173 C48.5 158 48 140 46.5 124 Z`,
             `M48.5 126 L57.5 130 C57 146 55.5 160 52.5 173 L49 173 C50.5 158 50.5 142 48.5 126 Z`],
      calves:[`M41 182 C39 192 39.5 204 43 220 L46.5 220 C45.8 206 46 192 45 182 Z`,`M47.5 182 C51.5 190 52.5 204 50 220 L48.2 220 C48.6 206 48.4 192 47.5 182 Z`]
    },
    back:{
      back:[`M60 31.5 L55 31.5 C53 34.5 49 36.5 43.5 38.3 L52 46 L60 62 Z`,
            `M51 48 L38.5 56 C37 64 37 74 ${W+1} 96 L60 100 L60 66 Z`,
            `M60 101.5 L${W+1.5} 98 L${W+1.5} 104 L60 106.5 Z`],
      shoulders:[`M41 38.8 C34 37.5 27.5 41.5 26 49 C25.6 51.5 25.3 53.5 25 55.5 C29 57 33 54.5 35.5 50 C37.5 46.5 39 42.5 41 38.8 Z`],
      arms:[`M24.8 57.5 C22.8 64 22.6 72 24 80 L31.5 81.5 C33.5 74 35 66 35.8 59 C32.5 60 28 59.5 24.8 57.5 Z`,
            `M24 86.5 C21 93 20.4 102 22 110 L23.2 117 L28.3 117 C30.5 108 32 98 32.2 89 Z`],
      post:[`M60 108 L${H+4} 106 C${H-0.5} 111 ${H-0.5} 124 ${H+3} 130 C47 134.5 55 133 60 128.5 Z`,
            `M${H+1} 133 C${H-0.5} 146 ${H+1.5} 160 ${H+5} 172 L51.5 173 C54 160 56 146 58 132 C51 136.5 44 136 ${H+1} 133 Z`],
      calves:[`M40.5 180 C37.5 190 38.5 203 43.5 214 L48.5 214 C53 204 53.5 190 51.5 180 Z`]
    }
  };
}
const ANAT=anatHalf(20,23);
const MIRROR='transform="translate(120,0) scale(-1,1)"';
const BACK_GROUPS={back:1,post:1,calves:1};
/* full figure for the heatmap: every region filled by fillFor(group), tappable */
function anatFigure(view,fillFor,label){
  const R=ANAT[view];
  const half=`<path class="an-sk" d="${ANAT.arm}"/><path class="an-sk" d="${ANAT.torso}"/>`+
    Object.keys(R).map(g=>R[g].map(d=>`<path d="${d}" fill="${fillFor(g)}" data-g="${g}"/>`).join('')).join('');
  return `<svg viewBox="12 0 96 244" class="body" aria-label="${label}"><ellipse class="an-sk" cx="60" cy="17" rx="9" ry="11.5"/><g>${half}</g><g ${MIRROR}>${half}</g></svg>`;
}
/* small marker beside a muscle name: the body in grey, that group in its own colour */
function muscleFig(g,cls){
  if(!MCOL[g]||g==='cond') return '<i class="mdot"></i>';
  const view=BACK_GROUPS[g]?'back':'front', R=ANAT[view][g]||[];
  const half=`<path d="${ANAT.arm}"/><path d="${ANAT.torso}"/>`, hot=R.map(d=>`<path d="${d}"/>`).join('');
  return `<svg viewBox="16 2 88 242" class="mfig ${cls||''}" aria-hidden="true"><g class="mf-b"><ellipse cx="60" cy="17" rx="9" ry="11.5"/>${half}<g ${MIRROR}>${half}</g></g><g class="mf-h">${hot}<g ${MIRROR}>${hot}</g></g></svg>`;
}
function silhouette(f){
  /* f 0..1 across the ladder. Lean mass holds, so the frame barely changes:
     the waist and hips tighten and each muscle group separates in the order
     it really does — delts and arms first, upper abs, then the full set,
     obliques and serratus last. */
  const m=(a,b)=>a+(b-a)*f, on=(t0,t1)=>Math.max(0,Math.min(1,(f-t0)/(t1-t0)));
  const A=anatHalf(m(25.5,19.6), m(24.2,22.6)), F=A.front;
  const reg=(d,o)=>`<path class="mu" d="${d}" style="fill-opacity:${(0.05+o*0.17).toFixed(3)};stroke-opacity:${(0.12+o*0.78).toFixed(3)}"/>`;
  const oAbs=[on(0,0.3),on(0.12,0.5),on(0.3,0.7),on(0.45,0.85)], oObl=on(0.55,0.95);
  const half=`<path class="sk" d="${A.arm}"/><path class="sk" d="${A.torso}"/>`+
    reg(F.shoulders[0],0.45+on(0,0.6)*0.55)+reg(F.chest[0],0.3+on(0.1,0.55)*0.7)+
    reg(F.arms[0],0.4+on(0,0.7)*0.6)+reg(F.arms[1],0.3+on(0.2,0.8)*0.7)+
    F.core.slice(0,4).map((d,x)=>reg(d,oAbs[x])).join('')+reg(F.core[4],oObl)+
    reg(F.quads[0],0.3+on(0.3,0.8)*0.7)+reg(F.quads[1],0.25+on(0.4,0.9)*0.75)+
    reg(F.calves[0],0.3+on(0.3,0.9)*0.6)+reg(F.calves[1],0.3+on(0.3,0.9)*0.6)+
    `<path class="ln" d="M38.5 64 L44 67 M39 69.5 L44.5 72.5 M40 75 L45 78" style="stroke-opacity:${(on(0.7,1)*0.8).toFixed(3)}"/>`+
    `<path class="ln" d="M44 104 C47 112 52 119 58 124" style="stroke-opacity:${(on(0.5,0.9)*0.7).toFixed(3)}"/>`+
    '';
  return `<svg viewBox="12 0 96 244" class="phys" aria-hidden="true">
    <ellipse class="sk" cx="60" cy="17" rx="9" ry="11.5"/>
    <g>${half}</g><g ${MIRROR}>${half}</g>
    <path class="ln" d="M60 42 L60 116" style="stroke-opacity:${(0.15+on(0,0.5)*0.6).toFixed(3)}"/></svg>`;
}
function renderPhysique(){
  const host=$('physique'); if(!host) return;
  const c=latestComp(), pj=projection();
  const sessionsDone=Object.keys(state.d||{}).filter(k=>Object.values(state.d[k].sets||{}).some(v=>v.some(Boolean))).length;
  /* which stage are you at now? the first whose bf you have reached */
  let cur=0;
  const SG=stages(); if(stageSex!==isF()){ stageSex=isF(); stageSel=null; }
  if(c){ SG[0].bf=Math.round(c.bf*10)/10; SG.forEach((s,i)=>{ if(c.bf<=s.bf) cur=i; }); }
  if(stageSel===null) stageSel=cur;
  const i=Math.max(0,Math.min(SG.length-1,stageSel));
  const st=SG[i], f=i/(SG.length-1);
  /* sessions + date for this stage from the live projection */
  let when='', sess='', togo='';
  if(pj && i>0){
    const m=pj.out.find(x=>x.bf===st.bf);
    if(m){ if(m.hit){ when='reached'; } else { when=m.when.toLocaleDateString(LOCALE(),{day:'numeric',month:'short'}); sess='~'+(sessionsDone+Math.round(m.weeks*3))+' '+t('sessions'); togo=m.lose.toFixed(1)+' '+t('kg of fat to go'); } }
  }
  $('m11').textContent = c ? (cur===0?t('you are at the start'):t('you are at stage')+' '+(cur+1)+' '+t('of')+' '+SG.length) : t('needs a reading');
  host.innerHTML=`
    <div class="ph-wrap">
      <div class="ph-fig">${silhouette(f)}</div>
      <div class="ph-txt">
        <div class="ph-stage"><span class="disp">${t(st.t)}</span><span class="ph-bf">${st.bf}% ${t('body fat')}</span></div>
        <p class="ph-see">${t(st.see)}</p>
        <div class="ph-meta">${i===cur? '<span class="ph-here">'+t('You are here')+'</span>' : (when==='reached'? '<span class="ph-here">'+t('Reached')+'</span>' : (when? '<span><b>'+when+'</b> '+t('at your current rate')+'</span><span>'+sess+'</span><span>'+togo+'</span>' : ''))}</div>
      </div>
    </div>
    <input type="range" id="phRange" min="0" max="${SG.length-1}" step="1" value="${i}" aria-label="Stage">
    <div class="ph-steps">${SG.map((s,x)=>`<button class="ph-step${x===i?' on':''}${x<=cur?' got':''}" data-i="${x}"><b>${s.bf}%</b><span>${t(s.t)}</span></button>`).join('')}</div>
    <p class="hint">${t('A schematic of how the shape changes as fat comes off while lean mass holds — not a photo of you. Dates come from your weigh-in trend and move as you do.')}</p>`;
  const paintStage=(x)=>{ stageSel=x; renderPhysique(); };
  $('phRange').oninput=e=>paintStage(+e.target.value);
  host.querySelectorAll('.ph-step').forEach(b=>{ b.onclick=()=>paintStage(+b.dataset.i); });
}


/* ===================== exercise library ===================== */
let libOpen={};
function renderLibrary(){
  const host=$('library'); if(!host || host.dataset.built) return;   /* static content — build once */
  host.dataset.built='1';
  const ex=allExercises().filter(e=>e.g!=='cond');
  const byG={}; ex.forEach(e=>{ (byG[e.g]=byG[e.g]||[]).push(e); });
  host.innerHTML='';
  Object.keys(GROUPS).filter(g=>byG[g]).forEach(g=>{
    const h=document.createElement('button'); h.type='button'; h.className='lib-g'; h.style.setProperty('--mg',MCOL[g]);
    h.innerHTML=`<i class="mdot"></i>${t(GROUPS[g])}<span>${byG[g].length}</span><i class="chev" aria-hidden="true"></i>`;
    h.setAttribute('aria-expanded','false');
    const set=document.createElement('div'); set.className='lib-set'; set.hidden=true;
    h.onclick=()=>{ set.hidden=!set.hidden; h.setAttribute('aria-expanded',String(!set.hidden)); };
    host.appendChild(h); host.appendChild(set);
    byG[g].forEach(e=>{
      const k=pictoKey(e.n), build=BUILDS[k]||'';
      const sess=[PUSH,PULL,LEGS].filter(s=>s.ex.some(x=>x.n===e.n)).map(s=>SESSION_LABEL(s.key));
      const el=document.createElement('div'); el.className='row lib'+(libOpen[e.n]?'':' shut'); el.style.setProperty('--mg',MCOL[e.g]);
      el.innerHTML=`<button class="exhead" aria-expanded="${!!libOpen[e.n]}">${picto(e.n,'row')}
          <span class="hd"><span class="t">${t(e.n)}</span><span class="s">${e.m.map(t).join(' · ')}${sess.length?' · '+sess.join(', '):''}</span></span>
          <span class="chev" aria-hidden="true"></span></button>
        <span class="exbody">${videoUrl(e.n)?`<video class="lib-photo" src="${videoUrl(e.n)}" poster="${photoUrl(e.n)}" muted loop playsinline preload="none" controls></video>`:photoUrl(e.n)?`<img class="lib-photo" loading="lazy" src="${photoUrl(e.n)}" alt="${t(e.n)}" onerror="this.remove()">`:''}<div class="lib-build">${t(build)}</div><div class="cue">${t(e.c)}</div></span>`;
      el.querySelector('.exhead').onclick=()=>{ libOpen[e.n]=!libOpen[e.n]; el.classList.toggle('shut',!libOpen[e.n]); el.querySelector('.exhead').setAttribute('aria-expanded',String(!!libOpen[e.n])); };
      set.appendChild(el);
    });
  });
}

/* ===================== scroll neon =====================
   A thin rail on the right edge that lights up while the page moves and throws a few sparks
   from the glowing marker. Decoration only: no pointer events, off with reduced motion. */
(function scrollNeon(){
  try{
    if(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rail=document.createElement('div'); rail.id='neonRail'; rail.setAttribute('aria-hidden','true');
    rail.innerHTML='<i></i>'; document.body.appendChild(rail);
    const dot=rail.firstChild; let offT=null, lastSpark=0, lastY=window.scrollY||0;
    window.addEventListener('scroll',()=>{
      const y=window.scrollY||0, max=Math.max(1,document.documentElement.scrollHeight-window.innerHeight);
      const h=rail.clientHeight||window.innerHeight, pos=Math.min(1,Math.max(0,y/max))*(h-44);
      dot.style.transform='translateY('+pos+'px)';
      rail.classList.add('lit'); clearTimeout(offT); offT=setTimeout(()=>rail.classList.remove('lit'),450);
      const now=Date.now();
      if(now-lastSpark>70 && Math.abs(y-lastY)>6 && rail.childElementCount<14){
        lastSpark=now;
        const sp=document.createElement('b'), down=y>lastY;
        sp.style.top=(pos+22)+'px';
        sp.style.setProperty('--dx',(-(8+Math.random()*26))+'px');
        sp.style.setProperty('--dy',((down?-1:1)*(10+Math.random()*34))+'px');
        rail.appendChild(sp); setTimeout(()=>sp.remove(),620);
      }
      lastY=y;
    },{passive:true});
  }catch(e){}
})();
