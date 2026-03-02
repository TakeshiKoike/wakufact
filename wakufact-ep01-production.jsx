import { useState } from "react";

const sections = [
  {
    id: "overview",
    title: "📋 制作概要",
    icon: "📋",
  },
  {
    id: "images",
    title: "🎨 画像生成",
    icon: "🎨",
  },
  {
    id: "voice",
    title: "🎙️ 音声生成",
    icon: "🎙️",
  },
  {
    id: "edit",
    title: "✂️ 編集手順",
    icon: "✂️",
  },
  {
    id: "export",
    title: "📤 書出し・投稿",
    icon: "📤",
  },
];

function App() {
  const [activeSection, setActiveSection] = useState("overview");

  const renderOverview = () => (
    <div>
      <div style={{ background: "linear-gradient(135deg, #ff6b35, #f7c948)", borderRadius: "12px", padding: "20px", marginBottom: "16px" }}>
        <h2 style={{ margin: 0, color: "#000", fontSize: "18px" }}>EP.01 バナナはベリー、イチゴはベリーじゃない</h2>
        <p style={{ margin: "6px 0 0", color: "#333", fontSize: "13px" }}>🍌 = Berry / 🍓 ≠ Berry</p>
      </div>

      <h3 style={h3Style}>制作スペック</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
        {[
          ["解像度", "1080×1920（9:16 縦型）"],
          ["尺", "40〜50秒"],
          ["フレームレート", "30fps"],
          ["必要画像数", "6〜8枚"],
          ["音声", "VOICEVOX（日本語）"],
          ["BGM", "フリー素材 or Suno AI"],
          ["字幕", "CapCut自動生成 + 手動調整"],
          ["制作時間目安", "初回2〜3時間 / 慣れたら45分"],
        ].map(([k, v], i) => (
          <div key={i} style={cardStyle}>
            <div style={{ fontSize: "10px", color: "#888" }}>{k}</div>
            <div style={{ fontSize: "13px", color: "#fff", marginTop: "2px" }}>{v}</div>
          </div>
        ))}
      </div>

      <h3 style={h3Style}>タイムライン構成</h3>
      <div style={{ background: "#1a1a2e", borderRadius: "10px", overflow: "hidden" }}>
        {[
          { time: "0:00-0:03", label: "🎣 フック", text: "「イチゴはベリーじゃない。でもバナナはベリー。」", color: "#ff6b35", img: "画像1: バナナ vs イチゴ対比" },
          { time: "0:03-0:10", label: "📖 導入", text: "植物学的「ベリー」の定義を説明", color: "#4fc3f7", img: "画像2: ベリーの定義インフォグラフィック" },
          { time: "0:10-0:20", label: "🔬 解説", text: "バナナが条件を満たす理由 / イチゴの種が外側", color: "#4fc3f7", img: "画像3: バナナ断面 / 画像4: イチゴ断面" },
          { time: "0:20-0:35", label: "😲 追加の驚き", text: "アボカド・トマト・キウイもベリー / ラズベリーは違う", color: "#ab47bc", img: "画像5: 意外なベリー一覧 / 画像6: ベリーじゃない一覧" },
          { time: "0:35-0:45", label: "🎯 オチ＋CTA", text: "「ストロベリーという名前自体がウソ」→ コメント誘導", color: "#7cb342", img: "画像7: まとめインフォグラフィック" },
        ].map((t, i) => (
          <div key={i} style={{ display: "flex", borderBottom: "1px solid #2a2a3a" }}>
            <div style={{ width: "80px", background: t.color + "22", padding: "12px 8px", textAlign: "center", flexShrink: 0 }}>
              <div style={{ fontSize: "11px", color: t.color, fontWeight: 700 }}>{t.time}</div>
              <div style={{ fontSize: "10px", color: "#aaa", marginTop: "2px" }}>{t.label}</div>
            </div>
            <div style={{ padding: "10px 12px", flex: 1 }}>
              <div style={{ fontSize: "13px", color: "#ddd" }}>{t.text}</div>
              <div style={{ fontSize: "11px", color: "#888", marginTop: "4px" }}>🖼️ {t.img}</div>
            </div>
          </div>
        ))}
      </div>

      <h3 style={h3Style}>制作フロー全体</h3>
      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
        {[
          "① 画像生成（ComfyUI + Flux）→ 6-8枚",
          "② 音声生成（VOICEVOX）→ 台本読み上げ",
          "③ BGM選定 or 生成（Suno AI / フリー素材）",
          "④ 編集（CapCut or DaVinci Resolve）",
          "⑤ 字幕追加（CapCut自動 + 手動調整）",
          "⑥ 最終チェック → 書出し",
          "⑦ 各プラットフォームに投稿",
        ].map((s, i) => (
          <div key={i} style={{ background: "#252540", borderRadius: "8px", padding: "10px 14px", fontSize: "13px", color: "#ccc", display: "flex", alignItems: "center", gap: "8px" }}>
            <span style={{ color: "#4fc3f7" }}>▸</span> {s}
          </div>
        ))}
      </div>
    </div>
  );

  const renderImages = () => (
    <div>
      <div style={{ background: "#1e2a1e", border: "1px solid #2a4a2a", borderRadius: "10px", padding: "14px", marginBottom: "16px" }}>
        <div style={{ fontSize: "12px", color: "#7cb342", fontWeight: 700 }}>💡 ツール設定</div>
        <p style={{ fontSize: "13px", color: "#ccc", margin: "6px 0 0" }}>
          ComfyUI Desktop + Flux.2（推奨） or Flux.1 [schnell]（軽量版）<br/>
          解像度: 1080×1920（9:16）/ ステップ数: 20-30 / CFG: 3.5-7.0
        </p>
      </div>

      <h3 style={h3Style}>生成する画像一覧 + プロンプト</h3>

      {[
        {
          num: 1,
          name: "フック画像: バナナ vs イチゴ対比",
          timing: "0:00-0:03",
          prompt: `A dramatic split-screen comparison, left side: a single bright yellow banana on a dark background with a green checkmark and text "BERRY", right side: a single red strawberry on dark background with a red X mark and text "NOT A BERRY", clean infographic style, high contrast, 9:16 vertical format, vibrant colors, professional food photography lighting`,
          negative: "blurry, low quality, watermark, text other than specified, multiple fruits, cluttered background",
          notes: "フック画像は最重要。3秒以内に「え？」と思わせるインパクト。テキストは後からCapCutで追加してもOK。",
        },
        {
          num: 2,
          name: "ベリーの定義インフォグラフィック",
          timing: "0:03-0:10",
          prompt: `A clean scientific infographic showing the botanical definition of a berry, cross-section diagram of a fruit with labels pointing to: single flower origin, seeds embedded in flesh, fleshy fruit wall, dark navy background, teal and gold accent colors, modern minimalist design, educational illustration style, 9:16 vertical`,
          negative: "childish, cartoon, cluttered, too many colors, blurry text",
          notes: "科学的だけど見やすいデザイン。ラベルテキストは生成後にCapCutで日本語を重ねる。",
        },
        {
          num: 3,
          name: "バナナの断面図",
          timing: "0:10-0:15",
          prompt: `A beautiful cross-section of a banana fruit, botanical illustration style, showing seeds inside the flesh clearly visible, soft warm lighting, cream and yellow color palette, macro photography aesthetic, clean dark background, scientific yet artistic, 9:16 vertical format`,
          negative: "rotten, brown, unappetizing, blurry, cartoon",
          notes: "バナナの中に種がある（野生種は種が目立つ）ことを視覚的に示す。",
        },
        {
          num: 4,
          name: "イチゴの断面図（種が外側）",
          timing: "0:15-0:20",
          prompt: `A stunning macro close-up of a strawberry, botanical illustration style, clearly showing the tiny seeds (achenes) on the OUTSIDE surface of the fruit, with arrows or highlights pointing to external seeds, red and green colors, clean dark background, scientific photography, 9:16 vertical format`,
          negative: "blurry, low detail, cartoon, seeds not visible",
          notes: "イチゴの種は外側＝ベリーの条件を満たさない、を視覚的に証明。",
        },
        {
          num: 5,
          name: "意外なベリー一覧",
          timing: "0:20-0:28",
          prompt: `A beautifully arranged flat lay photograph of surprising botanical berries: banana, avocado, tomato, kiwi, and grape, all arranged in a circle on a dark slate background, each with a small green checkmark icon, warm studio lighting, professional food photography, text space at top, 9:16 vertical format`,
          negative: "messy, cluttered, bad lighting, cartoon, low quality",
          notes: "「こいつらも実はベリー！」の驚き画像。後からテロップで「✅ ベリー」を重ねる。",
        },
        {
          num: 6,
          name: "ベリーじゃない一覧",
          timing: "0:28-0:35",
          prompt: `A flat lay photograph of fruits that are NOT botanical berries: raspberry, blackberry, and strawberry, arranged on dark slate background, each with a red X mark icon, cool blue-tinted lighting to contrast with the warm "berry" image, professional food photography, 9:16 vertical format`,
          negative: "warm lighting, green checkmarks, blurry, cartoon",
          notes: "画像5との対比で「❌ ベリーじゃない」。色温度を変えて視覚的に区別。",
        },
        {
          num: 7,
          name: "まとめ・オチ画像",
          timing: "0:35-0:45",
          prompt: `A bold graphic design showing the word "STRAWBERRY" with the "BERRY" part crossed out in red, surrounded by small fruit icons, playful yet clean design, dark background with neon-style accents, modern typography, humorous tone, 9:16 vertical format`,
          negative: "serious, boring, cluttered, low contrast",
          notes: "「ストロベリーという名前がウソ」をビジュアル化。CTA用の画像。コメント誘導テキストを重ねる。",
        },
      ].map((img) => (
        <div key={img.num} style={{ background: "#1a1a2e", borderRadius: "12px", padding: "16px", marginBottom: "12px", border: "1px solid #2a2a3a" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }}>
              <span style={{ background: "#0f3460", color: "#4fc3f7", borderRadius: "50%", width: "26px", height: "26px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "12px", fontWeight: 700 }}>{img.num}</span>
              <span style={{ color: "#fff", fontSize: "14px", fontWeight: 600 }}>{img.name}</span>
            </div>
            <span style={{ color: "#888", fontSize: "11px" }}>⏱ {img.timing}</span>
          </div>

          <div style={{ marginBottom: "8px" }}>
            <div style={{ fontSize: "11px", color: "#7cb342", fontWeight: 600, marginBottom: "4px" }}>✅ プロンプト（コピー用）</div>
            <div style={{ background: "#0a0a16", borderRadius: "6px", padding: "10px", fontSize: "12px", color: "#aaddaa", lineHeight: "18px", fontFamily: "monospace", wordBreak: "break-all" }}>
              {img.prompt}
            </div>
          </div>

          <div style={{ marginBottom: "8px" }}>
            <div style={{ fontSize: "11px", color: "#ef5350", fontWeight: 600, marginBottom: "4px" }}>❌ ネガティブプロンプト</div>
            <div style={{ background: "#1a0a0a", borderRadius: "6px", padding: "8px", fontSize: "12px", color: "#ffab91", fontFamily: "monospace" }}>
              {img.negative}
            </div>
          </div>

          <div style={{ fontSize: "12px", color: "#888", borderTop: "1px solid #2a2a3a", paddingTop: "8px" }}>
            💡 {img.notes}
          </div>
        </div>
      ))}

      <div style={{ background: "#252540", borderRadius: "10px", padding: "14px", marginTop: "8px" }}>
        <div style={{ fontSize: "12px", color: "#ffa726", fontWeight: 700, marginBottom: "6px" }}>⚡ バッチ生成のコツ</div>
        <div style={{ fontSize: "12px", color: "#ccc", lineHeight: "20px" }}>
          ▸ 各プロンプトで3〜5枚ずつ生成し、ベストを選ぶ<br/>
          ▸ Seedを固定して微調整すると統一感が出る<br/>
          ▸ 全画像のCFGとステップ数を揃えるとトーンが統一される<br/>
          ▸ 生成後にCanvaやCapCutでテキスト・アイコンを重ねる
        </div>
      </div>
    </div>
  );

  const renderVoice = () => (
    <div>
      <h3 style={h3Style}>音声生成: VOICEVOX</h3>
      <div style={{ background: "#1e2a1e", border: "1px solid #2a4a2a", borderRadius: "10px", padding: "14px", marginBottom: "16px" }}>
        <div style={{ fontSize: "12px", color: "#7cb342", fontWeight: 700 }}>推奨設定</div>
        <div style={{ fontSize: "13px", color: "#ccc", marginTop: "6px", lineHeight: "22px" }}>
          キャラクター: <strong style={{ color: "#fff" }}>青山龍星</strong>（落ち着いた男性声・雑学系に最適）<br/>
          代替: <strong style={{ color: "#fff" }}>四国めたん（ノーマル）</strong>（女性声・柔らかい印象）<br/>
          話速: <strong style={{ color: "#fff" }}>1.1〜1.2倍</strong>（テンポよく）<br/>
          イントネーション: <strong style={{ color: "#fff" }}>1.0</strong>（自然に）<br/>
          音量: <strong style={{ color: "#fff" }}>1.0</strong>
        </div>
      </div>

      <h3 style={h3Style}>台本（VOICEVOX入力用 / セクション分割）</h3>
      <p style={{ fontSize: "12px", color: "#888", marginBottom: "10px" }}>※各セクションごとに別々に生成して、編集で繋ぐのがベスト</p>

      {[
        {
          section: "セクション1: フック（0-3秒）",
          text: "イチゴはベリーじゃない。でもバナナはベリー。",
          voiceNote: "ゆっくりめ→「ベリー」で少し間を空ける。驚きのトーン。",
          color: "#ff6b35",
        },
        {
          section: "セクション2: 定義説明（3-10秒）",
          text: "植物学的にベリーの定義は、ひとつの花からひとつの果実ができ、種が果肉の中にあるものです。",
          voiceNote: "説明口調。淡々と。テンポは普通。",
          color: "#4fc3f7",
        },
        {
          section: "セクション3: バナナの説明（10-15秒）",
          text: "バナナはこの条件を完璧に満たします。",
          voiceNote: "「完璧に」を強調。短く言い切る。",
          color: "#4fc3f7",
        },
        {
          section: "セクション4: イチゴの説明（15-20秒）",
          text: "一方、イチゴの種は外側についています。だからベリーじゃない。",
          voiceNote: "「外側」を強調。「だから」の前に0.5秒の間。",
          color: "#4fc3f7",
        },
        {
          section: "セクション5: 追加の驚き（20-30秒）",
          text: "ちなみに、アボカド、トマト、キウイもベリーです。逆にラズベリー、ブラックベリーはベリーじゃありません。",
          voiceNote: "列挙は少しテンポアップ。「逆に」で間を取る。",
          color: "#ab47bc",
        },
        {
          section: "セクション6: オチ（30-40秒）",
          text: "つまりストロベリーという名前自体が、植物学的にはウソなんです。",
          voiceNote: "「ウソ」を少し強調。ユーモラスなトーン。",
          color: "#7cb342",
        },
        {
          section: "セクション7: CTA（40-45秒）",
          text: "あなたが思うベリーは何ですか？コメントで教えてください。",
          voiceNote: "フレンドリーなトーン。語尾を上げ気味に。",
          color: "#7cb342",
        },
      ].map((s, i) => (
        <div key={i} style={{ background: "#1a1a2e", borderRadius: "10px", padding: "14px", marginBottom: "8px", borderLeft: `4px solid ${s.color}` }}>
          <div style={{ fontSize: "11px", color: s.color, fontWeight: 700, marginBottom: "6px" }}>{s.section}</div>
          <div style={{ background: "#0a0a16", borderRadius: "6px", padding: "10px", fontSize: "14px", color: "#fff", lineHeight: "22px", marginBottom: "6px" }}>
            {s.text}
          </div>
          <div style={{ fontSize: "11px", color: "#888" }}>🎙️ {s.voiceNote}</div>
        </div>
      ))}

      <h3 style={h3Style}>BGM</h3>
      <div style={{ background: "#252540", borderRadius: "10px", padding: "14px" }}>
        <div style={{ fontSize: "13px", color: "#ccc", lineHeight: "22px" }}>
          <strong style={{ color: "#ffa726" }}>方法A: フリー素材</strong><br/>
          ▸ DOVA-SYNDROME → 「軽快」「好奇心」で検索<br/>
          ▸ 甘茶の音楽工房 → ポップ・コミカル系<br/>
          ▸ Pixabay Music → "curious" "fun facts" で検索<br/><br/>
          <strong style={{ color: "#ffa726" }}>方法B: Suno AI で生成</strong><br/>
          ▸ プロンプト例: <span style={{ fontFamily: "monospace", color: "#aaddaa" }}>"upbeat curious pop, fun facts educational video background music, 120bpm, cheerful, light percussion, no vocals"</span><br/>
          ▸ 45〜60秒で生成 → フェードイン・アウト調整<br/><br/>
          <strong style={{ color: "#ffa726" }}>音量バランス</strong><br/>
          ▸ BGM: -18〜-22dB（ナレーションの邪魔にならない程度）<br/>
          ▸ ナレーション: -6〜-3dB（メイン音声）<br/>
          ▸ SE（効果音）: -12dB前後
        </div>
      </div>

      <h3 style={h3Style}>効果音（SE）</h3>
      <div style={{ background: "#252540", borderRadius: "10px", padding: "14px" }}>
        <div style={{ fontSize: "13px", color: "#ccc", lineHeight: "22px" }}>
          ▸ フック時: 「ドン！」or 「ジャジャーン」系のインパクト音<br/>
          ▸ 驚きポイント: 「ピコーン！」系の気づき音<br/>
          ▸ テロップ出現時: 軽い「ポップ」音<br/>
          ▸ オチ: 「ジャーン」or コミカルな落ちSE<br/><br/>
          <strong style={{ color: "#ffa726" }}>入手先</strong>: 効果音ラボ（無料）、Pixabay Sound Effects
        </div>
      </div>
    </div>
  );

  const renderEdit = () => (
    <div>
      <h3 style={h3Style}>使用ツール</h3>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginBottom: "16px" }}>
        <div style={{ ...cardStyle, borderLeft: "3px solid #7cb342" }}>
          <div style={{ fontSize: "12px", color: "#7cb342", fontWeight: 700 }}>初心者向け</div>
          <div style={{ fontSize: "15px", color: "#fff", marginTop: "4px" }}>CapCut</div>
          <div style={{ fontSize: "11px", color: "#888", marginTop: "2px" }}>無料 / 自動字幕 / テンプレート豊富</div>
        </div>
        <div style={{ ...cardStyle, borderLeft: "3px solid #4fc3f7" }}>
          <div style={{ fontSize: "12px", color: "#4fc3f7", fontWeight: 700 }}>高品質向け</div>
          <div style={{ fontSize: "15px", color: "#fff", marginTop: "4px" }}>DaVinci Resolve</div>
          <div style={{ fontSize: "11px", color: "#888", marginTop: "2px" }}>無料 / プロ品質 / 学習コスト高め</div>
        </div>
      </div>

      <h3 style={h3Style}>CapCut 編集ステップ</h3>
      {[
        {
          step: 1,
          title: "プロジェクト作成",
          detail: "9:16（1080×1920）/ 30fps で新規プロジェクト作成",
        },
        {
          step: 2,
          title: "音声配置",
          detail: "VOICEVOXで生成した7つの音声ファイルを順番にタイムラインに配置。間に0.3〜0.5秒の無音を入れる。",
        },
        {
          step: 3,
          title: "画像配置",
          detail: "各音声セクションに合わせて画像を配置。Ken Burnsエフェクト（ゆっくりズーム）を適用するとプロっぽくなる。",
        },
        {
          step: 4,
          title: "トランジション追加",
          detail: "画像間にフェード or スライドトランジション（0.3秒）。派手すぎないシンプルなものを選ぶ。",
        },
        {
          step: 5,
          title: "テロップ・テキスト追加",
          detail: "フック部分は大きく太文字（フォント: Noto Sans JP Bold）。キーワードは色分け（ベリー=緑、バナナ=黄、イチゴ=赤）。",
        },
        {
          step: 6,
          title: "自動字幕生成",
          detail: "CapCutの「自動キャプション」機能を使用 → 生成後に誤字を手動修正。フォント: 太めのゴシック、白文字+黒縁取り。",
        },
        {
          step: 7,
          title: "BGM配置",
          detail: "BGMをタイムライン最下層に配置。音量 -20dB。冒頭と末尾に1秒のフェードイン・アウト。",
        },
        {
          step: 8,
          title: "SE配置",
          detail: "フック（0秒）にインパクトSE。驚きポイント（20秒・25秒）にピコーンSE。テロップ出現に合わせてポップSE。",
        },
        {
          step: 9,
          title: "最終調整",
          detail: "全体を通して再生し、音声・画像・テロップのタイミングを微調整。特にフック部分の3秒は何度もチェック。",
        },
      ].map((s) => (
        <div key={s.step} style={{ background: "#1a1a2e", borderRadius: "10px", padding: "14px", marginBottom: "6px", display: "flex", gap: "12px" }}>
          <div style={{ background: "#0f3460", color: "#4fc3f7", borderRadius: "50%", width: "28px", height: "28px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "13px", fontWeight: 700, flexShrink: 0 }}>
            {s.step}
          </div>
          <div>
            <div style={{ fontSize: "14px", color: "#fff", fontWeight: 600 }}>{s.title}</div>
            <div style={{ fontSize: "12px", color: "#aaa", marginTop: "4px", lineHeight: "18px" }}>{s.detail}</div>
          </div>
        </div>
      ))}

      <h3 style={h3Style}>テロップデザインガイド</h3>
      <div style={{ background: "#252540", borderRadius: "10px", padding: "14px" }}>
        <div style={{ fontSize: "13px", color: "#ccc", lineHeight: "22px" }}>
          <strong style={{ color: "#fff" }}>フォント:</strong> Noto Sans JP（Bold / Black）<br/>
          <strong style={{ color: "#fff" }}>サイズ:</strong> フック = 72pt / 通常テロップ = 36-42pt / 補足 = 24pt<br/>
          <strong style={{ color: "#fff" }}>色ルール:</strong><br/>
          ▸ キーワード（ベリー）→ <span style={{ color: "#7cb342" }}>■ 緑 #7cb342</span><br/>
          ▸ 驚き・否定（ベリーじゃない）→ <span style={{ color: "#ef5350" }}>■ 赤 #ef5350</span><br/>
          ▸ 数字・データ → <span style={{ color: "#ffa726" }}>■ オレンジ #ffa726</span><br/>
          ▸ 通常テキスト → <span style={{ color: "#fff" }}>■ 白 #ffffff</span> + 黒縁取り(3px)<br/>
          <strong style={{ color: "#fff" }}>位置:</strong> 画面下部1/3（視線の自然な位置）
        </div>
      </div>
    </div>
  );

  const renderExport = () => (
    <div>
      <h3 style={h3Style}>書出し設定</h3>
      <div style={{ background: "#252540", borderRadius: "10px", padding: "14px", marginBottom: "16px" }}>
        <div style={{ fontSize: "13px", color: "#ccc", lineHeight: "24px" }}>
          <strong style={{ color: "#fff" }}>形式:</strong> MP4 (H.264)<br/>
          <strong style={{ color: "#fff" }}>解像度:</strong> 1080×1920（9:16）<br/>
          <strong style={{ color: "#fff" }}>フレームレート:</strong> 30fps<br/>
          <strong style={{ color: "#fff" }}>ビットレート:</strong> 10-15 Mbps（高画質）<br/>
          <strong style={{ color: "#fff" }}>音声:</strong> AAC 320kbps
        </div>
      </div>

      <h3 style={h3Style}>プラットフォーム別 投稿設定</h3>
      {[
        {
          platform: "YouTube Shorts",
          color: "#ff0000",
          settings: [
            "タイトル: 🍌バナナはベリーだけど🍓イチゴはベリーじゃない #雑学 #wakufact",
            "説明文: 植物学的ベリーの定義を知ると、果物の見方が変わります！",
            "タグ: 雑学, 豆知識, バナナ, イチゴ, ベリー, 植物学, funfacts, trivia",
            "サムネ: フック画像（画像1）を使用",
            "公開設定: 予約投稿（19:00-21:00推奨）",
          ]
        },
        {
          platform: "TikTok",
          color: "#00f2ea",
          settings: [
            "キャプション: バナナがベリーでイチゴはベリーじゃないって知ってた？🍌✅🍓❌ #雑学 #豆知識 #おもしろ雑学 #wakufact #funfacts #berry",
            "カバー: 動画のフック部分（0:01付近）を選択",
            "投稿時間: 12:00-13:00 or 19:00-22:00",
            "コメント欄に自らCTAを投稿: 「皆はどの果物がベリーだと思ってた？🤔」",
          ]
        },
        {
          platform: "Instagram Reels",
          color: "#e4405f",
          settings: [
            "キャプション: 🍌=ベリー 🍓≠ベリー 植物学って面白い！\\n\\n#雑学 #豆知識 #ベリー #バナナ #イチゴ #サイエンス #おもしろい #wakufact #funfacts #didyouknow",
            "カバー: 最も目を引く画像（画像5 or 画像1）",
            "投稿時間: 18:00-21:00",
            "ストーリーズにも同時シェア",
          ]
        },
        {
          platform: "X（旧Twitter）",
          color: "#1da1f2",
          settings: [
            "ツイート: 🍌バナナ→ベリー ✅\\n🍓イチゴ→ベリーじゃない ❌\\n🥑アボカド→ベリー ✅\\n\\n植物学こわい。\\n\\n#雑学 #豆知識 #WakuFact",
            "動画を添付（1分以内なら自動再生される）",
            "投稿時間: 7:00-9:00（通勤時間帯）or 20:00-22:00",
          ]
        },
      ].map((p, i) => (
        <div key={i} style={{ background: "#1a1a2e", borderRadius: "10px", padding: "14px", marginBottom: "10px", borderLeft: `4px solid ${p.color}` }}>
          <div style={{ fontSize: "14px", color: p.color, fontWeight: 700, marginBottom: "8px" }}>{p.platform}</div>
          {p.settings.map((s, j) => (
            <div key={j} style={{ fontSize: "12px", color: "#ccc", marginBottom: "4px", lineHeight: "18px" }}>▸ {s}</div>
          ))}
        </div>
      ))}

      <h3 style={h3Style}>英語版の展開</h3>
      <div style={{ background: "#0f3460", borderRadius: "10px", padding: "14px" }}>
        <div style={{ fontSize: "13px", color: "#ccc", lineHeight: "22px" }}>
          <strong style={{ color: "#4fc3f7" }}>音声:</strong> ElevenLabs（$5/月）で英語ナレーション生成<br/>
          <strong style={{ color: "#4fc3f7" }}>字幕:</strong> 英語テロップに差し替え<br/>
          <strong style={{ color: "#4fc3f7" }}>画像:</strong> 同じ画像を再利用（テキスト部分のみ英語化）<br/>
          <strong style={{ color: "#4fc3f7" }}>タイミング:</strong> 日本語版投稿の翌日に英語版投稿<br/>
          <strong style={{ color: "#4fc3f7" }}>投稿先:</strong> 同じアカウント or 別アカウント（後者推奨）
        </div>
      </div>

      <h3 style={h3Style}>投稿後チェックリスト</h3>
      <div style={{ background: "#252540", borderRadius: "10px", padding: "14px" }}>
        {[
          "24時間以内のコメントに全返信する（エンゲージメント向上）",
          "投稿後3時間の視聴数・離脱率をチェック",
          "他プラットフォームでクロスプロモーション投稿",
          "ストーリーズ/コミュニティ投稿で追加露出",
          "翌日: インサイト分析 → 次回改善点をメモ",
        ].map((c, i) => (
          <div key={i} style={{ display: "flex", gap: "8px", marginBottom: "6px" }}>
            <span style={{ color: "#4fc3f7" }}>□</span>
            <span style={{ fontSize: "13px", color: "#ccc" }}>{c}</span>
          </div>
        ))}
      </div>
    </div>
  );

  const h3Style = { color: "#4fc3f7", fontSize: "15px", margin: "20px 0 10px", fontWeight: 700 };
  const cardStyle = { background: "#252540", borderRadius: "8px", padding: "10px" };

  return (
    <div style={{ fontFamily: "'Segoe UI', 'Hiragino Sans', sans-serif", background: "#0f0f1a", color: "#e0e0e0", minHeight: "100vh" }}>
      <div style={{ background: "linear-gradient(135deg, #ff6b35 0%, #f7c948 100%)", padding: "24px 20px 12px" }}>
        <h1 style={{ margin: 0, fontSize: "20px", fontWeight: 800, color: "#000" }}>🎬 WakuFact EP.01 制作ガイド</h1>
        <p style={{ margin: "4px 0 0", color: "#333", fontSize: "12px" }}>バナナはベリー、イチゴはベリーじゃない — 完全制作マニュアル</p>
      </div>

      <div style={{ display: "flex", borderBottom: "1px solid #2a2a3a", background: "#13131f", overflowX: "auto" }}>
        {sections.map((s) => (
          <button key={s.id} onClick={() => setActiveSection(s.id)} style={{
            padding: "10px 12px", border: "none", whiteSpace: "nowrap",
            borderBottom: activeSection === s.id ? "3px solid #ff6b35" : "3px solid transparent",
            background: "transparent", color: activeSection === s.id ? "#ff6b35" : "#888",
            cursor: "pointer", fontSize: "12px", fontWeight: activeSection === s.id ? 700 : 400,
          }}>{s.icon} {s.title.replace(s.icon + " ", "")}</button>
        ))}
      </div>

      <div style={{ padding: "16px", maxWidth: "900px", margin: "0 auto" }}>
        {activeSection === "overview" && renderOverview()}
        {activeSection === "images" && renderImages()}
        {activeSection === "voice" && renderVoice()}
        {activeSection === "edit" && renderEdit()}
        {activeSection === "export" && renderExport()}
      </div>
    </div>
  );
}

export default App;
