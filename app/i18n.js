/* Muratus Pano – diller / languages
   Windows dili otomatik seçilir (listede yoksa English); üstteki menüden değiştirilebilir.
   Çeviri düzeltmeleri: her satır [Türkçe, English, Deutsch, Español, Français, Italiano, Português, Русский, 中文, 日本語] */
(() => {
  const LANGS = [['tr', 'Türkçe'], ['en', 'English'], ['de', 'Deutsch'], ['es', 'Español'], ['fr', 'Français'],
    ['it', 'Italiano'], ['pt', 'Português'], ['ru', 'Русский'], ['zh', '中文'], ['ja', '日本語']];
  const COL = LANGS.map(l => l[0]);
  const R = [
    [`Yeni sayfa`, `New page`, `Neue Seite`, `Página nueva`, `Nouvelle page`, `Nuova pagina`, `Nova página`, `Новая страница`, `新页面`, `新しいページ`],
    [`Sayfa`, `Page`, `Seite`, `Página`, `Page`, `Pagina`, `Página`, `Страница`, `页面`, `ページ`],
    [`Kalın`, `Bold`, `Fett`, `Negrita`, `Gras`, `Grassetto`, `Negrito`, `Жирный`, `粗体`, `太字`],
    [`Başlık`, `Heading`, `Überschrift`, `Título`, `Titre`, `Titolo`, `Título`, `Заголовок`, `标题`, `見出し`],
    [`Liste`, `List`, `Liste`, `Lista`, `Liste`, `Elenco`, `Lista`, `Список`, `列表`, `リスト`],
    [`Yapılacak`, `To-do`, `Aufgabe`, `Tarea`, `À faire`, `Da fare`, `Tarefa`, `Задача`, `待办`, `ToDo`],
    [`Saat`, `Time`, `Uhrzeit`, `Hora`, `Heure`, `Ora`, `Hora`, `Время`, `时间`, `時刻`],
    [`Başlık yazın`, `Type a title`, `Titel eingeben`, `Escribe un título`, `Saisissez un titre`, `Scrivi un titolo`, `Digite um título`, `Введите заголовок`, `输入标题`, `タイトルを入力`],
    [`Buraya yazın (her şey kendiliğinden kaydedilir)`, `Write here (everything is saved automatically)`, `Hier schreiben (alles wird automatisch gespeichert)`, `Escribe aquí (todo se guarda automáticamente)`, `Écrivez ici (tout est enregistré automatiquement)`, `Scrivi qui (tutto viene salvato automaticamente)`, `Escreva aqui (tudo é salvo automaticamente)`, `Пишите здесь (всё сохраняется автоматически)`, `在这里输入(一切都会自动保存)`, `ここに入力(すべて自動で保存されます)`],
    [`yazılıyor`, `saving`, `wird gespeichert`, `guardando`, `enregistrement`, `salvataggio`, `salvando`, `сохранение`, `正在保存`, `保存中`],
    [`Yardım`, `Help`, `Hilfe`, `Ayuda`, `Aide`, `Aiuto`, `Ajuda`, `Справка`, `帮助`, `ヘルプ`],
    [`Nasıl kullanılır`, `How to use`, `So wird es benutzt`, `Cómo se usa`, `Mode d'emploi`, `Come si usa`, `Como usar`, `Как пользоваться`, `使用方法`, `使い方`],
    [`Sayfalar`, `Pages`, `Seiten`, `Páginas`, `Pages`, `Pagine`, `Páginas`, `Страницы`, `页面`, `ページ`],
    [`Muratus Fare ile`, `With Muratus Fare`, `Mit Muratus Fare`, `Con Muratus Fare`, `Avec Muratus Fare`, `Con Muratus Fare`, `Com o Muratus Fare`, `С Muratus Fare`, `与 Muratus Fare 一起`, `Muratus Fare と一緒に`],
    [`<b>+ Yeni sayfa</b> boş bir sayfa açar; başlığı yazınca sekmenin adı olur.`, `<b>+ New page</b> opens a blank page; the title you type becomes the tab name.`, `<b>+ Neue Seite</b> öffnet eine leere Seite; der Titel, den Sie eingeben, wird zum Tab-Namen.`, `<b>+ Página nueva</b> abre una página en blanco; el título que escribas será el nombre de la pestaña.`, `<b>+ Nouvelle page</b> ouvre une page vierge ; le titre saisi devient le nom de l'onglet.`, `<b>+ Nuova pagina</b> apre una pagina vuota; il titolo che scrivi diventa il nome della scheda.`, `<b>+ Nova página</b> abre uma página em branco; o título digitado vira o nome da aba.`, `<b>+ Новая страница</b> открывает пустую страницу; введённый заголовок становится названием вкладки.`, `<b>+ 新页面</b> 打开一个空白页;输入的标题会成为标签名。`, `<b>+ 新しいページ</b> で白紙のページが開きます。入力したタイトルがタブ名になります。`],
    [`Yazdıklarınız kendiliğinden kaydedilir; Pano'yu kapatıp açınca sayfalar yerinde durur.`, `What you write is saved automatically; your pages are still there when you reopen Pano.`, `Was Sie schreiben, wird automatisch gespeichert; beim nächsten Öffnen sind die Seiten noch da.`, `Lo que escribes se guarda solo; al volver a abrir Pano, las páginas siguen ahí.`, `Ce que vous écrivez est enregistré automatiquement ; les pages sont toujours là à la réouverture.`, `Quello che scrivi viene salvato da solo; riaprendo Pano le pagine sono ancora lì.`, `O que você escreve é salvo sozinho; ao reabrir o Pano, as páginas continuam lá.`, `Написанное сохраняется автоматически; при следующем запуске страницы остаются на месте.`, `输入的内容会自动保存;重新打开 Pano 时页面仍在。`, `書いた内容は自動で保存され、Pano を開き直してもページはそのまま残ります。`],
    [`Üstteki düğmelerle kalın yazı, başlık, liste ve işaretlenebilir yapılacaklar eklenir.`, `The buttons on top add bold text, headings, lists and tickable to-dos.`, `Mit den Schaltflächen oben fügen Sie Fettschrift, Überschriften, Listen und abhakbare Aufgaben ein.`, `Los botones de arriba añaden negrita, títulos, listas y tareas que se pueden marcar.`, `Les boutons du haut ajoutent du gras, des titres, des listes et des tâches à cocher.`, `I pulsanti in alto aggiungono grassetto, titoli, elenchi e attività da spuntare.`, `Os botões de cima adicionam negrito, títulos, listas e tarefas para marcar.`, `Кнопки сверху добавляют жирный текст, заголовки, списки и задачи с галочками.`, `上方按钮可添加粗体、标题、列表和可勾选的待办事项。`, `上のボタンで太字、見出し、リスト、チェックできる ToDo を追加できます。`],
    [`Dolu bir sayfayı ✕ ile kapatırsanız sağdaki Kayıtlı Notlar'a geçer, kaybolmaz.`, `If you close a page that has text with ✕, it moves to the saved notes on the right; nothing is lost.`, `Schließen Sie eine beschriebene Seite mit ✕, wandert sie in die Notizen rechts; nichts geht verloren.`, `Si cierras con ✕ una página con texto, pasa a las notas guardadas de la derecha; no se pierde.`, `Si vous fermez une page remplie avec ✕, elle passe dans les notes à droite ; rien n'est perdu.`, `Se chiudi con ✕ una pagina scritta, passa alle note a destra; non si perde nulla.`, `Se você fechar com ✕ uma página escrita, ela vai para as notas à direita; nada se perde.`, `Если закрыть заполненную страницу кнопкой ✕, она перейдёт в заметки справа и не потеряется.`, `用 ✕ 关闭有内容的页面时,它会移到右侧的笔记中,不会丢失。`, `書き込みのあるページを ✕ で閉じると右のメモに移り、消えません。`],
    [`Alttaki kutuya bir <b>YouTube linki</b> yapıştırırsanız videonun altyazısı dakikalara bölünmüş halde yeni sekmede açılır.`, `Paste a <b>YouTube link</b> into the box below and the video's subtitles open in a new tab, split by minutes.`, `Fügen Sie unten einen <b>YouTube-Link</b> ein, öffnen sich die Untertitel des Videos nach Minuten gegliedert in einem neuen Tab.`, `Pega un <b>enlace de YouTube</b> en la casilla de abajo y los subtítulos del vídeo se abren en una pestaña nueva, divididos por minutos.`, `Collez un <b>lien YouTube</b> dans la zone du bas : les sous-titres de la vidéo s'ouvrent dans un nouvel onglet, découpés par minutes.`, `Incolla un <b>link di YouTube</b> nella casella in basso: i sottotitoli del video si aprono in una nuova scheda, divisi per minuti.`, `Cole um <b>link do YouTube</b> na caixa de baixo e as legendas do vídeo abrem numa nova aba, divididas por minutos.`, `Вставьте <b>ссылку YouTube</b> в поле внизу, и субтитры видео откроются в новой вкладке, разбитые по минутам.`, `在下方输入框粘贴 <b>YouTube 链接</b>,视频字幕会按分钟分段在新标签页中打开。`, `下の欄に <b>YouTube のリンク</b> を貼ると、動画の字幕が分ごとに分かれて新しいタブで開きます。`],
    [`Sonra Muratus Fare'ye <b>"panoda anlat"</b> deyin: videoda ne anlatıldığını kısa bir özet ve şema olarak açar.`, `Then ask Muratus Fare to <b>"explain it on the board"</b>: it opens a short summary and diagram of the video.`, `Dann sagen Sie Muratus Fare <b>„erklär es auf der Tafel"</b>: es öffnet eine kurze Zusammenfassung mit Diagramm.`, `Luego pide a Muratus Fare <b>"explícalo en el panel"</b>: abre un resumen corto y un diagrama del vídeo.`, `Puis dites à Muratus Fare <b>« explique-le sur le tableau »</b> : il ouvre un court résumé et un schéma de la vidéo.`, `Poi chiedi a Muratus Fare <b>"spiegalo sulla bacheca"</b>: apre un breve riepilogo e uno schema del video.`, `Depois peça ao Muratus Fare <b>"explique no painel"</b>: ele abre um resumo curto e um diagrama do vídeo.`, `Затем скажите Muratus Fare <b>«объясни на доске»</b>: откроется краткое содержание и схема видео.`, `然后对 Muratus Fare 说 <b>"在面板上讲解"</b>:它会打开视频的简短摘要和图示。`, `そのあと Muratus Fare に <b>「ボードで説明して」</b> と言うと、動画の短い要約と図が開きます。`],
    [`Muratus Fare anlatırken Pano'nun içindeki kutuları turuncu işaretler ve o yere kendisi kaydırır.`, `While explaining, Muratus Fare marks boxes inside Pano in orange and scrolls there by itself.`, `Beim Erklären markiert Muratus Fare Kästen in Pano orange und scrollt selbst dorthin.`, `Mientras explica, Muratus Fare marca en naranja las cajas dentro de Pano y se desplaza hasta ellas.`, `En expliquant, Muratus Fare surligne en orange les cases dans Pano et y fait défiler la page lui-même.`, `Mentre spiega, Muratus Fare evidenzia in arancione i riquadri in Pano e ci scorre da solo.`, `Enquanto explica, o Muratus Fare marca as caixas no Pano em laranja e rola até elas sozinho.`, `Объясняя, Muratus Fare выделяет блоки в Pano оранжевым и сам прокручивает к ним.`, `讲解时,Muratus Fare 会用橙色标出 Pano 中的方框,并自动滚动到那里。`, `説明中、Muratus Fare は Pano 内の枠をオレンジで示し、自動でそこまでスクロールします。`],
    [`Pencereyi kapatınca Pano saatin yanındaki simgeye iner. Simgeye sağ tıklayınca <b>Windows ile başlasın</b> ve <b>Tamamen kapat</b> çıkar.`, `Closing the window sends Pano to the icon next to the clock. Right-click it for <b>Start with Windows</b> and <b>Quit completely</b>.`, `Beim Schließen des Fensters wandert Pano in das Symbol neben der Uhr. Rechtsklick darauf zeigt <b>Mit Windows starten</b> und <b>Ganz beenden</b>.`, `Al cerrar la ventana, Pano baja al icono junto al reloj. Con clic derecho aparecen <b>Iniciar con Windows</b> y <b>Cerrar del todo</b>.`, `Fermer la fenêtre place Pano dans l'icône près de l'horloge. Clic droit dessus : <b>Démarrer avec Windows</b> et <b>Quitter complètement</b>.`, `Chiudendo la finestra, Pano va nell'icona accanto all'orologio. Con il tasto destro trovi <b>Avvia con Windows</b> e <b>Chiudi del tutto</b>.`, `Ao fechar a janela, o Pano vai para o ícone ao lado do relógio. Com o botão direito aparecem <b>Iniciar com o Windows</b> e <b>Fechar de vez</b>.`, `При закрытии окна Pano сворачивается в значок у часов. Правый клик по нему: <b>Запускать с Windows</b> и <b>Закрыть полностью</b>.`, `关闭窗口后,Pano 会缩到时钟旁的图标。右键单击图标可选 <b>随 Windows 启动</b> 和 <b>完全退出</b>。`, `ウィンドウを閉じると Pano は時計の横のアイコンに入ります。右クリックで <b>Windows と一緒に起動</b> と <b>完全に終了</b> が出ます。`],
    [`YouTube altyazısı alınıyor`, `Getting YouTube subtitles`, `YouTube-Untertitel werden geladen`, `Obteniendo subtítulos de YouTube`, `Récupération des sous-titres YouTube`, `Recupero dei sottotitoli di YouTube`, `Obtendo legendas do YouTube`, `Загрузка субтитров YouTube`, `正在获取 YouTube 字幕`, `YouTube の字幕を取得中`],
    [`Altyazı`, `Subtitles`, `Untertitel`, `Subtítulos`, `Sous-titres`, `Sottotitoli`, `Legendas`, `Субтитры`, `字幕`, `字幕`],
    [`Kanal`, `Channel`, `Kanal`, `Canal`, `Chaîne`, `Canale`, `Canal`, `Канал`, `频道`, `チャンネル`],
    [`otomatik altyazı`, `auto-generated subtitles`, `automatische Untertitel`, `subtítulos automáticos`, `sous-titres automatiques`, `sottotitoli automatici`, `legendas automáticas`, `автоматические субтитры`, `自动生成字幕`, `自動字幕`],
    [`Bu videonun altyazısı yok`, `This video has no subtitles`, `Dieses Video hat keine Untertitel`, `Este vídeo no tiene subtítulos`, `Cette vidéo n'a pas de sous-titres`, `Questo video non ha sottotitoli`, `Este vídeo não tem legendas`, `У этого видео нет субтитров`, `此视频没有字幕`, `この動画には字幕がありません`],
    [`Altyazı alınamadı`, `Couldn't get the subtitles`, `Untertitel konnten nicht geladen werden`, `No se pudieron obtener los subtítulos`, `Impossible de récupérer les sous-titres`, `Impossibile recuperare i sottotitoli`, `Não foi possível obter as legendas`, `Не удалось получить субтитры`, `无法获取字幕`, `字幕を取得できませんでした`],
    [`Muratus Fare'ye "panoda anlat" deyin`, `Ask Muratus Fare to "explain it on the board"`, `Sagen Sie Muratus Fare „erklär es auf der Tafel"`, `Pide a Muratus Fare "explícalo en el panel"`, `Dites à Muratus Fare « explique-le sur le tableau »`, `Chiedi a Muratus Fare "spiegalo sulla bacheca"`, `Peça ao Muratus Fare "explique no painel"`, `Скажите Muratus Fare «объясни на доске»`, `对 Muratus Fare 说"在面板上讲解"`, `Muratus Fare に「ボードで説明して」と言ってください`],
    [`Videoyu bu dakikadan aç`, `Open the video at this minute`, `Video ab dieser Minute öffnen`, `Abrir el vídeo en este minuto`, `Ouvrir la vidéo à cette minute`, `Apri il video da questo minuto`, `Abrir o vídeo neste minuto`, `Открыть видео с этой минуты`, `从这一分钟打开视频`, `この分から動画を開く`],
    [`Dinliyorum · Ctrl+Shift ile konuşun`, `Listening · hold Ctrl+Shift to talk`, `Ich höre zu · Strg+Umschalt zum Sprechen`, `Escuchando · Ctrl+Mayús para hablar`, `À l'écoute · Ctrl+Maj pour parler`, `In ascolto · Ctrl+Maiusc per parlare`, `Ouvindo · Ctrl+Shift para falar`, `Слушаю · Ctrl+Shift, чтобы говорить`, `正在聆听 · 按住 Ctrl+Shift 说话`, `聞いています · Ctrl+Shift で話す`],
    [`📘 İlk bak`, `📘 First look`, `📘 Zuerst lesen`, `📘 Leer primero`, `📘 À lire d'abord`, `📘 Da leggere prima`, `📘 Ler primeiro`, `📘 Прочесть сначала`, `📘 先看这里`, `📘 最初に読む`],
    [`İlk bak`, `First look`, `Zuerst lesen`, `Leer primero`, `À lire d'abord`, `Da leggere prima`, `Ler primeiro`, `Прочесть сначала`, `先看这里`, `最初に読む`],
    [`🌙 Bugün yeter`, `🌙 Done for today`, `🌙 Genug für heute`, `🌙 Basta por hoy`, `🌙 Fini pour aujourd'hui`, `🌙 Basta per oggi`, `🌙 Chega por hoje`, `🌙 На сегодня хватит`, `🌙 今天到此为止`, `🌙 今日はここまで`],
    [`Bugün yeter`, `Done for today`, `Genug für heute`, `Basta por hoy`, `Fini pour aujourd'hui`, `Basta per oggi`, `Chega por hoje`, `На сегодня хватит`, `今天到此为止`, `今日はここまで`],
    [`▶ Açılış`, `▶ Intro`, `▶ Intro`, `▶ Intro`, `▶ Intro`, `▶ Intro`, `▶ Intro`, `▶ Заставка`, `▶ 开场动画`, `▶ オープニング`],
    [`Hepsini kopyala`, `Copy all`, `Alles kopieren`, `Copiar todo`, `Tout copier`, `Copia tutto`, `Copiar tudo`, `Копировать всё`, `全部复制`, `すべてコピー`],
    [`💾 Notlara kaydet`, `💾 Save to notes`, `💾 In Notizen speichern`, `💾 Guardar en notas`, `💾 Enregistrer dans les notes`, `💾 Salva nelle note`, `💾 Salvar nas notas`, `💾 Сохранить в заметки`, `💾 保存到笔记`, `💾 メモに保存`],
    [`Notlara kaydet`, `Save to notes`, `In Notizen speichern`, `Guardar en notas`, `Enregistrer dans les notes`, `Salva nelle note`, `Salvar nas notas`, `Сохранить в заметки`, `保存到笔记`, `メモに保存`],
    [`🎙 Sesle konuşma açık`, `🎙 Voice chat on`, `🎙 Sprachsteuerung an`, `🎙 Voz activada`, `🎙 Voix activée`, `🎙 Voce attiva`, `🎙 Voz ativada`, `🎙 Голос включён`, `🎙 语音已开启`, `🎙 音声オン`],
    [`Gönder`, `Send`, `Senden`, `Enviar`, `Envoyer`, `Invia`, `Enviar`, `Отправить`, `发送`, `送信`],
    [`📂 Dosyayı buraya bırakın`, `📂 Drop the file here`, `📂 Datei hier ablegen`, `📂 Suelta el archivo aquí`, `📂 Déposez le fichier ici`, `📂 Rilascia il file qui`, `📂 Solte o arquivo aqui`, `📂 Перетащите файл сюда`, `📂 将文件拖到这里`, `📂 ここにファイルをドロップ`],
    [`Muratus Fare içini burada pano şeklinde açar`, `Muratus Fare opens its contents here as a board`, `Muratus Fare öffnet den Inhalt hier als Tafel`, `Muratus Fare abre su contenido aquí como panel`, `Muratus Fare en affiche le contenu ici`, `Muratus Fare ne mostra il contenuto qui`, `Muratus Fare abre o conteúdo aqui como painel`, `Muratus Fare откроет содержимое здесь`, `Muratus Fare 会在这里以面板形式打开内容`, `Muratus Fare が内容をここにボードとして表示します`],
    [`Dosya ekle`, `Attach file`, `Datei anhängen`, `Adjuntar archivo`, `Joindre un fichier`, `Allega file`, `Anexar arquivo`, `Прикрепить файл`, `添加文件`, `ファイルを添付`],
    [`Link ya da yazı yapıştırın, dosyayı sürükleyip bırakın… (Enter gönderir)`, `Paste a link or text, or drop a file… (Enter sends)`, `Link oder Text einfügen, Datei hineinziehen… (Enter sendet)`, `Pega un enlace o texto, o suelta un archivo… (Enter envía)`, `Collez un lien ou du texte, ou déposez un fichier… (Entrée envoie)`, `Incolla un link o un testo, o trascina un file… (Invio invia)`, `Cole um link ou texto, ou solte um arquivo… (Enter envia)`, `Вставьте ссылку или текст, перетащите файл… (Enter — отправить)`, `粘贴链接或文字，或拖入文件…（回车发送）`, `リンクや文章を貼り付け、ファイルをドロップ…（Enterで送信）`],
    [`Notlarda ara… (eski günler de)`, `Search notes… (older days too)`, `Notizen durchsuchen… (auch ältere Tage)`, `Buscar en notas… (también días anteriores)`, `Rechercher dans les notes… (jours précédents aussi)`, `Cerca nelle note… (anche giorni precedenti)`, `Pesquisar notas… (dias anteriores também)`, `Поиск по заметкам… (и за прошлые дни)`, `搜索笔记…（包括以前的日子）`, `メモを検索…（過去の日も）`],
    [`Kopyala`, `Copy`, `Kopieren`, `Copiar`, `Copier`, `Copia`, `Copiar`, `Копировать`, `复制`, `コピー`],
    [`Kopyalandı ✔`, `Copied ✔`, `Kopiert ✔`, `Copiado ✔`, `Copié ✔`, `Copiato ✔`, `Copiado ✔`, `Скопировано ✔`, `已复制 ✔`, `コピーしました ✔`],
    [`Olduğu gibi`, `As is`, `Original`, `Tal cual`, `Tel quel`, `Così com'è`, `Como está`, `Как есть`, `原样`, `そのまま`],
    [`Özet`, `Summary`, `Zusammenfassung`, `Resumen`, `Résumé`, `Riepilogo`, `Resumo`, `Кратко`, `摘要`, `要約`],
    [`Tablo`, `Table`, `Tabelle`, `Tabla`, `Tableau`, `Tabella`, `Tabela`, `Таблица`, `表格`, `表`],
    [`Şema`, `Diagram`, `Diagramm`, `Diagrama`, `Schéma`, `Schema`, `Diagrama`, `Схема`, `图表`, `図`],
    [`Adım adım`, `Step by step`, `Schritt für Schritt`, `Paso a paso`, `Étape par étape`, `Passo passo`, `Passo a passo`, `Пошагово`, `分步`, `ステップごと`],
    [`Nasıl açayım?`, `How should I open it?`, `Wie öffnen?`, `¿Cómo lo abro?`, `Comment l'ouvrir ?`, `Come lo apro?`, `Como abrir?`, `Как открыть?`, `如何打开？`, `どう開きますか？`],
    [`İçerik`, `Content`, `Inhalt`, `Contenido`, `Contenu`, `Contenuto`, `Conteúdo`, `Содержимое`, `内容`, `内容`],
    [`Kısaca`, `In short`, `Kurz gesagt`, `En resumen`, `En bref`, `In breve`, `Em resumo`, `Коротко`, `简要`, `要点`],
    [`Başlıklar`, `Headings`, `Überschriften`, `Títulos`, `Titres`, `Titoli`, `Títulos`, `Заголовки`, `标题`, `見出し`],
    [`İlk satırlar`, `First lines`, `Erste Zeilen`, `Primeras líneas`, `Premières lignes`, `Prime righe`, `Primeiras linhas`, `Первые строки`, `前几行`, `最初の行`],
    [`satır`, `lines`, `Zeilen`, `líneas`, `lignes`, `righe`, `linhas`, `строк`, `行`, `行`],
    [`kelime`, `words`, `Wörter`, `palabras`, `mots`, `parole`, `palavras`, `слов`, `词`, `語`],
    [`başlık`, `headings`, `Überschriften`, `títulos`, `titres`, `titoli`, `títulos`, `заголовков`, `标题`, `見出し`],
    [`Satır`, `Line`, `Zeile`, `Línea`, `Ligne`, `Riga`, `Linha`, `Строка`, `行`, `行`],
    [`Resim`, `Image`, `Bild`, `Imagen`, `Image`, `Immagine`, `Imagem`, `Изображение`, `图片`, `画像`],
    [`Bu dosya`, `This file`, `Diese Datei`, `Este archivo`, `Ce fichier`, `Questo file`, `Este arquivo`, `Этот файл`, `此文件`, `このファイル`],
    [`Bu hızlı görünüm. Ayrıntılı anlatım için Muratus Fare'ye "bu dosyayı incele" deyin.`, `This is a quick view. For a detailed explanation, ask Muratus Fare to "review this file".`, `Das ist eine Schnellansicht. Für eine ausführliche Erklärung sagen Sie Muratus Fare „prüfe diese Datei“.`, `Esta es una vista rápida. Para una explicación detallada, pide a Muratus Fare "revisa este archivo".`, `Ceci est un aperçu rapide. Pour une explication détaillée, dites à Muratus Fare « examine ce fichier ».`, `Questa è un'anteprima. Per una spiegazione dettagliata, chiedi a Muratus Fare "esamina questo file".`, `Esta é uma visão rápida. Para uma explicação detalhada, peça ao Muratus Fare "analise este arquivo".`, `Это быстрый просмотр. Для подробного разбора скажите Muratus Fare «изучи этот файл».`, `这是快速预览。如需详细说明，请对 Muratus Fare 说"查看这个文件"。`, `これは簡易表示です。詳しい説明は Muratus Fare に「このファイルを調べて」と言ってください。`],
    [`Resim Pano › Ekler klasörüne kopyalandı. Muratus Fare'ye "bu resme bak" deyin; anlatımı yeni sekmede açılır.`, `Image copied to Pano › Ekler. Ask Muratus Fare to "look at this image"; the explanation opens in a new tab.`, `Bild nach Pano › Ekler kopiert. Sagen Sie Muratus Fare „schau dir dieses Bild an“; die Erklärung öffnet sich in einem neuen Tab.`, `Imagen copiada a Pano › Ekler. Pide a Muratus Fare "mira esta imagen"; la explicación se abre en una pestaña nueva.`, `Image copiée dans Pano › Ekler. Dites à Muratus Fare « regarde cette image » ; l'explication s'ouvre dans un nouvel onglet.`, `Immagine copiata in Pano › Ekler. Chiedi a Muratus Fare "guarda questa immagine"; la spiegazione si apre in una nuova scheda.`, `Imagem copiada para Pano › Ekler. Peça ao Muratus Fare "veja esta imagem"; a explicação abre numa nova aba.`, `Изображение скопировано в Pano › Ekler. Скажите Muratus Fare «посмотри на это изображение» — объяснение откроется в новой вкладке.`, `图片已复制到 Pano › Ekler。对 Muratus Fare 说"看看这张图片"，说明会在新标签页中打开。`, `画像を Pano › Ekler にコピーしました。Muratus Fare に「この画像を見て」と言うと、説明が新しいタブで開きます。`],
    [`Dosya Pano › Ekler klasörüne kopyalandı. Muratus Fare'ye "bu dosyayı incele" deyin; içini yeni sekmede pano olarak açar.`, `File copied to Pano › Ekler. Ask Muratus Fare to "review this file"; it opens the contents in a new tab.`, `Datei nach Pano › Ekler kopiert. Sagen Sie Muratus Fare „prüfe diese Datei“; der Inhalt öffnet sich in einem neuen Tab.`, `Archivo copiado a Pano › Ekler. Pide a Muratus Fare "revisa este archivo"; abrirá el contenido en una pestaña nueva.`, `Fichier copié dans Pano › Ekler. Dites à Muratus Fare « examine ce fichier » ; le contenu s'ouvre dans un nouvel onglet.`, `File copiato in Pano › Ekler. Chiedi a Muratus Fare "esamina questo file"; il contenuto si apre in una nuova scheda.`, `Arquivo copiado para Pano › Ekler. Peça ao Muratus Fare "analise este arquivo"; o conteúdo abre numa nova aba.`, `Файл скопирован в Pano › Ekler. Скажите Muratus Fare «изучи этот файл» — содержимое откроется в новой вкладке.`, `文件已复制到 Pano › Ekler。对 Muratus Fare 说"查看这个文件"，内容会在新标签页中打开。`, `ファイルを Pano › Ekler にコピーしました。Muratus Fare に「このファイルを調べて」と言うと、新しいタブで開きます。`],
    [`Kutulara tıklayıp yaptıklarınızı işaretleyebilirsiniz.`, `Click the boxes to tick off what you've done.`, `Klicken Sie auf die Kästchen, um Erledigtes abzuhaken.`, `Haz clic en las casillas para marcar lo que ya hiciste.`, `Cliquez sur les cases pour cocher ce qui est fait.`, `Clicca sulle caselle per spuntare ciò che hai fatto.`, `Clique nas caixas para marcar o que já fez.`, `Нажимайте на квадратики, чтобы отмечать сделанное.`, `点击方框可勾选已完成的事项。`, `ボックスをクリックして完了した項目にチェックできます。`],
    [`Sizden geldi`, `From you`, `Von Ihnen`, `De tu parte`, `De votre part`, `Da te`, `De você`, `От вас`, `来自你`, `あなたから`],
    [`BUGÜN`, `TODAY`, `HEUTE`, `HOY`, `AUJOURD'HUI`, `OGGI`, `HOJE`, `СЕГОДНЯ`, `今天`, `今日`],
    [`DÜN`, `YESTERDAY`, `GESTERN`, `AYER`, `HIER`, `IERI`, `ONTEM`, `ВЧЕРА`, `昨天`, `昨日`],
    [`Aç`, `Open`, `Öffnen`, `Abrir`, `Ouvrir`, `Apri`, `Abrir`, `Открыть`, `展开`, `開く`],
    [`Kapat`, `Close`, `Schließen`, `Cerrar`, `Fermer`, `Chiudi`, `Fechar`, `Закрыть`, `收起`, `閉じる`],
    [`Bulunamadı.`, `Nothing found.`, `Nichts gefunden.`, `No se encontró nada.`, `Aucun résultat.`, `Nessun risultato.`, `Nada encontrado.`, `Ничего не найдено.`, `未找到。`, `見つかりません。`],
    [`Gün sonu`, `End of day`, `Tagesabschluss`, `Fin del día`, `Fin de journée`, `Fine giornata`, `Fim do dia`, `Итоги дня`, `今日总结`, `一日のまとめ`],
    [`Gün sonu özeti`, `End-of-day summary`, `Tageszusammenfassung`, `Resumen del día`, `Résumé de la journée`, `Riepilogo della giornata`, `Resumo do dia`, `Итоги дня`, `今日总结`, `一日のまとめ`],
    [`iş, kısa liste`, `items, short list`, `Einträge, kurze Liste`, `tareas, lista breve`, `tâches, liste courte`, `attività, elenco breve`, `itens, lista curta`, `дел, краткий список`, `项，简短列表`, `件、短いリスト`],
    [`not`, `notes`, `Notizen`, `notas`, `notes`, `note`, `notas`, `заметок`, `条笔记`, `件のメモ`],
    [`Şu an:`, `Now:`, `Jetzt:`, `Ahora:`, `Actuel :`, `Ora:`, `Agora:`, `Сейчас:`, `当前：`, `表示中：`],
    [`eklendi`, `added at`, `hinzugefügt um`, `añadido a las`, `ajouté à`, `aggiunto alle`, `adicionado às`, `добавлено в`, `添加于`, `追加時刻`],
    [`Yeni sürüm`, `New version`, `Neue Version`, `Nueva versión`, `Nouvelle version`, `Nuova versione`, `Nova versão`, `Новая версия`, `新版本`, `新しいバージョン`],
    [`Güncelle`, `Update`, `Aktualisieren`, `Actualizar`, `Mettre à jour`, `Aggiorna`, `Atualizar`, `Обновить`, `更新`, `更新`],
    [`İniyor…`, `Downloading…`, `Wird geladen…`, `Descargando…`, `Téléchargement…`, `Download…`, `Baixando…`, `Загрузка…`, `正在下载…`, `ダウンロード中…`],
    [`Kuruluyor…`, `Installing…`, `Wird installiert…`, `Instalando…`, `Installation…`, `Installazione…`, `Instalando…`, `Установка…`, `正在安装…`, `インストール中…`],
    [`Hata`, `Error`, `Fehler`, `Error`, `Erreur`, `Errore`, `Erro`, `Ошибка`, `错误`, `エラー`],
    [`Nasıl çalışır`, `How it works`, `So funktioniert es`, `Cómo funciona`, `Comment ça marche`, `Come funziona`, `Como funciona`, `Как это работает`, `使用方法`, `使い方`],
    [`Bir şey sorarsınız; Muratus Fare anlatımını <b>Pano › Gelen</b> klasörüne yazar, burada yeni sekme olarak açılır.`, `You ask something; Muratus Fare writes the explanation to <b>Pano › Gelen</b> and it opens here as a new tab.`, `Sie fragen etwas; Muratus Fare schreibt die Erklärung nach <b>Pano › Gelen</b>, hier öffnet sie sich als neuer Tab.`, `Preguntas algo; Muratus Fare escribe la explicación en <b>Pano › Gelen</b> y aquí se abre en una pestaña nueva.`, `Vous posez une question ; Muratus Fare écrit l'explication dans <b>Pano › Gelen</b> et elle s'ouvre ici dans un nouvel onglet.`, `Fai una domanda; Muratus Fare scrive la spiegazione in <b>Pano › Gelen</b> e qui si apre in una nuova scheda.`, `Você pergunta algo; o Muratus Fare escreve a explicação em <b>Pano › Gelen</b> e ela abre aqui numa nova aba.`, `Вы спрашиваете — Muratus Fare пишет объяснение в <b>Pano › Gelen</b>, и оно открывается здесь в новой вкладке.`, `你提出问题；Muratus Fare 把说明写入 <b>Pano › Gelen</b>，并在这里以新标签页打开。`, `質問すると、Muratus Fare が説明を <b>Pano › Gelen</b> に書き、ここで新しいタブとして開きます。`],
    [`Sekme siz <b>✕</b> ile kapatana kadar kalır; kapatınca Arşiv'e gider.`, `A tab stays until you close it with <b>✕</b>; closed tabs go to the archive.`, `Ein Tab bleibt, bis Sie ihn mit <b>✕</b> schließen; danach kommt er ins Archiv.`, `La pestaña se queda hasta que la cierres con <b>✕</b>; al cerrarla va al archivo.`, `L'onglet reste jusqu'à ce que vous le fermiez avec <b>✕</b> ; il part alors aux archives.`, `La scheda resta finché non la chiudi con <b>✕</b>; poi va in archivio.`, `A aba fica até você fechá-la com <b>✕</b>; ao fechar, vai para o arquivo.`, `Вкладка остаётся, пока вы не закроете её <b>✕</b>; после этого она уходит в архив.`, `标签页会一直保留，直到你用 <b>✕</b> 关闭；关闭后进入存档。`, `タブは <b>✕</b> で閉じるまで残り、閉じるとアーカイブに移ります。`],
    [`<b>💾 Notlara kaydet</b> sekmeyi sağdaki notlara ve <b>Günlük</b> klasörüne yazar.`, `<b>💾 Save to notes</b> puts the tab in the notes on the right and in the <b>Günlük</b> (daily) folder.`, `<b>💾 In Notizen speichern</b> legt den Tab rechts in den Notizen und im Ordner <b>Günlük</b> (Tagebuch) ab.`, `<b>💾 Guardar en notas</b> guarda la pestaña en las notas de la derecha y en la carpeta <b>Günlük</b> (diario).`, `<b>💾 Enregistrer dans les notes</b> place l'onglet dans les notes à droite et dans le dossier <b>Günlük</b> (journal).`, `<b>💾 Salva nelle note</b> mette la scheda nelle note a destra e nella cartella <b>Günlük</b> (diario).`, `<b>💾 Salvar nas notas</b> guarda a aba nas notas à direita e na pasta <b>Günlük</b> (diário).`, `<b>💾 Сохранить в заметки</b> добавляет вкладку в заметки справа и в папку <b>Günlük</b> (дневник).`, `<b>💾 保存到笔记</b> 会把标签页存入右侧笔记和 <b>Günlük</b>（日志）文件夹。`, `<b>💾 メモに保存</b> でタブを右のメモと <b>Günlük</b>（日誌）フォルダーに保存します。`],
    [`<b>📎</b> ya da sürükle bırak: dosya <b>Pano › Ekler</b>'e kopyalanır; Muratus Fare'ye "bu dosyayı incele" deyin.`, `<b>📎</b> or drag and drop: the file is copied to <b>Pano › Ekler</b>; ask Muratus Fare to "review this file".`, `<b>📎</b> oder Drag & Drop: Die Datei wird nach <b>Pano › Ekler</b> kopiert; sagen Sie Muratus Fare „prüfe diese Datei“.`, `<b>📎</b> o arrastrar y soltar: el archivo se copia a <b>Pano › Ekler</b>; pide a Muratus Fare "revisa este archivo".`, `<b>📎</b> ou glisser-déposer : le fichier est copié dans <b>Pano › Ekler</b> ; dites à Muratus Fare « examine ce fichier ».`, `<b>📎</b> o trascina: il file viene copiato in <b>Pano › Ekler</b>; chiedi a Muratus Fare "esamina questo file".`, `<b>📎</b> ou arrastar e soltar: o arquivo é copiado para <b>Pano › Ekler</b>; peça ao Muratus Fare "analise este arquivo".`, `<b>📎</b> или перетаскивание: файл копируется в <b>Pano › Ekler</b>; скажите Muratus Fare «изучи этот файл».`, `<b>📎</b> 或拖放：文件会复制到 <b>Pano › Ekler</b>；对 Muratus Fare 说"查看这个文件"。`, `<b>📎</b> またはドラッグ＆ドロップ：ファイルは <b>Pano › Ekler</b> にコピーされます。Muratus Fare に「このファイルを調べて」と言ってください。`],
    [`Alttaki kutuya yazdıklarınız <b>Pano › Giden</b>'e kaydedilir; Muratus Fare'ye "panoya bak" deyin.`, `What you type in the box below is saved to <b>Pano › Giden</b>; ask Muratus Fare to "check the board".`, `Was Sie unten eingeben, wird in <b>Pano › Giden</b> gespeichert; sagen Sie Muratus Fare „schau auf die Tafel“.`, `Lo que escribes abajo se guarda en <b>Pano › Giden</b>; pide a Muratus Fare "mira el panel".`, `Ce que vous tapez en bas est enregistré dans <b>Pano › Giden</b> ; dites à Muratus Fare « regarde le tableau ».`, `Ciò che scrivi sotto viene salvato in <b>Pano › Giden</b>; chiedi a Muratus Fare "guarda la bacheca".`, `O que você escreve abaixo é salvo em <b>Pano › Giden</b>; peça ao Muratus Fare "veja o painel".`, `Всё, что вы пишете внизу, сохраняется в <b>Pano › Giden</b>; скажите Muratus Fare «посмотри на доску».`, `在下方输入框中写的内容会保存到 <b>Pano › Giden</b>；对 Muratus Fare 说"看看面板"。`, `下の欄に書いた内容は <b>Pano › Giden</b> に保存されます。Muratus Fare に「ボードを見て」と言ってください。`],
    [`<b>🌙 Bugün yeter</b> günün kısa özetini <b>Gün Sonu</b> klasörüne yazar; <b>📘 İlk bak</b> kuralları ve son özeti gösterir.`, `<b>🌙 Done for today</b> writes a short summary of the day to <b>Gün Sonu</b>; <b>📘 First look</b> shows the rules and the last summary.`, `<b>🌙 Genug für heute</b> schreibt eine kurze Tageszusammenfassung nach <b>Gün Sonu</b>; <b>📘 Zuerst lesen</b> zeigt die Regeln und die letzte Zusammenfassung.`, `<b>🌙 Basta por hoy</b> escribe un breve resumen del día en <b>Gün Sonu</b>; <b>📘 Leer primero</b> muestra las reglas y el último resumen.`, `<b>🌙 Fini pour aujourd'hui</b> écrit un court résumé de la journée dans <b>Gün Sonu</b> ; <b>📘 À lire d'abord</b> affiche les règles et le dernier résumé.`, `<b>🌙 Basta per oggi</b> scrive un breve riepilogo della giornata in <b>Gün Sonu</b>; <b>📘 Da leggere prima</b> mostra le regole e l'ultimo riepilogo.`, `<b>🌙 Chega por hoje</b> escreve um resumo curto do dia em <b>Gün Sonu</b>; <b>📘 Ler primeiro</b> mostra as regras e o último resumo.`, `<b>🌙 На сегодня хватит</b> записывает краткие итоги дня в <b>Gün Sonu</b>; <b>📘 Прочесть сначала</b> показывает правила и последние итоги.`, `<b>🌙 今天到此为止</b> 会把当天的简短总结写入 <b>Gün Sonu</b>；<b>📘 先看这里</b> 显示规则和最近的总结。`, `<b>🌙 今日はここまで</b> で一日の短いまとめを <b>Gün Sonu</b> に書きます。<b>📘 最初に読む</b> はルールと最新のまとめを表示します。`],
    [`Klasörler`, `Folders`, `Ordner`, `Carpetas`, `Dossiers`, `Cartelle`, `Pastas`, `Папки`, `文件夹`, `フォルダー`],
    [`Güncelleme GitHub'dan kendiliğinden kontrol edilir.`, `Updates are checked on GitHub automatically.`, `Updates werden automatisch auf GitHub geprüft.`, `Las actualizaciones se comprueban en GitHub automáticamente.`, `Les mises à jour sont vérifiées automatiquement sur GitHub.`, `Gli aggiornamenti vengono controllati su GitHub automaticamente.`, `As atualizações são verificadas no GitHub automaticamente.`, `Обновления проверяются на GitHub автоматически.`, `会自动在 GitHub 上检查更新。`, `更新は GitHub で自動的に確認されます。`],
    [`Şimdi bak`, `Check now`, `Jetzt prüfen`, `Comprobar ahora`, `Vérifier maintenant`, `Controlla ora`, `Verificar agora`, `Проверить сейчас`, `立即检查`, `今すぐ確認`],
    [`bakılıyor…`, `checking…`, `wird geprüft…`, `comprobando…`, `vérification…`, `controllo…`, `verificando…`, `проверка…`, `正在检查…`, `確認中…`],
    [`bakılamadı`, `could not check`, `Prüfung fehlgeschlagen`, `no se pudo comprobar`, `vérification impossible`, `controllo non riuscito`, `não foi possível verificar`, `не удалось проверить`, `无法检查`, `確認できませんでした`],
    [`güncel`, `up to date`, `aktuell`, `actualizado`, `à jour`, `aggiornato`, `atualizado`, `актуально`, `已是最新`, `最新です`],
    [`yeni sürüm var`, `new version available`, `neue Version verfügbar`, `nueva versión disponible`, `nouvelle version disponible`, `nuova versione disponibile`, `nova versão disponível`, `есть новая версия`, `有新版本`, `新しいバージョンがあります`],
    [`Akış`, `Flow`, `Ablauf`, `Flujo`, `Déroulement`, `Flusso`, `Fluxo`, `Порядок работы`, `流程`, `流れ`],
    [`Siz sorarsınız`, `You ask`, `Sie fragen`, `Tú preguntas`, `Vous demandez`, `Tu chiedi`, `Você pergunta`, `Вы спрашиваете`, `你提问`, `あなたが質問`],
    [`Muratus Fare Gelen'e yazar`, `Muratus Fare writes to Gelen`, `Muratus Fare schreibt nach Gelen`, `Muratus Fare escribe en Gelen`, `Muratus Fare écrit dans Gelen`, `Muratus Fare scrive in Gelen`, `Muratus Fare escreve em Gelen`, `Muratus Fare пишет в Gelen`, `Muratus Fare 写入 Gelen`, `Muratus Fare が Gelen に書く`],
    [`Pano yeni sekme açar`, `Pano opens a new tab`, `Pano öffnet einen neuen Tab`, `Pano abre una pestaña`, `Pano ouvre un onglet`, `Pano apre una scheda`, `Pano abre uma aba`, `Pano открывает вкладку`, `Pano 打开新标签页`, `Pano が新しいタブを開く`],
    [`Beğendiniz mi?`, `Like it?`, `Gefällt es?`, `¿Te gusta?`, `Ça vous plaît ?`, `Ti piace?`, `Gostou?`, `Нравится?`, `满意吗？`, `気に入った？`],
    [`Ertesi gün: İlk bak`, `Next day: First look`, `Am nächsten Tag: Zuerst lesen`, `Al día siguiente: Leer primero`, `Le lendemain : À lire d'abord`, `Il giorno dopo: Da leggere prima`, `No dia seguinte: Ler primeiro`, `На следующий день: Прочесть сначала`, `第二天：先看这里`, `翌日：最初に読む`],
    [`Hakkında`, `About`, `Über`, `Acerca de`, `À propos`, `Informazioni`, `Sobre`, `О программе`, `关于`, `このアプリについて`],
    [`klasör`, `folder`, `Ordner`, `carpeta`, `dossier`, `cartella`, `pasta`, `папка`, `文件夹`, `フォルダー`],
    [`Notlar şuraya yazılır:`, `Notes are saved to:`, `Notizen werden gespeichert in:`, `Las notas se guardan en:`, `Les notes sont enregistrées dans :`, `Le note vengono salvate in:`, `As notas são salvas em:`, `Заметки сохраняются в:`, `笔记保存到：`, `メモの保存先：`],
    [`klasörü aç`, `open folder`, `Ordner öffnen`, `abrir carpeta`, `ouvrir le dossier`, `apri cartella`, `abrir pasta`, `открыть папку`, `打开文件夹`, `フォルダーを開く`],
    [`Kaydediliyor…`, `Saving…`, `Wird gespeichert…`, `Guardando…`, `Enregistrement…`, `Salvataggio…`, `Salvando…`, `Сохранение…`, `正在保存…`, `保存中…`],
    [`Kaydedildi`, `Saved`, `Gespeichert`, `Guardado`, `Enregistré`, `Salvato`, `Salvo`, `Сохранено`, `已保存`, `保存しました`],
    [`Pano › Ekler'e kaydedildi`, `saved to Pano › Ekler`, `in Pano › Ekler gespeichert`, `guardado en Pano › Ekler`, `enregistré dans Pano › Ekler`, `salvato in Pano › Ekler`, `salvo em Pano › Ekler`, `сохранено в Pano › Ekler`, `已保存到 Pano › Ekler`, `Pano › Ekler に保存済み`],
    [`Pano › Giden'e kaydedildi`, `saved to Pano › Giden`, `in Pano › Giden gespeichert`, `guardado en Pano › Giden`, `enregistré dans Pano › Giden`, `salvato in Pano › Giden`, `salvo em Pano › Giden`, `сохранено в Pano › Giden`, `已保存到 Pano › Giden`, `Pano › Giden に保存済み`],
    [`Muratus Fare'ye "panoya bak" deyin`, `ask Muratus Fare to "check the board"`, `sagen Sie Muratus Fare „schau auf die Tafel“`, `pide a Muratus Fare "mira el panel"`, `dites à Muratus Fare « regarde le tableau »`, `chiedi a Muratus Fare "guarda la bacheca"`, `peça ao Muratus Fare "veja o painel"`, `скажите Muratus Fare «посмотри на доску»`, `对 Muratus Fare 说"看看面板"`, `Muratus Fare に「ボードを見て」と言ってください`],
    [`Kaydedilemedi`, `Could not save`, `Speichern fehlgeschlagen`, `No se pudo guardar`, `Échec de l'enregistrement`, `Salvataggio non riuscito`, `Não foi possível salvar`, `Не удалось сохранить`, `保存失败`, `保存できませんでした`],
    [`Not kaydedilemedi`, `Note could not be saved`, `Notiz konnte nicht gespeichert werden`, `No se pudo guardar la nota`, `Impossible d'enregistrer la note`, `Impossibile salvare la nota`, `Não foi possível salvar a nota`, `Не удалось сохранить заметку`, `笔记保存失败`, `メモを保存できませんでした`],
    [`Gün sonu kaydedilemedi`, `End of day could not be saved`, `Tagesabschluss konnte nicht gespeichert werden`, `No se pudo guardar el fin del día`, `Impossible d'enregistrer le résumé`, `Impossibile salvare il riepilogo`, `Não foi possível salvar o resumo`, `Не удалось сохранить итоги`, `今日总结保存失败`, `まとめを保存できませんでした`],
    [`Muratus Fare açılınca önce bunu okur`, `Muratus Fare reads this first when it starts`, `Muratus Fare liest das beim Start zuerst`, `Muratus Fare lee esto primero al iniciar`, `Muratus Fare lit ceci en premier au démarrage`, `Muratus Fare lo legge per primo all'avvio`, `O Muratus Fare lê isto primeiro ao iniciar`, `Muratus Fare читает это первым при запуске`, `Muratus Fare 启动时先读这个`, `Muratus Fare は起動時に最初にこれを読みます`],
    [`Kurallar`, `Rules`, `Regeln`, `Reglas`, `Règles`, `Regole`, `Regras`, `Правила`, `规则`, `ルール`],
    [`Son gün sonu özeti`, `Last end-of-day summary`, `Letzte Tageszusammenfassung`, `Último resumen del día`, `Dernier résumé de journée`, `Ultimo riepilogo giornaliero`, `Último resumo do dia`, `Последние итоги дня`, `最近的今日总结`, `最新の一日のまとめ`],
    [`Henüz gün sonu özeti yok.`, `No end-of-day summary yet.`, `Noch keine Tageszusammenfassung.`, `Todavía no hay resumen del día.`, `Pas encore de résumé de journée.`, `Ancora nessun riepilogo.`, `Ainda não há resumo do dia.`, `Итогов дня пока нет.`, `还没有今日总结。`, `まだ一日のまとめはありません。`],
    [`ertesi gün sadece buna bakılır`, `next day, only this is read`, `am nächsten Tag wird nur das gelesen`, `al día siguiente solo se lee esto`, `le lendemain, seul ceci est lu`, `il giorno dopo si legge solo questo`, `no dia seguinte só isto é lido`, `на следующий день читается только это`, `第二天只看这个`, `翌日はこれだけを読みます`],
    [`Bugün ne yaptık`, `What we did today`, `Was wir heute gemacht haben`, `Lo que hicimos hoy`, `Ce que nous avons fait aujourd'hui`, `Cosa abbiamo fatto oggi`, `O que fizemos hoje`, `Что мы сделали сегодня`, `今天做了什么`, `今日やったこと`],
    [`(bugün kaydedilmiş not yok)`, `(no notes saved today)`, `(heute keine Notizen gespeichert)`, `(hoy no se guardaron notas)`, `(aucune note enregistrée aujourd'hui)`, `(nessuna nota salvata oggi)`, `(nenhuma nota salva hoje)`, `(сегодня заметок нет)`, `（今天没有保存笔记）`, `（今日保存したメモはありません）`],
    [`Yarım kalan`, `Unfinished`, `Offen`, `Pendiente`, `En suspens`, `In sospeso`, `Pendente`, `Не завершено`, `未完成`, `未完了`],
    [`(Muratus Fare buraya yarım kalanları yazar)`, `(Muratus Fare writes unfinished items here)`, `(Muratus Fare trägt hier Offenes ein)`, `(Muratus Fare escribe aquí lo pendiente)`, `(Muratus Fare note ici ce qui reste)`, `(Muratus Fare scrive qui le cose in sospeso)`, `(O Muratus Fare escreve aqui o que ficou pendente)`, `(Muratus Fare записывает сюда незавершённое)`, `（Muratus Fare 会在这里写下未完成的事项）`, `（Muratus Fare が未完了の項目をここに書きます）`],
    [`Dil`, `Language`, `Sprache`, `Idioma`, `Langue`, `Lingua`, `Idioma`, `Язык`, `语言`, `言語`],
    [`Prototip: gerçek sürümde mu-ra OS > Günlük klasörüne yazılır`, `Saved to mu-ra OS › Günlük`, `In mu-ra OS › Günlük gespeichert`, `Guardado en mu-ra OS › Günlük`, `Enregistré dans mu-ra OS › Günlük`, `Salvato in mu-ra OS › Günlük`, `Salvo em mu-ra OS › Günlük`, `Сохранено в mu-ra OS › Günlük`, `已保存到 mu-ra OS › Günlük`, `mu-ra OS › Günlük に保存済み`],
  ];
  const HDR = {
    tr: ['Çalışma <span>Alanı</span>', 'Kayıtlı <span>Notlar</span>'],
    en: ['Work <span>Area</span>', 'Saved <span>Notes</span>'],
    de: ['Arbeits<span>bereich</span>', 'Gespeicherte <span>Notizen</span>'],
    es: ['Área de <span>trabajo</span>', 'Notas <span>guardadas</span>'],
    fr: ['Espace de <span>travail</span>', 'Notes <span>enregistrées</span>'],
    it: ['Area di <span>lavoro</span>', 'Note <span>salvate</span>'],
    pt: ['Área de <span>trabalho</span>', 'Notas <span>salvas</span>'],
    ru: ['Рабочая <span>область</span>', 'Сохранённые <span>заметки</span>'],
    zh: ['工作<span>区</span>', '已存<span>笔记</span>'],
    ja: ['作業<span>エリア</span>', '保存した<span>メモ</span>'],
  };

  /* ---------- Dil seçimi ---------- */
  const LKEY = 'muratusPano.dil';
  const kod = s => String(s || '').toLowerCase().slice(0, 2);
  let lang = null;
  try { lang = localStorage.getItem(LKEY); } catch (e) { }
  if (!COL.includes(lang)) {
    lang = null;
    for (const l of (navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language])) {
      if (COL.includes(kod(l))) { lang = kod(l); break; }
    }
    lang = lang || 'en';
  }
  const ci = COL.indexOf(lang);
  const D = new Map();
  if (lang === 'tr') D.set(R[R.length - 1][0], 'Kaydedildi: mu-ra OS › Günlük');
  else for (const r of R) {
    if (r.length !== COL.length) console.warn('i18n: eksik satır', r[0]);
    D.set(r[0], r[ci] || r[1] || r[0]);
  }
  const T = s => (D.has(s) ? D.get(s) : s);
  window.T = T; window.DIL = lang;
  document.documentElement.lang = lang;

  /* Ay adları: tarihleri seçilen dilde yaz */
  if (lang !== 'tr' && typeof ayAd !== 'undefined') {
    try {
      const f = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long' });
      for (let i = 0; i < 12; i++) {
        const p = f.formatToParts(new Date(2026, i, 15)).find(x => x.type === 'month');
        if (p) ayAd[i] = p.value;
      }
    } catch (e) { }
  }

  /* ---------- Sayfadaki yazıları çevir ---------- */
  const EMO = /^(\p{Extended_Pictographic}[\uFE0F\u200D\p{Extended_Pictographic}]*)\s+(.+)$/su;
  function tr(s) {
    if (D.has(s)) return D.get(s);
    if (lang === 'tr') return s;
    let m;
    if ((m = s.match(/^Şu an: (.*)$/s))) return T('Şu an:') + ' ' + tr(m[1]);
    if ((m = s.match(/^· (\d+) not$/))) return '· ' + m[1] + ' ' + T('not');
    if ((m = s.match(/^(.*) · (\d\d:\d\d)'de eklendi$/s))) return m[1] + ' · ' + T('eklendi') + ' ' + m[2];
    if ((m = s.match(EMO)) && D.has(m[2])) return m[1] + ' ' + D.get(m[2]);
    return s;
  }
  const SKIP = 'pre,code,.mermaid,svg,textarea,script,style,[data-noi18n],.nc p,.nc .nh b';
  const atla = el => !el || (!el.closest('button') && !!el.closest(SKIP));
  function metin(n) {
    const v = n.nodeValue, s = v.trim();
    if (!s || atla(n.parentElement)) return;
    const r = tr(s);
    if (r !== s) n.nodeValue = v.replace(s, () => r);
  }
  function oz(el) {
    if (!el.getAttribute) return;
    for (const a of ['placeholder', 'title']) {
      const v = el.getAttribute(a);
      if (v) { const r = tr(v); if (r !== v) el.setAttribute(a, r); }
    }
  }
  function gez(root) {
    if (root.nodeType === 3) return metin(root);
    if (root.nodeType !== 1) return;
    oz(root);
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT);
    let n; while ((n = w.nextNode())) { if (n.nodeType === 3) metin(n); else oz(n); }
  }

  const h = HDR[lang] || HDR.en;
  const wh = document.querySelector('.wbar .h'), nh = document.querySelector('.nbar .h');
  if (wh) wh.innerHTML = h[0];
  if (nh) nh.innerHTML = h[1];

  /* ---------- Dil menüsü ---------- */
  const st = document.createElement('style');
  st.textContent = `.dil{background:#0d0f12;color:var(--or2,#ffb36b);border:1px solid #3a2a1a;border-radius:8px;padding:5px 8px;font-size:12.5px;cursor:pointer;outline:none;font-family:inherit}
    .dil:hover{border-color:var(--or,#ff8a1f)} .dil option{background:#111;color:#eee}`;
  document.head.appendChild(st);
  const sel = document.createElement('select');
  sel.className = 'dil'; sel.title = T('Dil');
  sel.innerHTML = LANGS.map(([k, n]) => `<option value="${k}">🌐 ${n}</option>`).join('');
  sel.value = lang;
  sel.onchange = () => { try { localStorage.setItem(LKEY, sel.value); } catch (e) { } if (window.pano && window.pano.yenile) window.pano.yenile(); else location.reload(); };
  const rp = document.getElementById('replay');
  if (rp) rp.before(sel);

  if (lang !== 'tr' || D.size) {
    gez(document.body);
    new MutationObserver(ms => {
      for (const m of ms) {
        if (m.type === 'characterData') metin(m.target);
        else if (m.type === 'attributes') oz(m.target);
        else m.addedNodes.forEach(gez);
      }
    }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['title', 'placeholder'] });
  }
})();
