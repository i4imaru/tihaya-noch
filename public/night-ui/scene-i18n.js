/* Quiet Night • shared 3D captions. Text and accessibility labels only.
   Controls keep their event handlers, SVGs, image sources and numeric values. */
(()=>{
'use strict'
const langs=['en','uk','de','fr','es','pt','zh','ja','ko']
const requested=new URLSearchParams(location.search).get('lang')||document.documentElement.lang
const lang=requested.toLowerCase().split('-')[0],i=langs.indexOf(lang)
if(i<0)return
document.documentElement.lang=lang
const dictionary={
"Тихая ночь":["Quiet Night","Тиха ніч","Stille Nacht","Nuit paisible","Noche tranquila","Noite tranquila","静夜","静かな夜","고요한 밤"],
"Полный экран":["Fullscreen","На весь екран","Vollbild","Plein écran","Pantalla completa","Tela cheia","全屏","全画面","전체 화면"],
"Дождь":["Rain","Дощ","Regen","Pluie","Lluvia","Chuva","雨","雨","비"],
"Таймер сна":["Sleep timer","Таймер сну","Einschlaf-Timer","Minuterie de sommeil","Temporizador de sueño","Timer de sono","睡眠定时","スリープタイマー","수면 타이머"],
"Закрыть":["Close","Закрити","Schließen","Fermer","Cerrar","Fechar","关闭","閉じる","닫기"],
"Остановить таймер":["Turn off timer","Вимкнути таймер","Timer ausschalten","Arrêter la minuterie","Apagar el temporizador","Desligar o timer","关闭定时","タイマーを止める","타이머 끄기"],
"Вдох":["Breathe in","Вдих","Einatmen","Inspirez","Inhala","Inspire","吸气","吸って","들이쉬기"],
"Вернуться в комнату":["Back to the room","Повернутися до кімнати","Zurück ins Zimmer","Retour à la pièce","Volver a la habitación","Voltar ao quarto","回到房间","部屋に戻る","방으로 돌아가기"],
"Комнаты":["Rooms","Кімнати","Zimmer","Pièces","Habitaciones","Quartos","房间","部屋","방"],
"Дождь выключен":["Rain off","Дощ вимкнено","Regen aus","Pluie coupée","Lluvia apagada","Chuva desligada","雨已关闭","雨をオフ","비 끄기"],
"Звуки комнаты включены":["Sound on","Звук увімкнено","Ton an","Son activé","Sonido activado","Som ligado","声音已打开","音をオンにしました","소리를 켰어요"],
"Звуки комнаты выключены":["Sound off","Звук вимкнено","Ton aus","Son coupé","Sonido desactivado","Som desligado","声音已关闭","音をオフにしました","소리를 껐어요"],
"Таймер остановлен":["Timer off","Таймер вимкнено","Timer ausgeschaltet","Minuterie arrêtée","Temporizador apagado","Timer desligado","定时已关闭","タイマーを止めました","타이머를 껐어요"],
"Выдох":["Breathe out","Видих","Ausatmen","Expirez","Exhala","Expire","呼气","吐いて","내쉬기"],
"Комнаты на сайте":["Rooms","Кімнати","Zimmer","Pièces","Habitaciones","Quartos","房间","部屋","방"],
"Фурин":["Wind chime","Фурін","Furin-Windspiel","Carillon furin","Campanilla de viento","Sino furin","风铃","風鈴","풍경"],
"{n} мин":["{n} min","{n} хв","{n} Min.","{n} min","{n} min","{n} min","{n}分钟","{n}分","{n}분"],
"Комната. Поверни камеру перетаскиванием. Для выбора ракурса нажми одну из цифровых клавиш.":["Drag to look around. Press a number key to change views.","Потягни, щоб озирнутися. Цифрами змінюй ракурс.","Ziehe zum Umsehen. Mit den Zifferntasten wechselst du die Ansicht.","Faites glisser pour regarder autour de vous. Les chiffres changent la vue.","Arrastra para mirar alrededor. Usa los números para cambiar de vista.","Arraste para olhar ao redor. Use as teclas numéricas para mudar de vista.","拖动环顾四周，按数字键切换视角。","ドラッグで見回し、数字キーで視点を切り替えます。","드래그로 둘러보고 숫자 키로 시점을 바꾸세요."],
"Оригинал":["Original","Оригінал","Original","Original","Original","Original","原版","オリジナル","원본"],
"Ракурсы":["Views","Ракурси","Ansichten","Vues","Vistas","Vistas","视角","視点","시점"],
"Свет и звук":["Light and sound","Світло й звук","Licht und Ton","Lumière et son","Luz y sonido","Luz e som","灯光与声音","明るさと音","빛과 소리"],
"Музыка":["Music","Музика","Musik","Musique","Música","Música","音乐","音楽","음악"],
"В комнате":["Room controls","Керування кімнатою","Raumsteuerung","Commandes de la pièce","Controles de la habitación","Controles do ambiente","房间控制","部屋の操作","방 설정"],
"Дыхание":["Breathe","Дихання","Atmen","Respirer","Respirar","Respirar","呼吸","呼吸","호흡"],
"Фон":["Sound","Фон","Ton","Son","Sonido","Som","声音","環境音","소리"],
"Яркость":["Brightness","Яскравість","Helligkeit","Luminosité","Brillo","Brilho","亮度","明るさ","밝기"],
"Звуки комнаты":["Room sounds","Звуки кімнати","Raumklang","Sons ambiants","Sonido ambiente","Som ambiente","环境音","環境音","주변 소리"],
"Комната":["Ambience","Кімната","Raum","Ambiance","Ambiente","Ambiente","环境音","環境音","주변 소리"],
"Громкость комнаты":["Room volume","Гучність кімнати","Raumlautstärke","Volume ambiant","Volumen ambiente","Volume do ambiente","环境音量","環境音の音量","주변 소리 크기"],
"Громкость музыки":["Music volume","Гучність музики","Musiklautstärke","Volume de la musique","Volumen de la música","Volume da música","音乐音量","音楽の音量","음악 소리 크기"],
"Свечение и частицы":["Glow and particles","Сяйво та частинки","Leuchten und Partikel","Lueurs et particules","Brillo y partículas","Brilho e partículas","辉光与粒子","光のにじみと粒子","빛 번짐과 입자"],
"Выкл.":["Off","Вимк.","Aus","Non","No","Não","关闭","オフ","끄기"],
"Мягко":["Soft","М’яко","Sanft","Doux","Suave","Suave","柔和","弱","약하게"],
"Полностью":["Full","Повністю","Stark","Fort","Alto","Forte","全开","強","강하게"],
"Наклон телефона":["Phone tilt","Нахил телефона","Neigungssensor","Inclinaison du téléphone","Inclinación del móvil","Inclinação do celular","倾斜手机","端末の傾き","휴대폰 기울이기"],
"Меньше движения":["Reduce motion","Менше руху","Weniger Bewegung","Réduire les animations","Reducir movimiento","Reduzir movimento","减少动态效果","動きを減らす","동작 줄이기"],
"Экономия энергии":["Save energy","Економія енергії","Energie sparen","Économiser la batterie","Ahorrar energía","Economizar energia","省电模式","省電力","절전 모드"],
"Всегда показывать кнопки":["Keep controls visible","Завжди показувати кнопки","Tasten immer anzeigen","Toujours afficher les commandes","Mostrar siempre los controles","Sempre mostrar controles","始终显示按钮","操作ボタンを常に表示","버튼 항상 표시"],
"Погасить экран":["Turn screen black","Затемнити екран","Bildschirm abdunkeln","Écran noir","Oscurecer pantalla","Escurecer a tela","黑屏","画面を暗くする","화면 어둡게 하기"],
"Коснись экрана, чтобы вернуться. Звук продолжится до конца таймера или пока ты его не выключишь.":["Tap to return. Audio continues until the timer ends or you turn it off.","Торкнися екрана, щоб повернутися. Звук триватиме до кінця таймера або доки ти його не вимкнеш.","Tippe zum Zurückkehren. Der Ton bleibt an, bis der Timer endet oder du ihn ausschaltest.","Touchez pour revenir. Le son reste actif jusqu’à la fin du minuteur ou jusqu’à ce que vous le coupiez.","Toca para volver. El sonido sigue hasta que termine el temporizador o lo apagues.","Toque para voltar. O som continua até o fim do temporizador ou até você desligá-lo.","轻点返回。声音将持续至计时结束或手动关闭。","タップで戻ります。音はタイマーが切れるか手動で止めるまで続きます。","탭하면 돌아옵니다. 타이머가 끝나거나 직접 끌 때까지 소리가 계속됩니다."],
"Выбери время в минутах. Свет и звук плавно угаснут перед сном.":["Choose a time in minutes. Light and sound will fade gently.","Вибери час у хвилинах. Світло й звук поступово згаснуть.","Wähle die Dauer in Minuten. Licht und Ton klingen sanft aus.","Choisissez une durée en minutes. La lumière et le son diminueront doucement.","Elige los minutos. La luz y el sonido se atenuarán poco a poco.","Escolha o tempo em minutos. A luz e o som diminuirão aos poucos.","设置分钟数，灯光与声音将逐渐减弱。","分数を選んでください。光と音が徐々に弱まります。","분 단위로 시간을 선택하세요. 빛과 소리가 서서히 약해집니다."],
"Свой интервал":["Custom","Свій час","Eigene Zeit","Durée","Duración","Duração","自定义","時間指定","직접 설정"],
"мин":["min","хв","Min.","min","min","min","分钟","分","분"],
"Начать":["Start","Почати","Start","Démarrer","Iniciar","Iniciar","开始","開始","시작"],
"Дыши в удобном ритме":["Breathe at your own pace","Дихай у зручному ритмі","Atme in deinem Tempo","Respirez à votre rythme","Respira a tu ritmo","Respire no seu ritmo","按自己的节奏呼吸","自分のペースで呼吸しましょう","편한 속도로 호흡하세요"],
"Завершить":["Finish","Завершити","Beenden","Terminer","Terminar","Terminar","结束","終了","마치기"],
"Свет":["Light","Світло","Licht","Lampe","Luz","Luz","灯光","照明","조명"],
"Полный экран недоступен":["Full screen unavailable","Повний екран недоступний","Vollbild nicht verfügbar","Plein écran indisponible","Pantalla completa no disponible","Tela cheia indisponível","无法全屏显示","全画面表示が使えません","전체 화면을 사용할 수 없어요"],
"Выйти из полного экрана":["Exit full screen","Вийти з повного екрана","Vollbild verlassen","Quitter le plein écran","Salir de pantalla completa","Sair da tela cheia","退出全屏","全画面表示を終了","전체 화면 종료"],
"Не удалось воспроизвести звук. Попробуй ещё раз.":["Audio could not play. Try again.","Не вдалося відтворити звук. Спробуй ще раз.","Ton konnte nicht abgespielt werden. Versuche es erneut.","Lecture audio impossible. Réessayez.","No se pudo reproducir el audio. Inténtalo de nuevo.","Falha ao reproduzir o áudio. Tente novamente.","无法播放，请重试。","音を再生できません。もう一度お試しください。","소리를 재생할 수 없어요. 다시 시도하세요."],
"Выключить звуки комнаты":["Mute room sounds","Вимкнути звуки кімнати","Raumklang aus","Couper les sons ambiants","Silenciar el ambiente","Silenciar ambiente","关闭环境音","環境音を消す","주변 소리 끄기"],
"Включить звуки комнаты":["Enable room sounds","Увімкнути звуки кімнати","Raumklang an","Activer les sons ambiants","Activar sonido ambiente","Ativar som ambiente","开启环境音","環境音をつける","주변 소리 켜기"],
"На паузу":["Pause","Пауза","Pause","Pause","Pausa","Pausa","暂停","一時停止","일시 정지"],
"пауза":["Pause","Пауза","Pause","Pause","Pausa","Pausa","暂停","一時停止","일시 정지"],
"включить музыку":["Play music","Увімкнути музику","Musik abspielen","Lancer la musique","Reproducir música","Tocar música","播放音乐","音楽を再生","음악 재생"],
"Браузер не поддерживает звук":["Audio unsupported","Звук не підтримується","Ton nicht unterstützt","Audio non pris en charge","Audio no compatible","Áudio incompatível","不支持音频","音声非対応","오디오를 지원하지 않아요"],
"Осталось":["Time left","Залишилось","Verbleibend","Temps restant","Tiempo restante","Tempo restante","剩余","残り","남은 시간"],
"Свет и звук плавно угаснут.":["Light and sound will fade gently.","Світло й звук поступово згаснуть.","Licht und Ton klingen sanft aus.","La lumière et le son diminueront doucement.","La luz y el sonido se atenuarán poco a poco.","A luz e o som diminuirão aos poucos.","灯光与声音将逐渐减弱。","光と音が徐々に弱まります。","빛과 소리가 서서히 약해집니다."],
"Изменить":["Change","Змінити","Ändern","Modifier","Cambiar","Alterar","更改","変更","변경"],
"Для поворота камеры плавно наклони телефон.":["Tilt gently to look around.","Плавно нахили телефон, щоб озирнутися.","Zum Umsehen leicht neigen.","Inclinez doucement pour regarder autour de vous.","Inclina el móvil para mirar alrededor.","Incline para olhar ao redor.","轻轻倾斜手机即可环顾四周。","端末を傾けて見回します。","살짝 기울여 둘러보세요."],
"Датчик недоступен. Проведи пальцем.":["Sensor unavailable. Swipe to look around.","Датчик недоступний. Проведи пальцем.","Sensor nicht verfügbar. Wische zum Umsehen.","Capteur indisponible. Faites glisser le doigt.","Sensor no disponible. Desliza el dedo.","Sensor indisponível. Deslize o dedo.","传感器不可用，请滑动。","センサーを使えません。スワイプしてください。","센서를 사용할 수 없어요. 화면을 쓸어 보세요."],
"Погладить":["Pet the cat","Погладити","Streicheln","Caresser","Acariciar","Acariciar","摸摸猫","猫をなでる","쓰다듬기"],
"Без 3D · музыка, дыхание и таймер доступны":["No 3D. Music, breathing and timer are available.","Без 3D. Музика, дихання й таймер доступні.","Ohne 3D. Musik, Atmung und Timer bleiben verfügbar.","Sans 3D. Musique, respiration et minuteur disponibles.","Sin 3D. Música, respiración y temporizador disponibles.","Sem 3D. Música, respiração e temporizador disponíveis.","无 3D。音乐、呼吸与定时功能仍可用。","3Dなし。音楽、呼吸、タイマーは使えます。","3D 없이 음악, 호흡, 타이머를 이용할 수 있어요."],
"Пробел":["Space","Пробіл","Leertaste","Espace","Espacio","Espaço","空格","スペース","스페이스"],
"{n} с":["{n} s","{n} с","{n} s","{n} s","{n} s","{n} s","{n} 秒","{n} 秒","{n}초"],
"После заката":["After Sunset","Після заходу сонця","Nach Sonnenuntergang","Après le coucher du soleil","Tras el ocaso","Após o pôr do sol","日落之后","日暮れのあと","해가 진 뒤"],
"Пока светятся окна":["While the Windows Glow","Поки світяться вікна","Solange die Fenster leuchten","Tant que les fenêtres brillent","Mientras brillan las ventanas","Enquanto as janelas brilham","窗灯未熄","窓明かりが灯る間","창문이 빛나는 동안"],
"Лунная тропа":["Moonlit Path","Місячна стежка","Mondpfad","Sentier au clair de lune","Sendero de luna","Trilha ao luar","月下小径","月明かりの小道","달빛 오솔길"],
"Телевизор":["TV","ТБ","TV","Télé","TV","TV","电视","テレビ","TV"],
"ТВ":["TV","ТБ","TV","Télé","TV","TV","电视","テレビ","TV"],
"Зажигаем фонарь…":["Lighting the room…","Запалюємо світло…","Licht geht an…","La lumière s’allume…","Encendiendo la luz…","Acendendo a luz…","正在点灯…","明かりを灯しています…","불을 켜는 중…"],
"Зажигаем лампу…":["Lighting the room…","Запалюємо світло…","Licht geht an…","La lumière s’allume…","Encendiendo la luz…","Acendendo a luz…","正在点灯…","明かりを灯しています…","불을 켜는 중…"],
"Зажигаем торшер…":["Lighting the room…","Запалюємо світло…","Licht geht an…","La lumière s’allume…","Encendiendo la luz…","Acendendo a luz…","正在点灯…","明かりを灯しています…","불을 켜는 중…"],
"Зажигаем керосинку…":["Lighting the room…","Запалюємо світло…","Licht geht an…","La lumière s’allume…","Encendiendo la luz…","Acendendo a luz…","正在点灯…","明かりを灯しています…","불을 켜는 중…"],
"Вентилятор":["Fan","Вентилятор","Ventilator","Ventilateur","Ventilador","Ventilador","风扇","扇風機","선풍기"],
"Торшер":["Floor lamp","Торшер","Stehlampe","Lampadaire","Lámpara","Luminária","落地灯","フロア灯","스탠드"],
"Дверь":["Door","Двері","Tür","Porte","Puerta","Porta","门","ドア","문"],
"Ворота":["Gate","Ворота","Tor","Portail","Portón","Portão","大门","門","대문"],
"Качалка":["Rocker","Гойдалка","Schaukelstuhl","Fauteuil","Mecedora","Cadeira","摇椅","揺り椅子","흔들의자"],
"Дача":["The Dacha","Дача","Die Datscha","La datcha","La dacha","A dacha","达恰小屋","ダーチャ","다차"],
"Двор с топчаном":["Courtyard with a Day Bed","Двір із топчаном","Der Hof unter der Weinlaube","La cour sous la treille","Patio con tarima","O quintal sob a parreira","有木榻的院子","縁台のある中庭","평상이 있는 마당"],
"Японский дом":["Japanese House","Японський будинок","Das japanische Haus","La maison japonaise","Casa japonesa","A casa japonesa","日本的家","日本の家","일본의 집"],
"Веранда после дождя":["Veranda After the Rain","Веранда після дощу","Die Veranda nach dem Regen","La véranda après la pluie","Porche tras la lluvia","A varanda depois da chuva","雨后的檐廊","雨上がりのベランダ","비 갠 뒤의 베란다"],
"Сеульская квартира":["Seoul Apartment","Сеульська квартира","Die Wohnung in Seoul","L'appartement à Séoul","Departamento en Seúl","O apartamento em Seul","首尔山坡上的家","ソウルの坂の上の家","서울의 아파트"],
"Комната во дворе":["Courtyard Room","Кімната у дворі","Das Zimmer am Hof","La chambre sur cour","Cuarto junto al patio","O quarto do pátio","院子里的房间","中庭に面した部屋","마당 쪽 방"],
"Дом с патио":["House with a Patio","Будинок із патіо","Das Haus mit Patio","La maison au patio","Casa con patio","A casa do pátio","带庭院的老房子","パティオのある家","파티오가 있는 집"],
"Комната в пригороде":["Suburban Bedroom","Кімната в передмісті","Das Zimmer in der Vorstadt","La chambre de banlieue","Cuarto en los suburbios","O quarto no subúrbio","郊区的房间","郊外の部屋","교외의 방"],
"К чаю":["Tea","Чай","Tee","Thé","Té","Chá","茶","お茶","차"],
"У окна":["By the window","Біля вікна","Am Fenster","Près de la fenêtre","Junto a la ventana","Junto à janela","窗边","窓辺","창가"],
"Обратный путь":["Go back","Назад","Zurück","Retour","Volver","Voltar","返回","戻る","돌아가기"],
"Назад":["Go back","Назад","Zurück","Retour","Volver","Voltar","返回","戻る","돌아가기"],
"Коснуться воды":["Touch the water","Торкнутися води","Wasser berühren","Toucher l’eau","Tocar el agua","Tocar na água","触碰水面","水に触れる","물에 손대기"],
"Сравнить освещение · G":["Compare lighting · G","Порівняти світло · G","Licht vergleichen · G","Comparer la lumière · G","Comparar luces · G","Comparar a luz · G","对比光照 · G","照明を比較 · G","조명 비교 · G"],
"B · Отражённый свет":["B · Reflected light","B · Відбите світло","B · Reflexlicht","B · Lumière réfléchie","B · Luz reflejada","B · Luz refletida","B · 反射光","B · 反射光","B · 반사광"],
"Белый кот":["White cat","Білий кіт","Weiße Katze","Chat blanc","Gato blanco","Gato branco","白猫","白猫","하얀 고양이"],
"Лунный свет":["Moonlight","Місячне світло","Mondlicht","Clair de lune","Luz de luna","Luar","月光","月明かり","달빛"],
"Герань":["Geranium","Герань","Geranie","Géranium","Geranio","Gerânio","天竺葵","ゼラニウム","제라늄"],
"К книге":["The book","До книжки","Zum Buch","Vers le livre","Al libro","Ver o livro","书本","本へ","책으로"],
"Перед сном":["Before sleep","Перед сном","Vor dem Schlafen","Avant de dormir","Antes de dormir","Antes de dormir","睡前","眠る前に","잠들기 전"],
"Письменный стол":["Writing desk","Письмовий стіл","Schreibtisch","Bureau","Escritorio","Escrivaninha","书桌","書き机","책상"],
"Лампа":["Lamp","Лампа","Lampe","Lampe","Lámpara","Luminária","灯","ランプ","램프"],
"Светильник":["Lamp","Лампа","Lampe","Lampe","Lámpara","Luminária","灯","ランプ","램프"],
"К лампе":["Lamp","Лампа","Lampe","Lampe","Lámpara","Luminária","灯","ランプ","램프"],
"К полке":["To the shelf","До полиці","Zum Regal","Vers l’étagère","Al estante","Para a estante","置物架","棚へ","선반으로"],
"На полку":["To the shelf","До полиці","Zum Regal","Vers l’étagère","Al estante","Para a estante","置物架","棚へ","선반으로"],
"К столу":["To the table","До столу","Zum Tisch","Vers la table","A la mesa","À mesa","桌边","テーブルへ","테이블로"],
"Лунный двор":["Moonlit courtyard","Двір під місяцем","Hof im Mondlicht","Cour au clair de lune","Patio bajo la luna","Pátio ao luar","月下小院","月明かりの中庭","달빛 뜰"],
"Фонарь":["Lantern","Ліхтар","Laterne","Lanterne","Farol","Lanterna","灯笼","灯籠","등불"],
"Сад":["Garden","Сад","Garten","Jardin","Jardín","Jardim","花园","庭","정원"],
"К окну":["To the window","До вікна","Zum Fenster","Vers la fenêtre","A la ventana","À janela","走向窗边","窓辺へ","창가로"],
"К подоконнику":["To the window","До вікна","Zum Fenster","Vers la fenêtre","A la ventana","À janela","走向窗边","窓辺へ","창가로"],
"Теплица":["Greenhouse","Теплиця","Gewächshaus","Serre","Invernadero","Estufa","温室","温室","온실"],
"Абажур":["Lampshade","Абажур","Lampenschirm","Abat-jour","Pantalla de lámpara","Abajur","灯罩","ランプシェード","전등갓"],
"С порога":["From the doorway","З порога","Von der Tür aus","Depuis le seuil","Desde la puerta","Da entrada","从门口望去","戸口から","문간에서"],
"Гортензии":["Hydrangeas","Гортензії","Hortensien","Hortensias","Hortensias","Hortênsias","绣球花","あじさい","수국"],
"Из сада":["From the garden","Із саду","Vom Garten aus","Depuis le jardin","Desde el jardín","Do jardim","从花园望去","庭から","정원에서"],
"Вечерний ветер":["Evening breeze","Вечірній вітер","Abendbrise","Brise du soir","Brisa de la tarde","Brisa da noite","晚风","夕風","저녁 바람"],
"К воде":["To the water","До води","Ans Wasser","Au bord de l’eau","Hasta el agua","Até a água","水边","水辺へ","물가로"],
"Прогулка на балкон":["To the balcony","На балкон","Auf den Balkon","Sur le balcon","Al balcón","À varanda","去阳台","バルコニーへ","발코니로"],
"Из дома на балкон":["To the balcony","На балкон","Auf den Balkon","Sur le balcon","Al balcón","À varanda","去阳台","バルコニーへ","발코니로"],
"На балкон":["To the balcony","На балкон","Auf den Balkon","Sur le balcon","Al balcón","À varanda","去阳台","バルコニーへ","발코니로"],
"На пороге":["At the threshold","На порозі","An der Schwelle","Sur le seuil","En el umbral","Na soleira","门槛边","敷居で","문턱에서"],
"У порога":["At the threshold","На порозі","An der Schwelle","Sur le seuil","En el umbral","Na soleira","门槛边","敷居で","문턱에서"],
"Во двор":["To the courtyard","У двір","In den Hof","Vers la cour","Al patio","Ao pátio","到院子里","中庭へ","마당으로"],
"Прогулка во двор":["To the courtyard","У двір","In den Hof","Vers la cour","Al patio","Ao pátio","到院子里","中庭へ","마당으로"],
"Из дома во двор":["To the courtyard","У двір","In den Hof","Vers la cour","Al patio","Ao pátio","到院子里","中庭へ","마당으로"],
"Листать афиши и картины":["Browse posters and paintings","Переглянути афіші й картини","Plakate und Bilder ansehen","Voir les affiches et tableaux","Ver pósteres y cuadros","Ver cartazes e quadros","浏览海报和画作","ポスターと絵をめくる","포스터와 그림 보기"],
"Предыдущий лист":["Previous image","Попереднє зображення","Vorheriges Bild","Image précédente","Imagen anterior","Imagem anterior","上一张","前の絵","이전 그림"],
"Следующий лист":["Next image","Наступне зображення","Nächstes Bild","Image suivante","Imagen siguiente","Próxima imagem","下一张","次の絵","다음 그림"],
"На подоконнике":["Windowsill","Підвіконня","Fensterbank","Rebord de fenêtre","Alféizar","Peitoril","窗台","窓台","창턱"],
"Сервант":["Display cabinet","Сервант","Vitrine","Vitrine","Vitrina","Cristaleira","玻璃柜","飾り棚","장식장"],
"Рассмотреть сервант":["Display cabinet","Сервант","Vitrine","Vitrine","Vitrina","Cristaleira","玻璃柜","飾り棚","장식장"],
"Вечерний чай":["Evening tea","Вечірній чай","Abendtee","Thé du soir","Té de la tarde","Chá da noite","晚茶","宵のお茶","저녁 차"],
"На диване":["On the sofa","На дивані","Auf dem Sofa","Sur le canapé","En el sofá","No sofá","沙发上","ソファで","소파 위"],
"У торшера":["By the floor lamp","Біля торшера","An der Stehlampe","Près du lampadaire","Junto a la lámpara","Junto à luminária","落地灯旁","フロア灯のそば","스탠드 옆"],
"У телефона":["Telephone","Телефон","Telefon","Téléphone","Teléfono","Telefone","电话","電話機","전화기"],
"Рассмотреть телефон":["Telephone","Телефон","Telefon","Téléphone","Teléfono","Telefone","电话","電話機","전화기"],
"У магнитолы":["By the stereo","Біля магнітоли","An der Stereoanlage","Près du poste","Junto al estéreo","Junto ao rádio","收录机旁","ステレオのそば","오디오 옆"],
"Киноафиши":["Film posters","Кіноафіші","Filmplakate","Affiches de cinéma","Carteles de cine","Cartazes de cinema","电影海报","映画ポスター","영화 포스터"],
"Картины":["Paintings","Картини","Gemälde","Tableaux","Cuadros","Quadros","画作","絵画","그림"],
"У рамы":["Window frame","Біля рами","Fensterrahmen","Cadre de fenêtre","Marco de ventana","Moldura da janela","窗框","窓枠","창틀"],
"Клетчатый плед":["Plaid blanket","Картатий плед","Karodecke","Plaid à carreaux","Manta de cuadros","Manta xadrez","格纹毯","チェックの毛布","체크무늬 담요"],
"Кот у окна":["Cat by the window","Кіт біля вікна","Katze am Fenster","Chat à la fenêtre","Gato en la ventana","Gato à janela","窗边的猫","窓辺の猫","창가의 고양이"],
"У двери":["By the door","Біля дверей","An der Tür","Près de la porte","Junto a la puerta","Junto à porta","门边","ドアのそば","문 옆"],
"Луговая тропа":["Meadow path","Стежка на лузі","Wiesenweg","Sentier du pré","Sendero del prado","Trilha no campo","草地小径","草原の小道","풀밭 오솔길"],
"Поляна у пруда":["Clearing by the pond","Галявина біля ставка","Lichtung am Teich","Clairière de l’étang","Claro del estanque","Clareira junto ao lago","池畔空地","池のほとり","연못 옆 공터"],
"Терминатор":["Terminator","Термінатор","Terminator","Terminator","Terminator","O Exterminador do Futuro","终结者","ターミネーター","터미네이터"],
"Красный тигр":["Red Tiger","Червоний тигр","Roter Tiger","Tigre rouge","Tigre rojo","Tigre vermelho","赤虎","赤い虎","붉은 호랑이"],
"Последняя орбита":["The Last Orbit","Остання орбіта","Letzte Umlaufbahn","La dernière orbite","La última órbita","A última órbita","最后的轨道","最後の軌道","마지막 궤도"],
"Кино":["Kino","Кіно","Kino","Kino","Kino","Kino","电影乐队","キノー","키노"],
"Утро в сосновом лесу":["Morning in a Pine Forest","Ранок у сосновому лісі","Morgen im Kiefernwald","Matin dans une forêt de pins","Mañana en un pinar","Manhã em um pinheiral","松林的早晨","松林の朝","소나무 숲의 아침"],
"Девятый вал":["The Ninth Wave","Дев’ятий вал","Die neunte Welle","La Neuvième Vague","La novena ola","A nona onda","九级浪","第九の波","아홉 번째 파도"],
"На юг!":["Southbound!","На південь!","Nach Süden!","Vers le sud !","¡Al sur!","Rumo ao sul!","向南！","南へ！","남쪽으로!"],
"Шторы":["Curtains","Штори","Vorhänge","Rideaux","Cortinas","Cortinas","窗帘","カーテン","커튼"],
"Подойти к столику":["Side table","До столика","Beistelltisch","Guéridon","Mesita","Mesa lateral","小桌","小机","탁자"],
"В сад":["Into the garden","У сад","In den Garten","Vers le jardin","Al jardín","Ao jardim","去花园","庭へ","정원으로"],
"Чай с вареньем":["Tea and jam","Чай з варенням","Tee mit Marmelade","Thé et confiture","Té y mermelada","Chá com geleia","茶和果酱","ジャムとお茶","차와 잼"],
"Яблоня":["Apple tree","Яблуня","Apfelbaum","Pommier","Manzano","Macieira","苹果树","りんごの木","사과나무"],
"Открытая дверь":["Open door","Відчинені двері","Offene Tür","Porte ouverte","Puerta abierta","Porta aberta","敞开的门","開いた扉","열린 문"],
"Половик":["Woven rug","Доріжка","Webteppich","Tapis tissé","Alfombra tejida","Tapete tecido","编织地毯","織りものの敷物","직조 매트"],
"За книгой":["Reading","За книжкою","Beim Lesen","Lecture","Lectura","Leitura","读书时光","読書","독서"],
"Радио":["Radio","Радіо","Radio","Radio","Radio","Rádio","收音机","ラジオ","라디오"],
"У стола":["At the table","За столом","Am Tisch","À table","En la mesa","À mesa","桌前","テーブルで","식탁에서"],
"Вся веранда":["Whole veranda","Вся веранда","Ganze Veranda","Toute la véranda","Toda la terraza","Varanda inteira","整座游廊","ベランダ全景","베란다 전경"],
"Дом из сада":["House from the garden","Будинок із саду","Haus vom Garten aus","Maison vue du jardin","Casa desde el jardín","Casa vista do jardim","从花园看屋子","庭から見た家","정원에서 본 집"],
"В дом":["Back inside","У дім","Zurück ins Haus","Rentrer","Volver dentro","Voltar para dentro","回到屋里","部屋に戻る","집 안으로"],
"Со двора в дом":["Back inside","У дім","Zurück ins Haus","Rentrer","Volver dentro","Voltar para dentro","回到屋里","部屋に戻る","집 안으로"],
"Из патио в дом":["Back inside","У дім","Zurück ins Haus","Rentrer","Volver dentro","Voltar para dentro","回到屋里","部屋に戻る","집 안으로"],
"С балкона в дом":["Back inside","У дім","Zurück ins Haus","Rentrer","Volver dentro","Voltar para dentro","回到屋里","部屋に戻る","집 안으로"],
"Вдоль забора":["Along the fence","Вздовж паркану","Am Zaun entlang","Le long de la clôture","Junto a la valla","Ao longo da cerca","沿着篱笆","垣根沿い","울타리 옆"],
"Полевые цветы":["Wildflowers","Польові квіти","Wildblumen","Fleurs des champs","Flores silvestres","Flores do campo","野花","野の花","들꽃"],
"У тропинки":["By the path","Біля стежки","Am Weg","Près du sentier","Junto al sendero","Junto à trilha","小径旁","小道のそば","오솔길 옆"],
"Блик на стекле":["Reflection in glass","Полиск на склі","Reflex im Glas","Reflet sur la vitre","Reflejo en el cristal","Reflexo no vidro","玻璃映光","ガラスの反射","유리창 반사"],
"К синим воротам":["To the blue gate","До синіх воріт","Zum blauen Tor","Vers le portail bleu","Al portón azul","Ao portão azul","走向蓝色大门","青い門へ","파란 대문으로"],
"Чай в пиалах":["Tea bowls","Піали з чаєм","Teeschalen","Bols de thé","Cuencos de té","Tigelas de chá","茶碗","お茶の器","찻사발"],
"Сюзане":["Suzani","Сюзане","Susani","Suzani","Suzani","Suzani","苏扎尼刺绣","スザニ刺繍","수자니 자수"],
"Под лозой":["Under the vine","Під лозою","Unter der Rebe","Sous la vigne","Bajo la parra","Sob a videira","葡萄藤下","ぶどう棚の下","포도 덩굴 아래"],
"У арыка":["By the canal","Біля арика","Am Wasserlauf","Au bord du canal","Junto al canal","Junto ao canal","水渠边","水路のそば","수로 옆"],
"Синие ворота":["Blue gate","Сині ворота","Blaues Tor","Portail bleu","Portón azul","Portão azul","蓝色大门","青い門","파란 대문"],
"На топчане":["On the daybed","На тапчані","Auf dem Tagesbett","Sur le lit de repos","En el diván","No divã","榻上","寝台で","평상 위"],
"Лунная ночь":["Moonlit night","Місячна ніч","Mondnacht","Nuit de lune","Noche de luna","Noite de luar","月夜","月夜","달밤"],
"К каменному фонарю":["To the stone lantern","До кам’яного ліхтаря","Zur Steinlaterne","Vers la lanterne de pierre","Al farol de piedra","À lanterna de pedra","走向石灯笼","石灯籠へ","석등으로"],
"Чай на двоих":["Tea for two","Чай на двох","Tee für zwei","Thé pour deux","Té para dos","Chá para dois","两人茶席","二人のお茶","두 사람의 차"],
"Каменный фонарь":["Stone lantern","Кам’яний ліхтар","Steinlaterne","Lanterne de pierre","Farol de piedra","Lanterna de pedra","石灯笼","石灯籠","석등"],
"Горная тропа":["Mountain path","Гірська стежка","Bergpfad","Sentier de montagne","Sendero de montaña","Trilha de montanha","山间小路","山道","산길"],
"Бумажный светильник":["Paper lantern","Паперовий ліхтар","Papierlaterne","Lanterne en papier","Farol de papel","Lanterna de papel","纸灯笼","紙の明かり","종이등"],
"Сквозь бамбук":["Through bamboo","Крізь бамбук","Durch Bambus","À travers les bambous","Entre el bambú","Entre bambus","透过竹林","竹越しに","대나무 사이로"],
"За письмом":["Writing a letter","За листом","Beim Briefeschreiben","À l’écriture","Escribiendo una carta","Escrevendo uma carta","写信","手紙を書く","편지 쓰기"],
"Проигрыватель":["Record player","Програвач","Plattenspieler","Tourne-disque","Tocadiscos","Toca-discos","唱片机","レコードプレーヤー","턴테이블"],
"У пруда":["By the pond","Біля ставка","Am Teich","Au bord de l’étang","Junto al estanque","Junto ao lago","池塘边","池のそば","연못가"],
"Татами":["Tatami","Татамі","Tatami","Tatami","Tatami","Tatame","榻榻米","畳","다다미"],
"Кот на энгаве":["Cat on the engawa","Кіт на енґаві","Katze auf der Engawa","Chat sur l’engawa","Gato en el engawa","Gato no engawa","廊下的猫","縁側の猫","툇마루의 고양이"],
"Весь дом":["Whole house","Весь дім","Ganzes Haus","Toute la maison","Toda la casa","Casa inteira","房屋全景","家の全景","집 전경"],
"Ирисы у воды":["Waterside irises","Іриси біля води","Schwertlilien am Wasser","Iris au bord de l’eau","Lirios junto al agua","Íris à beira d’água","水边鸢尾","水辺のあやめ","물가의 붓꽃"],
"Лесной берег":["Wooded shore","Лісовий берег","Waldufer","Rive boisée","Orilla arbolada","Margem arborizada","林荫水岸","森の岸辺","숲이 있는 물가"],
"Японский клён":["Japanese maple","Японський клен","Japanischer Ahorn","Érable du Japon","Arce japonés","Bordo japonês","日本枫树","モミジ","일본단풍"],
"Под ветками":["Under the branches","Під гілками","Unter den Zweigen","Sous les branches","Bajo las ramas","Sob os galhos","树枝下","枝の下","나뭇가지 아래"],
"С берега":["From the shore","З берега","Vom Ufer","Depuis la rive","Desde la orilla","Da margem","从岸边望去","岸辺から","물가에서"],
"Тронуть фурин":["Touch the chime","Торкнутися фуріна","Windspiel berühren","Toucher le carillon","Tocar la campanilla","Tocar o sino","轻触风铃","風鈴に触れる","풍경 만지기"],
"Бамбуковая штора":["Bamboo blind","Бамбукова штора","Bambusrollo","Store en bambou","Persiana de bambú","Persiana de bambu","竹帘","竹すだれ","대나무 발"],
"Рассмотреть свиток":["Look at the scroll","Роздивитися сувій","Schriftrolle ansehen","Voir le rouleau","Ver el pergamino","Ver o pergaminho","查看卷轴","掛け軸を見る","두루마리 보기"],
"К колодцу":["To the well","До криниці","Zum Brunnen","Au puits","Al pozo","Ao poço","去井边","井戸へ","우물로"],
"Стакан чая":["Tea glass","Склянка чаю","Teeglas","Verre de thé","Vaso de té","Copo de chá","一杯茶","グラスの紅茶","차 한 잔"],
"Колодец":["Well","Криниця","Brunnen","Puits","Pozo","Poço","水井","井戸","우물"],
"Чарпай":["Charpai","Чарпай","Charpai","Charpoy","Charpai","Charpai","绳床","チャルパイ","차르파이"],
"Керосинка":["Oil lamp","Гасова лампа","Petroleumlampe","Lampe à pétrole","Lámpara de aceite","Lampião","煤油灯","石油ランプ","석유등"],
"У ступеней":["By the steps","Біля сходів","An der Treppe","Près des marches","Junto a los escalones","Junto aos degraus","台阶旁","階段のそば","계단 옆"],
"Холодный чай":["Iced tea","Холодний чай","Eistee","Thé glacé","Té frío","Chá gelado","冰茶","アイスティー","아이스티"],
"На балконе":["On the balcony","На балконі","Auf dem Balkon","Sur le balcon","En el balcón","Na varanda","阳台上","バルコニーで","발코니에서"],
"Под пологом":["Under the canopy","Під запоною","Unter dem Baldachin","Sous le baldaquin","Bajo el dosel","Sob o dossel","床幔下","天蓋の下","모기장 아래"],
"У перил":["By the railing","Біля поручнів","Am Geländer","À la rambarde","En la barandilla","Junto ao parapeito","栏杆边","手すりのそば","난간 옆"],
"В глубине дома":["Inside the house","У глибині дому","Im Haus","Au fond de la maison","Interior de la casa","Dentro da casa","屋内深处","家の奥","집 안쪽"],
"К постели":["To the bed","До ліжка","Zum Bett","Au lit","A la cama","À cama","去床边","ベッドへ","침대로"],
"К кровати":["To the bed","До ліжка","Zum Bett","Au lit","A la cama","À cama","去床边","ベッドへ","침대로"],
"Лунная дорожка":["Moon on the water","Місячна доріжка","Mondspur","Reflet de lune","Reflejo de la luna","Reflexo da lua","水上月光","水面の月","물 위의 달빛"],
"Ячменный чай":["Barley tea","Ячмінний чай","Gerstentee","Thé d’orge","Té de cebada","Chá de cevada","大麦茶","麦茶","보리차"],
"Огни Сеула":["Seoul lights","Вогні Сеула","Lichter von Seoul","Lueurs de Séoul","Luces de Seúl","Luzes de Seul","首尔灯火","ソウルの灯り","서울의 불빛"],
"Вечерний эфир":["Evening broadcast","Вечірній ефір","Abendsendung","Émission du soir","Programa nocturno","Programa da noite","晚间节目","夜の番組","저녁 방송"],
"Рисоварка":["Rice cooker","Рисоварка","Reiskocher","Cuiseur à riz","Arrocera","Panela de arroz","电饭煲","炊飯器","밥솥"],
"К рисоварке":["Rice cooker","Рисоварка","Reiskocher","Cuiseur à riz","Arrocera","Panela de arroz","电饭煲","炊飯器","밥솥"],
"Рисунок":["Drawing","Малюнок","Zeichnung","Dessin","Dibujo","Desenho","画作","絵","그림"],
"К рисунку":["Drawing","Малюнок","Zeichnung","Dessin","Dibujo","Desenho","画作","絵","그림"],
"Комната с балкона":["Room from the balcony","Кімната з балкона","Blick vom Balkon","Depuis le balcon","Desde el balcón","Vista da varanda","从阳台看房间","バルコニーから","발코니에서 본 방"],
"Полка с кассетами":["Cassette shelf","Полиця з касетами","Kassettenregal","Étagère à cassettes","Estante de cintas","Estante de fitas","磁带架","カセットの棚","카세트 선반"],
"Сад на балконе":["Balcony garden","Сад на балконі","Balkongarten","Jardin du balcon","Jardín del balcón","Jardim da varanda","阳台花园","ベランダの庭","발코니 정원"],
"На полке":["On the shelf","На полиці","Auf dem Regal","Sur l’étagère","En el estante","Na prateleira","架子上","棚の上","선반 위"],
"Раздвижные двери":["Sliding doors","Розсувні двері","Schiebetüren","Portes coulissantes","Puertas correderas","Portas de correr","推拉门","引き戸","미닫이문"],
"Чай и циновка":["Tea and straw mat","Чай і циновка","Tee und Strohmatte","Thé et natte","Té y estera","Chá e esteira","茶与草席","お茶とござ","차와 돗자리"],
"Плетёный бамбук":["Woven bamboo","Плетений бамбук","Bambusgeflecht","Bambou tressé","Bambú trenzado","Bambu trançado","竹编","竹細工","대나무 공예"],
"Календарь":["Calendar","Календар","Kalender","Calendrier","Calendario","Calendário","日历","カレンダー","달력"],
"К календарю":["Calendar","Календар","Kalender","Calendrier","Calendario","Calendário","日历","カレンダー","달력"],
"Узоры решётки":["Latticework","Візерунки ґрат","Gittermuster","Treillis","Celosía","Treliça","窗棂花纹","格子模様","격자무늬"],
"Лотосы":["Lotus flowers","Лотоси","Lotusblüten","Fleurs de lotus","Flores de loto","Flores de lótus","荷花","蓮の花","연꽃"],
"К лотосам":["Lotus flowers","Лотоси","Lotusblüten","Fleurs de lotus","Flores de loto","Flores de lótus","荷花","蓮の花","연꽃"],
"Книжная полка":["Bookshelf","Книжкова полиця","Bücherregal","Bibliothèque","Estante de libros","Estante de livros","书架","本棚","책장"],
"К комнате":["To the room","До кімнати","Ins Zimmer","Vers la pièce","A la habitación","Para o quarto","回房间","部屋へ","방으로"],
"В комнату":["To the room","До кімнати","Ins Zimmer","Vers la pièce","A la habitación","Para o quarto","回房间","部屋へ","방으로"],
"К циновке":["To the straw mat","До циновки","Zur Strohmatte","Vers la natte","A la estera","À esteira","去草席边","ござへ","돗자리로"],
"Прогулка в патио":["To the patio","До патіо","Zum Innenhof","Vers le patio","Al patio","Ao pátio","去天井","パティオへ","안뜰로"],
"Из дома в патио":["To the patio","До патіо","Zum Innenhof","Vers le patio","Al patio","Ao pátio","去天井","パティオへ","안뜰로"],
"Кофе":["Coffee","Кава","Kaffee","Café","Café","Café","咖啡","コーヒー","커피"],
"К кофе":["Coffee","Кава","Kaffee","Café","Café","Café","咖啡","コーヒー","커피"],
"В патио":["In the patio","У патіо","Im Innenhof","Dans le patio","En el patio","No pátio","天井里","パティオで","안뜰에서"],
"Кресло-качалка":["Rocking chair","Крісло-гойдалка","Schaukelstuhl","Fauteuil à bascule","Mecedora","Cadeira de balanço","摇椅","ロッキングチェア","흔들의자"],
"К креслу":["Rocking chair","Крісло-гойдалка","Schaukelstuhl","Fauteuil à bascule","Mecedora","Cadeira de balanço","摇椅","ロッキングチェア","흔들의자"],
"Узорная плитка":["Patterned tiles","Візерункова плитка","Musterfliesen","Carreaux à motifs","Azulejos","Azulejos","花砖","絵タイル","무늬 타일"],
"К плитке":["Patterned tiles","Візерункова плитка","Musterfliesen","Carreaux à motifs","Azulejos","Azulejos","花砖","絵タイル","무늬 타일"],
"Фонари":["Lanterns","Ліхтарі","Laternen","Lanternes","Faroles","Lanternas","灯笼","ランタン","등불"],
"К фонарям":["Lanterns","Ліхтарі","Laternen","Lanternes","Faroles","Lanternas","灯笼","ランタン","등불"],
"Со двора":["From the courtyard","Із двору","Vom Hof aus","Depuis la cour","Desde el patio","Vista do pátio","从院子看","中庭から","마당에서"],
"Створка двери":["Door panel","Стулка дверей","Türflügel","Battant de porte","Hoja de la puerta","Folha da porta","门扇","扉","문짝"],
"Под абажуром":["Under the lampshade","Під абажуром","Unter dem Schirm","Sous l’abat-jour","Bajo la pantalla","Sob a cúpula","灯罩下","ランプの下","전등갓 아래"],
"Фонтан":["Fountain","Фонтан","Brunnen","Fontaine","Fuente","Fonte","喷泉","噴水","분수"],
"К фонтану":["Fountain","Фонтан","Brunnen","Fontaine","Fuente","Fonte","喷泉","噴水","분수"],
"У книжной полки":["By the bookshelf","Біля книжок","Am Bücherregal","Près des livres","Junto a los libros","Junto aos livros","书架旁","本棚のそば","책장 옆"],
"Гостиная":["Living room","Вітальня","Wohnzimmer","Salon","Sala de estar","Sala de estar","客厅","リビング","거실"],
"От чертежа к домику":["From sketch to treehouse","Від ескізу до будиночка","Vom Plan zum Baumhaus","Du plan à la cabane","Del plano a la cabaña","Da planta à cabana","从图纸到树屋","図面からツリーハウスへ","설계도에서 나무집까지"],
"Какао":["Cocoa","Какао","Kakao","Chocolat chaud","Cacao","Chocolate quente","可可","ココア","코코아"],
"Домик на дереве":["Treehouse","Будиночок на дереві","Baumhaus","Cabane perchée","Casa del árbol","Casa na árvore","树屋","ツリーハウス","나무 위 오두막"],
"Лоскутное одеяло":["Patchwork quilt","Клаптева ковдра","Patchworkdecke","Couette patchwork","Colcha de retazos","Colcha de retalhos","拼布被","パッチワークの布団","조각 이불"],
"Геймпад":["Gamepad","Геймпад","Gamepad","Manette","Mando","Controle","游戏手柄","ゲームパッド","게임패드"],
"Летняя ночь":["Summer night","Літня ніч","Sommernacht","Nuit d’été","Noche de verano","Noite de verão","夏夜","夏の夜","여름밤"],
"Тихий час":["Quiet time","Час тиші","Ruhestunde","Heure calme","Hora de descanso","Hora do descanso","静谧时光","静かなひととき","고요한 시간"],
"Под окном":["Under the window","Під вікном","Unter dem Fenster","Sous la fenêtre","Bajo la ventana","Sob a janela","窗下","窓の下","창문 아래"],
"У телевизора":["By the TV","Біля телевізора","Am Fernseher","Près de la télé","Junto al televisor","Junto à TV","电视旁","テレビのそば","TV 옆"],
"Лава-лампа":["Lava lamp","Лава-лампа","Lavalampe","Lampe à lave","Lámpara de lava","Luminária de lava","熔岩灯","ラバランプ","라바 램프"],
"Лужайка":["Lawn","Галявина","Rasen","Pelouse","Césped","Gramado","草坪","芝生","잔디밭"],
"Кассеты":["Cassettes","Касети","Kassetten","Cassettes","Cintas","Fitas","磁带","カセット","카세트테이프"],
"Спальня":["Bedroom","Спальня","Schlafzimmer","Chambre","Dormitorio","Quarto","卧室","寝室","침실"],
"Аэроплан":["Airplane","Літак","Flugzeug","Avion","Avión","Avião","飞机","飛行機","비행기"],
"Будильник":["Alarm clock","Будильник","Wecker","Réveil","Despertador","Despertador","闹钟","目覚まし時計","알람 시계"],
"Чертёж":["Blueprint","Креслення","Bauplan","Plan","Plano","Planta","图纸","設計図","설계도"],
"К чертежу":["Blueprint","Креслення","Bauplan","Plan","Plano","Planta","图纸","設計図","설계도"],
"Полярная звезда":["North Star","Полярна зоря","Polarstern","Étoile polaire","Estrella polar","Estrela Polar","北极星","北極星","북극성"],
"Планетарий":["Planetarium","Планетарій","Planetarium","Planétarium","Planetario","Planetário","星空投影","プラネタリウム","플라네타륨"],
"Лужайка за окном":["Lawn outside","Галявина за вікном","Rasen vorm Fenster","Pelouse dehors","Césped exterior","Gramado lá fora","窗外的草坪","窓の外の芝生","창밖 잔디밭"],
"Настольная лампа":["Desk lamp","Настільна лампа","Tischlampe","Lampe de bureau","Lámpara de mesa","Luminária de mesa","台灯","デスクライト","탁상등"],
"Магнитофон":["Tape recorder","Магнітофон","Kassettenrekorder","Magnétophone","Grabadora","Gravador","录音机","テープレコーダー","카세트 녹음기"],
"Одеяло":["Quilt","Ковдра","Decke","Couette","Colcha","Colcha","被子","掛け布団","이불"],
"Звёзды":["Stars","Зорі","Sterne","Étoiles","Estrellas","Estrelas","星星","星","별"],
"Звёздный проектор":["Star projector","Зоряний проєктор","Sternenprojektor","Projecteur d’étoiles","Proyector de estrellas","Projetor de estrelas","星空投影仪","星空投影機","별빛 프로젝터"],
"Свет в домике":["Treehouse light","Світло в будиночку","Licht im Baumhaus","Lumière de la cabane","Luz de la cabaña","Luz da cabana","树屋灯光","木の家の灯り","나무집 조명"],
"Дождеватель":["Sprinkler","Розбризкувач","Rasensprenger","Arroseur","Aspersor","Irrigador","洒水器","スプリンクラー","스프링클러"],
"Звёзды включены":["Stars on","Зорі увімкнено","Sterne an","Étoiles allumées","Estrellas encendidas","Estrelas acesas","星空已开启","星を点灯しました","별빛 켜짐"],
"Звёзды выключены":["Stars off","Зорі вимкнено","Sterne aus","Étoiles éteintes","Estrellas apagadas","Estrelas apagadas","星空已关闭","星を消しました","별빛 꺼짐"],
"Оглядеться":["Drag to look around.","Проведи пальцем або мишею, щоб озирнутися.","Ziehe, um dich umzusehen.","Fais glisser pour regarder autour de toi.","Arrastra para mirar a tu alrededor.","Arraste para olhar ao redor.","拖动查看四周。","ドラッグで見回せます。","드래그하여 둘러보세요."],
"Клавиши":["Use number keys to change views.","Цифрові клавіші змінюють ракурс.","Mit den Zahlentasten wechselst du die Ansicht.","Utilise les touches numériques pour changer de vue.","Usa las teclas numéricas para cambiar de vista.","Use as teclas numéricas para mudar de vista.","按数字键切换视角。","数字キーで視点を切り替えられます。","숫자 키로 시점을 바꿔 보세요."],
"hint.room":["Tap the cat to pet it.","Торкнися кота, щоб погладити його.","Tippe auf die Katze, um sie zu streicheln.","Touche le chat pour le caresser.","Toca al gato para acariciarlo.","Toque no gato para fazer carinho.","轻触猫咪抚摸它。","猫に触れてなでてみましょう。","고양이를 터치해 쓰다듬어 보세요."],
"hint.dacha":["Pet the cat or tap the lamp, door or tea.","Погладь кота або торкнися лампи, дверей чи чаю.","Streichle die Katze oder tippe auf Lampe, Tür oder Tee.","Caresse le chat ou touche la lampe, la porte ou le thé.","Acaricia al gato o toca la lámpara, la puerta o el té.","Acaricie o gato ou toque na luminária, na porta ou no chá.","摸摸猫咪，或轻触灯、门和茶杯。","猫をなでたり、ランプや扉、お茶に触れたりしてみましょう。","고양이를 쓰다듬거나 조명, 문, 찻잔을 터치해 보세요."],
"hint.ca":["Tap the cat, lamp, tray or gate.","Торкнися кота, лампи, таці чи воріт.","Tippe auf Katze, Lampe, Tablett oder Tor.","Touche le chat, la lampe, le plateau ou le portail.","Toca al gato, la lámpara, la bandeja o el portón.","Toque no gato, na luminária, na bandeja ou no portão.","轻触猫咪、灯、茶盘或大门。","猫、ランプ、お盆や門に触れてみましょう。","고양이, 조명, 쟁반, 대문을 터치해 보세요."],
"hint.jp":["Pet the cat, touch the chime, lift the blind or tap the water.","Погладь кота, торкнися дзвіночка чи води або підніми штору.","Streichle die Katze, berühre das Windspiel oder das Wasser oder ziehe das Rollo hoch.","Caresse le chat, touche le carillon ou l’eau, ou lève le store.","Acaricia al gato, toca la campanilla o el agua, o sube la persiana.","Acaricie o gato, toque no sino ou na água ou levante a persiana.","摸摸猫咪，轻触风铃或水面，或拉起竹帘。","猫をなでたり、風鈴や水に触れたり、すだれを上げたりできます。","고양이를 쓰다듬고 풍경이나 물을 터치하거나 발을 올려 보세요."],
"hint.india":["Tap the lamp, cat, tea or fan.","Торкнися лампи, кота, чаю чи вентилятора.","Tippe auf Lampe, Katze, Tee oder Ventilator.","Touche la lampe, le chat, le thé ou le ventilateur.","Toca la lámpara, el gato, el té o el ventilador.","Toque na luminária, no gato, no chá ou no ventilador.","轻触灯、猫咪、茶杯或风扇。","ランプ、猫、お茶や扇風機に触れてみましょう。","조명, 고양이, 찻잔, 선풍기를 터치해 보세요."],
"hint.sea":["Tap the lamp, cat, tea or fan.","Торкнися лампи, кота, чаю чи вентилятора.","Tippe auf Lampe, Katze, Tee oder Ventilator.","Touche la lampe, le chat, le thé ou le ventilateur.","Toca la lámpara, el gato, el té o el ventilador.","Toque na luminária, no gato, no chá ou no ventilador.","轻触灯、猫咪、茶杯或风扇。","ランプ、猫、お茶や扇風機に触れてみましょう。","조명, 고양이, 찻잔, 선풍기를 터치해 보세요."],
"hint.korea":["Tap the lamp, cat, tea or TV. Tap the clock to set a sleep timer.","Торкнися лампи, кота, чаю чи телевізора. На годиннику можна налаштувати таймер сну.","Tippe auf Lampe, Katze, Tee oder Fernseher. An der Uhr stellst du den Timer ein.","Touche la lampe, le chat, le thé ou la télé. Règle la minuterie sur l’horloge.","Toca la lámpara, el gato, el té o la tele. Ajusta el temporizador en el reloj.","Toque na luminária, no gato, no chá ou na TV. Ajuste o temporizador no relógio.","轻触灯、猫咪、茶杯或电视。轻触时钟可以设置睡眠定时器。","ランプ、猫、お茶やテレビに触れてみましょう。時計でスリープタイマーを設定できます。","조명, 고양이, 찻잔, TV를 터치해 보세요. 시계에서 수면 타이머를 설정할 수 있어요."],
"hint.china":["Tap the lamp, cat, tea or fan. Set a sleep timer on the alarm clock.","Торкнися лампи, кота, чаю чи вентилятора. На будильнику можна налаштувати таймер сну.","Tippe auf Lampe, Katze, Tee oder Ventilator. Am Wecker stellst du den Timer ein.","Touche la lampe, le chat, le thé ou le ventilateur. Règle la minuterie sur le réveil.","Toca la lámpara, el gato, el té o el ventilador. Ajusta el temporizador en el despertador.","Toque na luminária, no gato, no chá ou no ventilador. Ajuste o temporizador no despertador.","轻触灯、猫咪、茶杯或风扇。轻触闹钟可以设置睡眠定时器。","ランプ、猫、お茶や扇風機に触れてみましょう。目覚まし時計でスリープタイマーを設定できます。","조명, 고양이, 찻잔, 선풍기를 터치해 보세요. 알람 시계에서 수면 타이머를 설정할 수 있어요."],
"hint.latam":["Tap the lamp, cat, cup or rocking chair. In the patio, tap the fountain, then the water.","Торкнися лампи, кота, чашки чи гойдалки. У дворі торкнися фонтана, потім води.","Tippe auf Lampe, Katze, Tasse oder Schaukelstuhl. Tippe im Hof erst auf den Brunnen, dann aufs Wasser.","Touche la lampe, le chat, la tasse ou le fauteuil. Dans le patio, touche la fontaine puis l’eau.","Toca la lámpara, el gato, la taza o la mecedora. En el patio, toca la fuente y luego el agua.","Toque na luminária, no gato, na xícara ou na cadeira. No pátio, toque na fonte e depois na água.","轻触灯、猫咪、杯子或摇椅。在天井里先轻触喷泉，再轻触水面。","ランプ、猫、カップや椅子に触れてみましょう。中庭では噴水、次に水に触れてください。","조명, 고양이, 컵, 흔들의자를 터치해 보세요. 뜰에서는 분수를 터치한 다음 물을 터치하세요."],
"hint.usa":["Tap the lamps, cat or TV. In the planetarium, tap the ceiling to turn off the stars.","Торкнися ламп, кота чи телевізора. У планетарії торкнися стелі, щоб погасити зорі.","Tippe auf Lampen, Katze oder Fernseher. Tippe im Planetarium an die Decke, um die Sterne auszuschalten.","Touche les lampes, le chat ou la télé. Au planétarium, touche le plafond pour éteindre les étoiles.","Toca las lámparas, el gato o la tele. Toca el techo del planetario para apagar las estrellas.","Toque nas luminárias, no gato ou na TV. No planetário, toque no teto para apagar as estrelas.","轻触灯、猫咪或电视。在星空投影模式下轻触天花板可关闭星光。","ランプ、猫やテレビに触れてみましょう。プラネタリウムでは天井に触れると星が消えます。","조명, 고양이, TV를 터치해 보세요. 플라네타륨에서는 천장을 터치하면 별빛이 꺼져요."],
"move.keys":["Use WASD or the arrow keys to move.","Рухайся клавішами WASD або стрілками.","Mit WASD oder den Pfeiltasten bewegst du dich.","Déplace-toi avec WASD ou les flèches.","Muévete con WASD o las flechas.","Use WASD ou as setas para se mover.","按 WASD 或方向键移动。","WASD または矢印キーで移動できます。","WASD나 방향키로 이동하세요."],
"move.wheel":["Use WASD or the mouse wheel to move.","Рухайся клавішами WASD або коліщатком миші.","Mit WASD oder dem Mausrad bewegst du dich.","Déplace-toi avec WASD ou la molette.","Muévete con WASD o la rueda del ratón.","Use WASD ou a roda do mouse para se mover.","按 WASD 或滚动鼠标滚轮移动。","WASD またはマウスホイールで移動できます。","WASD나 마우스 휠로 이동하세요."],
"move.room":["Press 1 for the window and C to pet the cat.","Клавіша 1 повертає до вікна, C гладить кота.","Mit 1 kommst du zum Fenster, mit C streichelst du die Katze.","Appuie sur 1 pour la fenêtre et sur C pour caresser le chat.","Pulsa 1 para ir a la ventana y C para acariciar al gato.","Pressione 1 para ir à janela e C para acariciar o gato.","按 1 回到窗边，按 C 抚摸猫咪。","1 で窓辺に戻り、C で猫をなでられます。","1을 누르면 창가로 돌아가고 C를 누르면 고양이를 쓰다듬어요."],
"move.garden":["Use 1, K or U for the room, cat or garden.","Клавіші 1, K та U ведуть до кімнати, кота й саду.","1, K und U zeigen Zimmer, Katze und Garten.","Appuie sur 1, K ou U pour voir la pièce, le chat ou le jardin.","Pulsa 1, K o U para ver la habitación, el gato o el jardín.","Use 1, K ou U para ver o quarto, o gato ou o jardim.","按 1、K 或 U 查看房间、猫咪或花园。","1、K、U で部屋、猫、庭を見られます。","1, K, U로 방, 고양이, 정원을 볼 수 있어요."],
"look.swipe":["Swipe to look around.","Проведи пальцем, щоб озирнутися.","Wische, um dich umzusehen.","Glisse le doigt pour regarder autour de toi.","Desliza el dedo para mirar a tu alrededor.","Deslize o dedo para olhar ao redor.","滑动屏幕查看四周。","スワイプで見回せます。","화면을 쓸어 둘러보세요."]
}
const names={"room":["The Quiet Room","Тиха кімната","Das stille Zimmer","La chambre tranquille","La habitación tranquila","O quarto tranquilo","安静的房间","静かな部屋","고요한 방"],"dacha":["The Dacha","Дача","Die Datscha","La datcha","La dacha","A dacha","达恰小屋","ダーチャ","다차"],"ca":["Courtyard with a Day Bed","Двір із топчаном","Der Hof unter der Weinlaube","La cour sous la treille","Patio con tarima","O quintal sob a parreira","有木榻的院子","縁台のある中庭","평상이 있는 마당"],"korea":["Seoul Apartment","Сеульська квартира","Die Wohnung in Seoul","L'appartement à Séoul","Departamento en Seúl","O apartamento em Seul","首尔山坡上的家","ソウルの坂の上の家","서울의 아파트"],"jp":["Japanese House","Японський будинок","Das japanische Haus","La maison japonaise","Casa japonesa","A casa japonesa","日本的家","日本の家","일본의 집"],"china":["Courtyard Room","Кімната у дворі","Das Zimmer am Hof","La chambre sur cour","Cuarto junto al patio","O quarto do pátio","院子里的房间","中庭に面した部屋","마당 쪽 방"],"sea":["Stilt House","Будинок на палях","Das Pfahlhaus","La maison sur pilotis","Casa sobre pilotes","A casa sobre palafitas","高脚屋","高床の家","기둥 위의 집"],"india":["Veranda After the Rain","Веранда після дощу","Die Veranda nach dem Regen","La véranda après la pluie","Porche tras la lluvia","A varanda depois da chuva","雨后的檐廊","雨上がりのベランダ","비 갠 뒤의 베란다"],"usa":["Suburban Bedroom","Кімната в передмісті","Das Zimmer in der Vorstadt","La chambre de banlieue","Cuarto en los suburbios","O quarto no subúrbio","郊区的房间","郊外の部屋","교외의 방"],"latam":["House with a Patio","Будинок із патіо","Das Haus mit Patio","La maison au patio","Casa con patio","A casa do pátio","带庭院的老房子","パティオのある家","파티오가 있는 집"]}
const key=(location.pathname.match(/scene-([a-z]+)(?:\.html)?\/?$/)||[])[1]
const t=k=>dictionary[k]?.[i]||k
const title=names[key]?.[i]
if(title) document.title=t("Тихая ночь")+' · '+title
const min=n=>t('{n} мин').replace('{n}',n)
const sec=n=>t('{n} с').replace('{n}',n)
const timing=n=>t('Осталось')+' '+n
function tr(raw){
 if(!/[А-Яа-яЁё]/.test(raw))return raw
 const s=raw.trim().replace(/\s+/g,' '),v=t(s)
 if(v!==s)return v
 let z
 if((z=s.match(/^Таймер сна · осталось (.+)$/)))return t('Таймер сна')+' · '+timing(z[1])
 if((z=s.match(/^Осталось (.+?)\. Свет и звук плавно угаснут\.$/)))return timing(z[1])+(['zh','ja'].includes(lang)?'。':'. ')+t('Свет и звук плавно угаснут.')
 if((z=s.match(/^(\d+) мин(?:ут[аы]?)?$/)))return min(z[1])
 if((z=s.match(/^(\d+) с$/)))return sec(z[1])
 if((z=s.match(/^Дождь · ([123]) из 3$/)))return t('Дождь')+' · '+z[1]+'/3'
 if(s.startsWith('▷ '))return '▷ '+tr(s.slice(2))
 if(s.includes(' · '))return s.split(' · ').map(tr).join(' · ')
 const touch=s.startsWith('Проведи пальцем')&&s.includes('чтобы')
 if(s.startsWith('Поверни камеру')||s.startsWith('Поворачивай камеру')||touch){
   const what=t('hint.'+key)
   const parts=[t(touch?'look.swipe':'Оглядеться')]
   if((touch||key!=='room')&&!what.startsWith('hint.'))parts.push(what)
   if(!touch){
     if(s.includes('WASD'))parts.push(t(s.includes('стрелки')?'move.keys':'move.wheel'))
     if(key==='room')parts.push(t('move.room'))
     else if(key==='jp'||key==='dacha')parts.push(t('move.garden'))
     else if(s.includes('1–9'))parts.push(t('Клавиши'))
   }
   return parts.join(['zh','ja'].includes(lang)?'':' ')
 }
 return raw
}
const attrs=['title','aria-label','alt','placeholder']
function translateLabel(el,attr) {
 const value=el.getAttribute(attr)
 if(!value)return
 const translated=tr(value)
 if(value!==translated)el.setAttribute(attr,translated)
}
function localize(n) {
 if(n.nodeType===3){
   const value=n.data,result=tr(value)
   if(result!==value)n.data=result
 }else if(n.nodeType===1&&!n.matches('script,style,svg,template,noscript')){
   for(const a of attrs)if(n.hasAttribute(a))translateLabel(n,a)
   for(let c=n.firstChild;c;c=c.nextSibling)localize(c)
 }
}
localize(document.body)
const observer=new MutationObserver(records=>{
 for(const e of records){
  if(e.type==='attributes')translateLabel(e.target,e.attributeName)
  else if(e.type==='characterData')localize(e.target)
  else for(const n of e.addedNodes)localize(n)
 }
})
observer.observe(document.body,{subtree:true,characterData:true,childList:true,attributes:true,attributeFilter:attrs})
const style=document.createElement('style')
style.textContent="#gallery .views button span{font-size:clamp(12px,1.52vw,14px);line-height:1.15;white-space:normal;overflow-wrap:anywhere;max-width:100%;text-align:left}\n#mix .switch label{min-width:0;white-space:normal}\n#mix .switch input{flex-shrink:0}\n#gallery :is(#journey,#planWalk){white-space:normal;line-height:1.2}\n@media (max-width:512px){\n header .mode3 button{padding-inline:7px!important;font-size:13px}\n @media(min-height:520px){footer.chrome nav button,footer.chrome nav #tv{font-size:clamp(11px,3vw,12px);padding-inline:1px;flex:1 0 max-content;width:auto;min-width:44px}}\n #looks button{padding-inline:6px;min-width:0}\n #gallery .views button span{font-size:12px}\n #mixTitle,#timerTitle,#galleryTitle{font-size:clamp(23px,6.6vw,32px)}\n #choose label{flex:1 0 auto;justify-content:flex-start;gap:7px}\n #choose button{padding-inline:12px;flex:1 0 auto}\n #choose input{font-size:16px}\n #timer{max-width:45vw;line-height:1.15;white-space:normal}\n #timer span{min-width:0;word-break:normal;overflow-wrap:anywhere}\n}"
document.head.append(style)
})()