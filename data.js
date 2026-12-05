/* ==========================================================================
   アプリ開発技術アトラス (App Development Engineering Atlas) — Data Catalog
   Comprehensive structured datasets for:
   - Hero Stack Explorer
   - Mobile Code Comparison Workbench
   - Comparison Matrices (Mobile / Business / Game / DB & Cloud)
   - Reference Architectures (6 production blueprints)
   - 20-Question Engineering Mastery Quiz
   - 66-Term Engineering Glossary
   - Global Search Index
   ========================================================================== */

window.ATLAS_DATA = (function () {
  "use strict";

  const heroStacks = {
    mobile: {
      label: "スマホアプリ",
      domainClass: "mobile",
      summary: "60/120fpsの滑らかなタッチUX・省電力・オフライン耐性・OSセンサー統合とストア審査対応が要。",
      layers: [
        {
          id: "m-ui",
          layer: "01 UI / View",
          techs: "SwiftUI · Jetpack Compose · Flutter · React Native",
          metric: "8.3–16.6ms",
          detail: "宣言的UIツリーと差分更新エンジンで画面を描画。120Hz（ProMotion/LTPO）端末では1フレーム8.3ms以内にレイアウトと描画を完結させる必要がある。",
          tags: ["宣言的UI", "Impeller / Metal", "Fabric / JSI", "アクセシビリティ"]
        },
        {
          id: "m-arch",
          layer: "02 状態・設計",
          techs: "MVVM · MVI · TCA · Riverpod · Clean Architecture",
          metric: "単方向データ流",
          detail: "UI状態を一方向（Unidirectional Data Flow）で管理し、画面回転・バックグラウンド復帰・プロセスキル時の状態復元を破綻させない設計が不可欠。",
          tags: ["StateFlow", "Combine", "Async/Await", "DI (Hilt / Swinject)"]
        },
        {
          id: "m-local",
          layer: "03 端末データ",
          techs: "SQLite · Room · SwiftData · Keychain / Keystore",
          metric: "Offline-First",
          detail: "地下鉄や機内などオフライン環境でも即座に応答するため、ローカルDBをSSOT（単一信頼源）とし、認証トークンはOSハードウェア保護領域へ保管する。",
          tags: ["差分同期", "暗号化ストレージ", "キャッシュ制御", "WorkManager"]
        },
        {
          id: "m-os",
          layer: "04 OS連携・通知",
          techs: "APNs · FCM · Deep Link · StoreKit 2 · 生体認証",
          metric: "権限・課金",
          detail: "プッシュ通知・Universal Links/App Links・位置情報・カメラ・NFC・アプリ内課金（IAP）とレシート検証をOSガイドラインに沿って統合する。",
          tags: ["WidgetKit", "Live Activities", "Passkeys", "BLE / NFC"]
        },
        {
          id: "m-ops",
          layer: "05 配信・監視",
          techs: "Fastlane · EAS · TestFlight · Crashlytics · Sentry",
          metric: "段階ロールアウト",
          detail: "コード署名・Provisioning Profile管理・App Store / Google Play審査自動化・クラッシュ率（Crash-free users 99.8%+）とANR監視をCI/CDで回す。",
          tags: ["段階配信", "Feature Flags", "OTA更新", "ANR監視"]
        }
      ]
    },
    business: {
      label: "業務用アプリ",
      domainClass: "business",
      summary: "データ整合性（ACID）・複雑な業務ドメインの表現・厳格な認可と監査・10年続く保守性が最優先。",
      layers: [
        {
          id: "b-ui",
          layer: "01 業務UI",
          techs: "TypeScript · React / Next.js · Vue · WPF · Tauri",
          metric: "高速入力・一覧",
          detail: "数万件グリッドの仮想スクロール、キーボード操作中心の高速伝票入力、入力バリデーション、帳票プレビュー、マルチウィンドウ対応が求められる。",
          tags: ["TypeScript厳格型", "TanStack Table", "WinUI 3 / Tauri", "WCAG対応"]
        },
        {
          id: "b-api",
          layer: "02 API / 業務層",
          techs: "Spring Boot · ASP.NET Core · Go · FastAPI · NestJS",
          metric: "型安全・冪等性",
          detail: "OpenAPI/GraphQL/gRPCによるスキーマ駆動開発と、ネットワーク再送でも二重計上を起こさない冪等キー（Idempotency-Key）設計を徹底する。",
          tags: ["DDD", "モジュラーモノリス", "BFF", "OpenAPI / gRPC"]
        },
        {
          id: "b-db",
          layer: "03 DB・整合性",
          techs: "PostgreSQL · Oracle · SQL Server · Redis · Kafka",
          metric: "ACID・排他制御",
          detail: "在庫引当・決済・会計仕訳での競合を防ぐ楽観/悲観ロック、適切な分離レベル、実行計画チューニング、夜間バッチ・帳票PDF/Excel出力を担う。",
          tags: ["トランザクション", "実行計画", "Read Replica", "Outboxパターン"]
        },
        {
          id: "b-sec",
          layer: "04 認証・統制",
          techs: "OIDC · SAML SSO · OAuth 2.1 · RBAC / ABAC · 監査ログ",
          metric: "ゼロトラスト",
          detail: "Entra IDやOkta連携のシングルサインオン、部署・役職・データ単位の細粒度権限管理、改ざん不能な操作監査ログ、OWASP準拠の脆弱性対策を実装。",
          tags: ["マルチテナント", "RLS行レベル制御", "KMS暗号化", "個人情報保護"]
        },
        {
          id: "b-ops",
          layer: "05 運用・SRE",
          techs: "Docker · Kubernetes · Terraform · OpenTelemetry",
          metric: "SLO 99.95%+",
          detail: "Blue-Green/Canary無停止デプロイ、IaCによる環境再現性、分散トレーシングとメトリクス監視、RPO/RTOを満たすバックアップ＆災害復旧（DR）。",
          tags: ["CI/CD", "IaC", "構造化ログ", "DR / BCP"]
        }
      ]
    },
    game: {
      label: "ゲームアプリ",
      domainClass: "game",
      summary: "リアルタイム物理・3D/2D描画最適化・メモリとGC制御・低遅延マルチプレイとライブ運営の総合格闘技。",
      layers: [
        {
          id: "g-engine",
          layer: "01 エンジン・基盤",
          techs: "Unity (C#) · Unreal Engine 5 (C++) · Godot 4 · WebGPU",
          metric: "60–120fps常時",
          detail: "シーン管理・アセットパイプライン・クロスプラットフォームビルド（iOS/Android/PC/Console/Web）を統合。大規模ではDOTS/ECSでキャッシュ効率を極限化する。",
          tags: ["ECS / DOD", "FixedUpdate", "Input System", "Addressables"]
        },
        {
          id: "g-sim",
          layer: "02 物理・ゲームAI",
          techs: "PhysX · Jolt · Box2D · NavMesh · Behavior Tree",
          metric: "決定論・低計算",
          detail: "固定タイムステップで再現性のある衝突判定（AABB/GJK/BVH）と剛体演算を行い、敵AIはFSM・Behavior Tree・GOAP・A*経路探索で自然な振る舞いを実現。",
          tags: ["固定ステップ", "空間分割BVH", "A*経路探索", "アニメーション遷移"]
        },
        {
          id: "g-gfx",
          layer: "03 描画・GPU",
          techs: "HLSL / GLSL / WGSL · PBR · Nanite · Lumen · URP",
          metric: "Draw Call最小化",
          detail: "MVP行列変換→頂点/フラグメントシェーダー→シャドウ・ポストプロセスを実行。GPUインスタンシング・LOD・オクルージョンカリング・テクスチャ圧縮で発熱と描画負荷を抑える。",
          tags: ["シェーダー", "ASTC / BC7", "オブジェクトプール", "GCスパイク防止"]
        },
        {
          id: "g-net",
          layer: "04 マルチプレイ",
          techs: "UDP / QUIC · Photon · Agones · GGPOロールバック",
          metric: "RTT 20–80ms",
          detail: "サーバー権威型でチートを防ぎつつ、クライアント予測・サーバーリコンシリエーション・エンティティ補間により通信遅延を感じさせない操作感を実現する。",
          tags: ["クライアント予測", "ラグ補償", "マッチメイキング", "帯域圧縮"]
        },
        {
          id: "g-live",
          layer: "05 ライブ運営",
          techs: "PlayFab · Firebase · CDNアセット配信 · チート対策",
          metric: "無停止イベント",
          detail: "ガチャ/課金のサーバー側検証、差分アセットDL、マスターデータ動的更新、A/Bテスト、メモリ改ざん検知・異常スコア検知で長期運営を支える。",
          tags: ["課金検証", "マスター配信", "テレメトリ", "経済バランス分析"]
        }
      ]
    }
  };

  const mobileCodeSamples = {
    swiftui: {
      title: "SwiftUI (iOS Native · Swift 6)",
      file: "TaskListView.swift",
      code: `import SwiftUI
import Observation

@Observable @MainActor
final class TaskStore {
    var tasks: [TaskItem] = []
    var isSyncing = false

    func refresh() async {
        isSyncing = true
        defer { isSyncing = false }
        // Swift Concurrencyで非同期取得＆MainActorへ安全に反映
        if let latest = try? await TaskAPI.fetchLatest() {
            tasks = latest
        }
    }
}

struct TaskListView: View {
    @State private var store = TaskStore()

    var body: some View {
        List(store.tasks) { item in
            TaskRow(item: item)
        }
        .refreshable { await store.refresh() }
        .task { await store.refresh() }
    }
}`,
      heading: "iOSネイティブ設計のポイント",
      points: [
        "<strong>@Observable & @MainActor</strong>: Swift 6の厳格なデータ競合チェック（Strict Concurrency）により、バックグラウンドスレッドからUIを触るバグをコンパイル時に排除します。",
        "<strong>値型（struct）のViewツリー</strong>: View自体は軽量な構造体で、状態変化時にSwiftUIランタイムが最小差分のみMetal描画層へ反映します。",
        "<strong>OS新機能の初日対応</strong>: Live Activities、WidgetKit、VisionOS、Apple Intelligence連携など最新SDKへ遅延なくアクセスできます。"
      ]
    },
    compose: {
      title: "Jetpack Compose (Android Native · Kotlin)",
      file: "TaskListScreen.kt",
      code: `@HiltViewModel
class TaskViewModel @Inject constructor(
    private val repo: TaskRepository
) : ViewModel() {
    // Room(ローカルDB)をSSOTとしてStateFlowへ公開
    val uiState: StateFlow<TaskUiState> = repo.observeTasks()
        .map { TaskUiState.Ready(it) }
        .stateIn(viewModelScope, SharingStarted.WhileSubscribed(5_000), TaskUiState.Loading)

    fun sync() = viewModelScope.launch { repo.refreshFromRemote() }
}

@Composable
fun TaskListScreen(vm: TaskViewModel = hiltViewModel()) {
    val state by vm.uiState.collectAsStateWithLifecycle()
    when (val s = state) {
        is TaskUiState.Loading -> CircularProgressIndicator()
        is TaskUiState.Ready -> LazyColumn {
            items(s.items, key = { it.id }) { item -> TaskRow(item) }
        }
    }
}`,
      heading: "Androidネイティブ設計のポイント",
      points: [
        "<strong>collectAsStateWithLifecycle</strong>: 画面がバックグラウンドへ回った瞬間にFlow収集を自動停止し、バッテリー消費とメモリリークを防ぎます。",
        "<strong>Offline-First (Room + Flow)</strong>: ローカルSQLite（Room）の変更をリアクティブに購読するため、通信断でも画面が即座に表示されます。",
        "<strong>スマートなRecomposition</strong>: 不変データクラスと安定した`key`指定により、変更された行だけを再コンポーズして60/120fpsを維持します。"
      ]
    },
    flutter: {
      title: "Flutter (Cross-Platform · Dart + Impeller)",
      file: "task_list_page.dart",
      code: `final tasksProvider = AsyncNotifierProvider<TasksNotifier, List<TaskItem>>(
  TasksNotifier.new,
);

class TasksNotifier extends AsyncNotifier<List<TaskItem>> {
  @override
  Future<List<TaskItem>> build() => ref.read(taskRepoProvider).fetchAll();

  Future<void> refresh() async {
    state = const AsyncLoading();
    state = await AsyncValue.guard(() => ref.read(taskRepoProvider).sync());
  }
}

class TaskListPage extends ConsumerWidget {
  const TaskListPage({super.key});

  @override
  Widget build(BuildContext context, WidgetRef ref) {
    final asyncTasks = ref.watch(tasksProvider);
    return asyncTasks.when(
      loading: () => const Center(child: CircularProgressIndicator()),
      error: (err, _) => ErrorRetryView(error: err),
      data: (items) => ListView.builder(
        itemCount: items.length,
        itemBuilder: (_, i) => TaskTile(item: items[i]),
      ),
    );
  }
}`,
      heading: "Flutter設計のポイント",
      points: [
        "<strong>独自描画エンジン（Impeller）</strong>: OS標準UI部品に依存せずGPUへ直接描画するため、iOS/Android間でピクセル単位の一貫したUIと高速アニメーションを両立します。",
        "<strong>AOTネイティブコンパイル</strong>: リリース時はARMマシン語へ事前コンパイルされ、JSブリッジを介さず高速に動作します。",
        "<strong>Riverpodによる型安全DI＆状態管理</strong>: `AsyncValue.when` で読み込み・エラー・成功の3状態を網羅的にハンドルできます。"
      ]
    },
    reactnative: {
      title: "React Native (New Architecture · Fabric / JSI)",
      file: "TaskListScreen.tsx",
      code: `import { FlashList } from "@shopify/flash-list";
import { useQuery } from "@tanstack/react-query";
import { View, Text, RefreshControl } from "react-native";

export function TaskListScreen() {
  const { data = [], isRefetching, refetch } = useQuery({
    queryKey: ["tasks"],
    queryFn: fetchTasksFromApi,
    staleTime: 60_000,
  });

  return (
    <FlashList
      data={data}
      estimatedItemSize={72}
      keyExtractor={(item) => item.id}
      refreshControl={
        <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
      }
      renderItem={({ item }) => (
        <View style={{ padding: 14 }}>
          <Text style={{ fontWeight: "700" }}>{item.title}</Text>
        </View>
      )}
    />
  );
}`,
      heading: "React Native (New Architecture) のポイント",
      points: [
        "<strong>JSI + Fabric + TurboModules</strong>: 旧来の非同期JSONブリッジを廃止し、C++経由でJavaScript（Hermes）からネイティブオブジェクトを直接・同期呼び出し可能になりました。",
        "<strong>Web開発チームとの資産共有</strong>: TypeScript・React・TanStack Queryの知見やビジネスロジックをWebフロントエンドと共有できます。",
        "<strong>Expo + EASエコシステム</strong>: ネイティブビルド自動化や審査不要のJSパッチ配信（EAS Update）でリリース回転率を高められます。"
      ]
    }
  };

  const comparisonTables = {
    mobile: {
      title: "スマホアプリ開発フレームワーク徹底比較",
      headers: ["技術 / FW", "言語", "描画方式", "描画性能", "コード共有", "最適なユースケース"],
      rows: [
        {
          name: "SwiftUI / UIKit",
          sub: "iOS Native",
          lang: "Swift 6",
          render: "OS純正 (Metal / CoreAnimation)",
          perf: 5,
          share: "iOS系のみ",
          useCase: "OS最新機能（ARKit / Widget / VisionOS）、極限の省電力・操作感が必須の主力アプリ"
        },
        {
          name: "Jetpack Compose",
          sub: "Android Native",
          lang: "Kotlin",
          render: "OS純正 (Skia / Vulkan)",
          perf: 5,
          share: "Androidのみ",
          useCase: "ハードウェア制御（NFC/BLE/業務ハンディ）、Material You完全準拠、長期運用ネイティブ"
        },
        {
          name: "Flutter",
          sub: "Google OSS",
          lang: "Dart (AOT)",
          render: "独自GPU描画 (Impeller)",
          perf: 5,
          share: "UI含む 90%+",
          useCase: "ブランド統一UIをiOS/Android同時展開したいスタートアップ〜大企業アプリ全般"
        },
        {
          name: "React Native",
          sub: "Meta / Expo",
          lang: "TypeScript",
          render: "ネイティブUI + Fabric/JSI",
          perf: 4,
          share: "UI含む 85%+",
          useCase: "React/Next.jsチームがWebとモバイルを横断開発するプロダクト・EC・SNS"
        },
        {
          name: "Kotlin Multiplatform",
          sub: "JetBrains",
          lang: "Kotlin",
          render: "UIネイティブ（or Compose MP）",
          perf: 5,
          share: "ロジック 70%+",
          useCase: "iOS/Android各々の純正UI品質を保ちつつ、通信・DB・業務ロジックだけ共有したい案件"
        },
        {
          name: "Capacitor / PWA",
          sub: "Webベース",
          lang: "TypeScript / HTML",
          render: "WKWebView / Chromium",
          perf: 3,
          share: "Web含め 95%+",
          useCase: "既存Webアプリの迅速なアプリ化、社内業務ツール、軽量な情報閲覧・申請アプリ"
        }
      ]
    },
    business: {
      title: "業務用アプリ（Web・バックエンド・デスクトップ）技術比較",
      headers: ["技術スタック", "主な領域", "型安全・設計力", "開発速度", "強み", "採用が多い現場"],
      rows: [
        {
          name: "React / Next.js + TypeScript",
          sub: "Webフロント",
          lang: "フロント / BFF",
          render: "非常に高い (TS)",
          perf: 4,
          share: "最大エコシステム・SSR/RSC",
          useCase: "BtoB SaaS、管理画面、複雑なダッシュボード、顧客ポータル"
        },
        {
          name: "Java + Spring Boot",
          sub: "基幹バックエンド",
          lang: "API / バッチ",
          render: "極めて高い",
          perf: 4,
          share: "トランザクション・長期安定・人材豊富",
          useCase: "金融・保険・物流・大規模基幹システム・長期保守案件"
        },
        {
          name: "C# + ASP.NET Core / WPF",
          sub: "Web / Windows業務",
          lang: "フルスタック / Desktop",
          render: "極めて高い",
          perf: 5,
          share: "高スループット・AD/Entra ID親和性",
          useCase: "Windows端末中心の社内基幹、製造業・医療・会計デスクトップアプリ"
        },
        {
          name: "Go (Echo / Connect-RPC)",
          sub: "マイクロサービス",
          lang: "API / インフラ",
          render: "高い (シンプル)",
          perf: 5,
          share: "軽量並列処理・単一バイナリ・低メモリ",
          useCase: "高トラフィックAPIゲートウェイ、決済連携、分散ワーカー、SREツール"
        },
        {
          name: "Python + FastAPI / Django",
          sub: "データ・AI業務",
          lang: "API / ML連携",
          render: "中〜高 (Pydantic)",
          perf: 4,
          share: "AI/LLM・データ分析資産との直結",
          useCase: "社内AI業務支援、需要予測・BI連携アプリ、高速PoC〜中規模SaaS"
        },
        {
          name: "Tauri (Rust) / Electron",
          sub: "クロスデスクトップ",
          lang: "Win / macOS / Linux",
          render: "高い (TS + Rust)",
          perf: 4,
          share: "Web UI資産＋ローカルファイル/OS連携",
          useCase: "オフライン動作が必要な高機能クライアント、開発ツール、マルチOS業務端末"
        },
        {
          name: "kintone / Power Platform",
          sub: "ローコード基盤",
          lang: "社内ワークフロー",
          render: "テンプレート管理",
          perf: 5,
          share: "数日で業務アプリ構築・現場主導改善",
          useCase: "稟議・申請・顧客台帳・脱Excelプロジェクト（複雑処理はAPI拡張）"
        }
      ]
    },
    game: {
      title: "ゲームエンジン・描画基盤 徹底比較",
      headers: ["エンジン / 基盤", "主要言語", "2D / 3D適性", "描画・性能", "ライセンス傾向", "代表的な得意ジャンル"],
      rows: [
        {
          name: "Unity",
          sub: "URP / HDRP / DOTS",
          lang: "C#",
          render: "2D◎ / 3D◎ / Mobile最強",
          perf: 4,
          share: "売上連動（Personal無料枠あり）",
          useCase: "スマホゲーム全般（ソシャゲ・カジュアル）、インディー2D/3D、XR/メタバース"
        },
        {
          name: "Unreal Engine 5",
          sub: "Nanite / Lumen",
          lang: "C++ / Blueprint",
          render: "ハイエンド3D◎◎",
          perf: 5,
          share: "総売上100万ドル超で5%ロイヤリティ",
          useCase: "AAA級3Dアクション・オープンワールド・FPS・フォトリアル映像制作"
        },
        {
          name: "Godot 4",
          sub: "Forward+ / Vulkan",
          lang: "GDScript / C#",
          render: "2D◎◎ / 軽量3D○",
          perf: 4,
          share: "完全無料・MITライセンス",
          useCase: "インディー2Dアクション/RPG、個人〜小規模開発、ライセンス制約を避けたい企画"
        },
        {
          name: "Cocos Creator",
          sub: "軽量クロスエンジン",
          lang: "TypeScript",
          render: "2D◎ / 軽量HTML5◎",
          perf: 4,
          share: "オープンソース無料",
          useCase: "LINE/WeChatミニゲーム、Webブラウザ軽量ゲーム、2Dモバイルパズル"
        },
        {
          name: "Three.js / Babylon.js / WebGPU",
          sub: "ブラウザ直接実行",
          lang: "TypeScript / WGSL",
          render: "Web 3D・DL不要",
          perf: 3,
          share: "完全無料 (MIT / Apache)",
          useCase: "URLクリック即プレイのWebゲーム、3Dコンフィギュレータ、教育シミュレーター"
        },
        {
          name: "Bevy / 自作エンジン",
          sub: "純ECS / 低レイヤ",
          lang: "Rust / C++",
          render: "完全カスタム制御",
          perf: 5,
          share: "MIT / Apache（独自資産）",
          useCase: "数万体シミュレーション、独自ハード最適化、エンジン内製力を持つスタジオ"
        }
      ]
    },
    infra: {
      title: "データベース・クラウド・メッセージング選定マトリクス",
      headers: ["カテゴリ / 製品", "データモデル", "整合性・特性", "スケーラビリティ", "主な役割", "選定時の注意点"],
      rows: [
        {
          name: "PostgreSQL",
          sub: "RDBの事実上標準",
          lang: "リレーショナル + JSONB + pgvector",
          render: "厳格ACID / MVCC",
          perf: 4,
          share: "業務マスター・トランザクション・ベクトル検索",
          useCase: "迷ったら第一候補。大規模書き込み時はパーティショニングやコネクションプール必須"
        },
        {
          name: "Redis / Valkey",
          sub: "インメモリKVS",
          lang: "KV / Sorted Set / Stream",
          render: "サブミリ秒応答",
          perf: 5,
          share: "キャッシュ・セッション・ゲームランキング・レート制限",
          useCase: "揮発前提で設計する。永続データ本体（SSOT）の代替にはしない"
        },
        {
          name: "DynamoDB / Firestore",
          sub: "マネージドNoSQL",
          lang: "ドキュメント / ワイドKV",
          render: "水平自動スケール",
          perf: 5,
          share: "ゲームユーザー状態・モバイルリアルタイム同期・大規模ログ",
          useCase: "アクセスパターン事前設計が命。複雑な結合（JOIN）やアドホック集計には不向き"
        },
        {
          name: "Apache Kafka / Pub/Sub",
          sub: "イベントストリーミング",
          lang: "追記ログ・非同期キュー",
          render: "高スループット・再消費可",
          perf: 5,
          share: "マイクロサービス連携・課金/注文イベント・ゲーム行動ログ基盤",
          useCase: "「少なくとも1回配信」前提のため、コンシューマー側での冪等処理が必須"
        },
        {
          name: "Kubernetes / Cloud Run / ECS",
          sub: "コンテナ実行基盤",
          lang: "Docker / OCIイメージ",
          render: "オートスケール・自己修復",
          perf: 5,
          share: "業務API・ゲームサーバー（Agones）・バッチワーカー実行",
          useCase: "小〜中規模ならCloud Run/ECSで運用負荷を抑え、K8sは明確な要件時に採用"
        },
        {
          name: "Cloudflare Workers / R2 / CDN",
          sub: "エッジ基盤",
          lang: "エッジ実行 + オブジェクト保存",
          render: "世界中で超低遅延",
          perf: 5,
          share: "画像/ゲームアセット配信（転送料安価）・WAF・エッジ認証",
          useCase: "モバイル・ゲームの大容量パッチ配信コストを劇的に圧縮できる"
        }
      ]
    }
  };

  const referenceArchitectures = [
    {
      domain: "mobile",
      domainLabel: "スマホアプリ",
      title: "コンシューマーSNS / ECスマホアプリ",
      summary: "数百万ユーザー規模でオフライン閲覧・即時通知・高速画像表示・課金を両立する王道構成。",
      flow: ["Flutter or SwiftUI/Compose", "CDN + WAF", "API Gateway / BFF", "Go / TypeScript API", "PostgreSQL + Redis", "APNs / FCM"],
      sla: "Crash-Free 99.85% / API p95 < 180ms",
      pitfall: "画像未圧縮・N+1クエリ・トークン更新競合による強制ログアウトに要注意。"
    },
    {
      domain: "business",
      domainLabel: "業務用アプリ",
      title: "金融・在庫管理 基幹業務システム",
      summary: "1円のズレも許されない勘定・受発注システム。強い整合性、監査証跡、帳票・バッチ連携を担保。",
      flow: ["Next.js (TS) / WPF", "OIDC / SAML SSO", "Spring Boot / .NET", "PostgreSQL (HA構成)", "Outbox + Kafka", "帳票PDF & 監査ログ保管"],
      sla: "稼働率 99.95% / RPO < 1分 / 監査7年保存",
      pitfall: "楽観/悲観ロック漏れによる二重引当、夜間バッチと日中オンライン処理のロック競合。"
    },
    {
      domain: "business",
      domainLabel: "業務用アプリ",
      title: "マルチテナント BtoB SaaS基盤",
      summary: "複数企業のデータを安全に隔離しつつ、機能追加と運用コスト最適化を両立するクラウドSaaS構成。",
      flow: ["React SPA + TanStack", "Edge Auth (RBAC)", "Modular Monolith API", "PostgreSQL + RLS隔離", "Redis Cache", "OpenTelemetry + Datadog"],
      sla: "テナント越境ゼロ / 週次無停止デプロイ",
      pitfall: "tenant_id条件漏れによる情報漏洩。DBのRow Level Security（RLS）で二重防御する。"
    },
    {
      domain: "game",
      domainLabel: "ゲームアプリ",
      title: "モバイル・ソーシャルRPG（ライブ運営型）",
      summary: "ガチャ・イベント更新・ランキング・スタミナ管理を高同時接続で捌くステートレスAPI＋アセット配信構成。",
      flow: ["Unity (URP + Addressables)", "Cloudflare R2 / CDN", "Go / C# ゲームAPI", "Redis (Ranking/Session)", "Sharded MySQL / Spanner", "課金検証 & 分析BQ"],
      sla: "メンテ明け数万RPSバースト耐性",
      pitfall: "クライアント側の報酬・確率計算（チート温床）。重要判定は必ずサーバー側で実行。"
    },
    {
      domain: "game",
      domainLabel: "ゲームアプリ",
      title: "リアルタイム対戦アクション / FPSマルチプレイ",
      summary: "20〜60HzのサーバーティックとUDP通信、クライアント予測により遅延を抑えた公平な対戦基盤。",
      flow: ["UE5 / Unity クライアント", "Matchmaker (Open Match)", "Dedicated Server (Agones)", "UDP / QUIC 60Hz Tick", "Client Prediction + 補間", "リプレイ & チート検知"],
      sla: "RTT < 60ms / サーバーティック 30–60Hz",
      pitfall: "TCP利用によるHead-of-Line Blocking（一瞬のパケロスで全体停止）。UDP系プロトコル必須。"
    },
    {
      domain: "infra",
      domainLabel: "横断・AIアプリ",
      title: "ローカルファースト・AI統合デスクトップ＆モバイル",
      summary: "端末ローカルで0ms応答しつつ、必要な時だけクラウド同期＆複数LLM（API/オンデバイス）を連携させる最新構成。",
      flow: ["Tauri / Flutter / Native", "ローカルSQLite + CRDT", "On-Device AI (CoreML/ONNX)", "AI Relay Gateway", "Cloud Sync (Conflict-Free)", "Stripe / RevenueCat課金"],
      sla: "ローカル操作 < 16ms / 競合自動マージ",
      pitfall: "クライアントアプリ内へのAPIキー直書き（逆コンパイルで漏洩）。中継サーバーまたはユーザーキー管理必須。"
    }
  ];

  const quizQuestions = [
    {
      category: "mobile",
      catLabel: "スマホアプリ",
      q: "120Hz駆動（ProMotion等）のスマートフォン画面で、コマ落ち（ジャンク）を一切起こさずに1フレームを描画するための時間予算（Frame Budget）は約何ミリ秒か？",
      options: ["約 33.3 ms", "約 16.6 ms", "約 8.3 ms", "約 2.0 ms"],
      answer: 2,
      explain: "1秒（1000ms）÷ 120フレーム = 約8.33msです。60Hzでは16.6msですが、120Hz端末ではメインスレッドでの重いJSONパースや同期I/Oが数ms入るだけで即座にフレームドロップが発生します。"
    },
    {
      category: "mobile",
      catLabel: "スマホアプリ",
      q: "FlutterがiOS/Android間でピクセル単位の一貫したUIと高速描画を実現できる根本的な理由として最も適切なものはどれか？",
      options: [
        "裏側でHTMLとCSSをWebViewにレンダリングしているため",
        "OSの標準UI部品を使わず、独自描画エンジン（Impeller/Skia）でGPUへ直接描画するため",
        "JavaScriptエンジンがOSのDOMを直接書き換えるため",
        "サーバー側で画像を生成して毎フレーム転送しているため"
      ],
      answer: 1,
      explain: "FlutterはDartをネイティブコードへAOTコンパイルし、プラットフォームの標準UIウィジェットを介さず独自のImpeller（旧Skia）エンジンでCanvas/GPUへ直接描画します。"
    },
    {
      category: "mobile",
      catLabel: "スマホアプリ",
      q: "React Nativeの「New Architecture（Fabric + TurboModules + JSI）」で解消された、旧アーキテクチャ最大のボトルネックはどれか？",
      options: [
        "TypeScriptのコンパイル時間",
        "JSスレッドとネイティブ間の非同期JSONシリアライズ・ブリッジ通信",
        "CSSのFlexbox計算の非対応",
        "プッシュ通知の受信不可"
      ],
      answer: 1,
      explain: "旧React NativeはJSとNativeの間で毎回JSON文字列化して非同期ブリッジ通信を行っていました。JSI（JavaScript Interface）によりC++経由でネイティブオブジェクトを直接・同期呼び出しできるようになりました。"
    },
    {
      category: "mobile",
      catLabel: "スマホアプリ",
      q: "モバイルアプリでユーザーのアクセストークンやリフレッシュトークンを安全に保存する場所として最も適切な組み合わせはどれか？",
      options: [
        "iOS: UserDefaults / Android: SharedPreferences（平文）",
        "iOS: Keychain / Android: EncryptedSharedPreferences (Android Keystore)",
        "ローカルのSQLiteテーブルにそのまま保存",
        "アプリのソースコード内に定数として埋め込み"
      ],
      answer: 1,
      explain: "UserDefaultsや通常のSharedPreferencesは平文XML/plistで端末解析時に読み取られる危険があります。OSのハードウェア保護機構と連携するKeychain / Android Keystoreを使うのが鉄則です。"
    },
    {
      category: "mobile",
      catLabel: "スマホアプリ",
      q: "オフライン環境でも即座に画面表示し、復帰後に安全にサーバーと整合させる「Offline-First」設計の王道パターンはどれか？",
      options: [
        "常にAPIレスポンスが返るまで真っ白なローディング画面を出す",
        "ローカルDB（Room/SwiftData/SQLite）をSSOT（単一信頼源）とし、バックグラウンドで差分同期する",
        "全データをメモリ変数だけに保持し永続化しない",
        "オフライン時はアプリを強制終了する"
      ],
      answer: 1,
      explain: "UIは常にローカルDBを購読（Observe）して即座に描画し、ネットワーク層はバックグラウンドで差分同期と競合解決を行う設計が、モバイルの体感速度と堅牢性を最大化します。"
    },
    {
      category: "business",
      catLabel: "業務用アプリ",
      q: "在庫残高「1個」の商品に対し、2つの注文リクエストが同時に読み取り→減算→更新を行った結果、在庫がマイナスになったり片方の更新が消えたりする現象を何と呼ぶか？",
      options: [
        "デッドロック (Deadlock)",
        "ロストアップデート (Lost Update / 競合状態)",
        "SQLインジェクション",
        "キャッシュポイズニング"
      ],
      answer: 1,
      explain: "排他制御なしで Read-Modify-Write を並列実行すると、後から書いたトランザクションが先の更新を上書きする「Lost Update」が起きます。悲観ロック（SELECT FOR UPDATE）や楽観ロック（version列のCAS更新）で防ぎます。"
    },
    {
      category: "business",
      catLabel: "業務用アプリ",
      q: "決済や注文確定APIで、クライアント側のタイムアウト再送（リトライ）が発生しても二重課金・二重登録を防ぐための最も標準的な設計手法はどれか？",
      options: [
        "クライアントにリトライを一切禁止させる",
        "Idempotency-Key（冪等キー）をリクエストに付与し、サーバー側で処理済みキーの同一結果を返す",
        "HTTPメソッドをすべてGETに変更する",
        "DBのインデックスをすべて削除する"
      ],
      answer: 1,
      explain: "分散ネットワークでは「送信成功したが応答だけロストした」事象が必ず起こります。ユニークなIdempotency-KeyをDB一意制約と組み合わせて記録することで、何度再送されても1回だけ実行される冪等性を保証できます。"
    },
    {
      category: "business",
      catLabel: "業務用アプリ",
      q: "複数企業のデータを単一のPostgreSQLデータベースで管理するBtoB SaaSにおいて、アプリ側のWHERE句書き忘れによる他社データ漏洩をDB層で防ぐ仕組みはどれか？",
      options: [
        "CDNキャッシュ",
        "Row Level Security (RLS / 行レベルセキュリティ)",
        "CORSヘッダー",
        "CSS Scoping"
      ],
      answer: 1,
      explain: "PostgreSQLのRLS（Row Level Security）を設定すると、セッションに設定されたtenant_idと一致する行しかDBエンジン自身が返さなくなるため、アプリ層のバグによるテナント越境を強固に防げます。"
    },
    {
      category: "business",
      catLabel: "業務用アプリ",
      q: "悲観ロック（Pessimistic Locking）と比較した、楽観ロック（Optimistic Locking）の特徴として正しいものはどれか？",
      options: [
        "読み取り時点でDB行をロックし続けるため、長時間編集画面に向く",
        "更新時にversion番号や更新日時の一致を検証し、衝突時のみエラー／再試行するため、競合が少ないWeb業務画面で高スループットを得やすい",
        "トランザクションを一切使わずにACID保証が消える",
        "ロック競合が極めて激しい人気チケット争奪戦に最適である"
      ],
      answer: 1,
      explain: "Web業務アプリの「画面を開いて数分入力してから保存」する操作ではDBロックを保持し続けられないため、version列を用いた楽観ロックが標準です。逆に極端に競合が集中する処理では悲観ロックやキュー直列化が向きます。"
    },
    {
      category: "business",
      catLabel: "業務用アプリ",
      q: "企業向け業務用アプリで社内IdP（Microsoft Entra IDやOktaなど）と連携し、社員が会社のアカウントで安全にシングルサインオン（SSO）するための標準プロトコルはどれか？",
      options: [
        "FTP / Telnet",
        "OpenID Connect (OIDC) または SAML 2.0",
        "SMTP / IMAP",
        "WebRTC / STUN"
      ],
      answer: 1,
      explain: "モダンなWeb/モバイル業務アプリではOAuth 2.0ベースのOpenID Connect（OIDC）が主流で、レガシー含む大企業エンタープライズ連携ではXMLベースのSAML 2.0も広く併用されます。"
    },
    {
      category: "game",
      catLabel: "ゲームアプリ",
      q: "ゲームの物理演算や当たり判定を「可変タイムステップ（描画フレームのdeltaTimeそのまま）」ではなく「固定タイムステップ（FixedUpdate等）」で更新する最大の理由はどれか？",
      options: [
        "ソースコードの行数を減らすため",
        "フレームレート低下やスパイク時にも移動量が爆発せず、壁すり抜け（トンネリング）を防ぎ再現性を保つため",
        "GPUのシェーダー言語を不要にするため",
        "通信量をゼロにするため"
      ],
      answer: 1,
      explain: "可変dtをそのまま物理に使うと、一瞬200msのカクつきが起きただけでオブジェクトが一気に壁を突き抜けてしまいます。固定dt（例：1/60秒）で物理ステップを刻み、描画時だけ補間するのがゲームループの鉄則です。"
    },
    {
      category: "game",
      catLabel: "ゲームアプリ",
      q: "リアルタイム対戦ゲーム（FPS・アクション）のネットワーク同期で、TCPではなくUDP（またはQUIC等のUDPベース独自プロトコル）が選ばれる主な理由はどれか？",
      options: [
        "UDPはパケットが絶対に紛失しないから",
        "TCPは1パケット欠損すると後続の最新パケットまで待機させる（Head-of-Line Blocking）ため遅延が跳ね上がるから",
        "TCPはスマホでは使えないから",
        "UDPは自動的に3Dモデルを圧縮してくれるから"
      ],
      answer: 1,
      explain: "アクションゲームでは「0.5秒前の古い位置の再送」より「今の最新位置」が重要です。TCPの再送待機（HoL Blocking）は操作フリーズを生むため、UDP上で必要な情報だけ信頼性制御する設計が基本です。"
    },
    {
      category: "game",
      catLabel: "ゲームアプリ",
      q: "オンライン対戦ゲームで、サーバー権威型を維持しながらプレイヤー自身の操作遅延（モッサリ感）を消す手法の組み合わせはどれか？",
      options: [
        "クライアント予測 (Client-Side Prediction) ＋ サーバーリコンシリエーション",
        "全プレイヤーのFPSを15に固定する",
        "クライアントの計算結果を無条件でサーバーに上書きする",
        "毎フレーム全マップデータをHTTP POSTで送信する"
      ],
      answer: 0,
      explain: "自分の入力は即座にクライアント上で先行移動（予測）させ、後から届いたサーバーの確定状態とズレた場合のみ巻き戻し再計算（リコンシリエーション）を行うことで、快適さとチート耐性を両立します。"
    },
    {
      category: "game",
      catLabel: "ゲームアプリ",
      q: "モバイル3DゲームでCPUボトルネックになりやすい「ドローコール（Draw Call）」を削減しフレームレートを改善する代表的な技術はどれか？",
      options: [
        "テクスチャを非圧縮BMP形式にする",
        "GPUインスタンシング・動的/静的バッチング・テクスチャアトラス化",
        "毎フレームnewで新しい敵オブジェクトを生成・破棄する",
        "画面解像度を4K固定にする"
      ],
      answer: 1,
      explain: "CPUからGPUへの描画命令（ドローコール）が多すぎると描画前にCPUが詰まります。同一マテリアルのバッチングやGPUインスタンシング（草木・弾丸の一括描画）、LOD、オクルージョンカリングで負荷を劇的に下げます。"
    },
    {
      category: "game",
      catLabel: "ゲームアプリ",
      q: "Unity（C#）やGodot等のGC（ガベージコレクション）がある環境で、戦闘中の突然のカクつき（GCスパイク）を防ぐための定番最適化パターンはどれか？",
      options: [
        "弾丸やエフェクトを事前に生成して使い回す「オブジェクトプール (Object Pooling)」",
        "毎フレームUpdate()内で文字列連結とLINQを多用する",
        "全アセットをResourcesフォルダから同期ロードする",
        "フレームレート上限を解除する"
      ],
      answer: 0,
      explain: "毎フレーム大量のオブジェクトをInstantiate/Destroyするとヒープ割り当てが蓄積し、Stop-the-WorldのGCスパイクが発生します。オブジェクトプールと値型（struct）活用でフレーム中のヒープ確保ゼロを目指します。"
    },
    {
      category: "game",
      catLabel: "ゲームアプリ",
      q: "ゲームの経路探索アルゴリズム「A* (A-star)」がダイクストラ法より高速に最短経路を見つけられる理由は何か？",
      options: [
        "ランダムにゴールへワープするため",
        "実コスト g(n) に加え、ゴールまでの推定距離ヒューリスティック h(n) を使って有望なノードを優先探索するため",
        "障害物をすべて無視するため",
        "GPU専用命令しか使わないため"
      ],
      answer: 1,
      explain: "A*は評価関数 f(n) = g(n) + h(n) を用います。h(n)が実距離を超えない（許容的：admissible）条件を満たせば、最短経路を保証しつつ探索ノード数を大幅に削減できます。"
    },
    {
      category: "infra",
      catLabel: "横断基盤・設計",
      q: "システム障害時に「どのマイクロサービス・SQL・外部APIが遅いのか」を横断的に突き止めるための『可観測性（Observability）の3本柱』はどれか？",
      options: [
        "HTML / CSS / JavaScript",
        "Logs（ログ）・Metrics（メトリクス）・Traces（分散トレース）",
        "CPU / RAM / SSD",
        "Dev / Staging / Prod"
      ],
      answer: 1,
      explain: "OpenTelemetry標準で「メトリクスで異常を検知し、分散トレースでボトルネック区間を特定し、紐づく構造化ログで根本原因を調べる」体制が現代SREの基本です。"
    },
    {
      category: "infra",
      catLabel: "横断基盤・設計",
      q: "モバイルアプリやゲーム、WebアプリにLLM（ChatGPT / Gemini / Claude等）を組み込む際、クライアントアプリ内にAPIキーを直接埋め込んではいけない理由はどれか？",
      options: [
        "アプリ容量が1GB増えるため",
        "バイナリ逆コンパイルや通信キャプチャでキーが容易に抜かれ、第三者に不正利用・高額課金されるため",
        "LLM APIはスマートフォンからの通信を拒否するため",
        "アプリストアがテキスト出力を禁止しているため"
      ],
      answer: 1,
      explain: "アプリ内の文字列は難読化しても抽出可能です。必ず自社バックエンド（Relayサーバー）経由で認証・レート制限付きで呼び出すか、ユーザーが自身のAPIキーを端末暗号化領域へ入力する設計にします。"
    },
    {
      category: "infra",
      catLabel: "横断基盤・設計",
      q: "アプリのリリース時に新バージョンの不具合被害を最小化するため、まず全ユーザーの1〜5%だけに新バージョンを配信し、エラー率を監視しながら段階的に広げる手法はどれか？",
      options: [
        "ビッグバンリリース",
        "カナリアリリース (Canary Release / 段階的ロールアウト)",
        "ウォーターフォール開発",
        "シャドーIT"
      ],
      answer: 1,
      explain: "カナリアリリースとFeature Flags（機能フラグ）を組み合わせることで、異常検知時に数秒〜数分で旧挙動へ切り戻し（ロールバック）できる安全なリリース体制を作れます。"
    },
    {
      category: "infra",
      catLabel: "横断基盤・設計",
      q: "テスト戦略の「テストピラミッド」において、実行速度が最も速く、かつ最も数多く書くべき土台のテスト層はどれか？",
      options: [
        "手動探索テスト",
        "E2Eテスト（実機・ブラウザ操作テスト）",
        "ユニットテスト（単体テスト）",
        "本番環境での障害訓練"
      ],
      answer: 2,
      explain: "ビジネスロジックや計算・状態遷移を検証するユニットテストを大量かつ高速（数秒以内）に回し、その上に統合テスト、最上部に重要な業務フローだけを絞ったE2Eテストを置くことで、保守コストと品質のバランスが最適化されます。"
    }
  ];

  const glossaryTerms = [
    // Mobile
    { term: "宣言的UI", en: "Declarative UI", cat: "mobile", def: "「状態（State）がこうならUIはこう見える」と関数的に記述する設計。SwiftUI、Jetpack Compose、Flutter、Reactの共通パラダイム。", jump: "#mobile-dev" },
    { term: "Impeller", en: "Flutter Impeller Engine", cat: "mobile", def: "Flutterの次世代描画エンジン。シェーダーをビルド時に事前コンパイルすることで、初回アニメーション時のカクつき（Shader Jank）を解消。", jump: "#mobile-dev" },
    { term: "Fabric / JSI", en: "RN New Architecture", cat: "mobile", def: "React Nativeの新アーキテクチャ。C++ベースのJSIでJSからネイティブを直接呼び出し、従来の非同期JSONブリッジを撤廃。", jump: "#mobile-dev" },
    { term: "Kotlin Multiplatform (KMP)", en: "KMP / Compose MP", cat: "mobile", def: "ビジネスロジック・通信・DB層をKotlinで共有し、UIはSwiftUI/Composeのネイティブ（またはCompose Multiplatform）で組める技術。", jump: "#mobile-dev" },
    { term: "MVVM / MVI", en: "Model-View-ViewModel / Intent", cat: "mobile", def: "UIと状態・ロジックを分離するモバイル定番設計。MVIは状態変更を単一の不変StateとIntentに集約し予測可能性を高める。", jump: "#mobile-dev" },
    { term: "Offline-First", en: "Offline-First Architecture", cat: "mobile", def: "ローカルDBを画面表示の単一信頼源（SSOT）とし、オンライン復帰時に差分同期を行うモバイル設計思想。", jump: "#mobile-dev" },
    { term: "APNs / FCM", en: "Push Notification Services", cat: "mobile", def: "Apple Push Notification service（iOS）とFirebase Cloud Messaging（Android/クロス）。端末トークン宛に省電力でプッシュ通知を届ける。", jump: "#mobile-dev" },
    { term: "Universal Links / App Links", en: "Verified Deep Links", cat: "mobile", def: "通常のHTTPS URLをクリックした際に、ドメイン所有権検証を経て安全に対象アプリ内の特定画面を直接開く仕組み。", jump: "#mobile-dev" },
    { term: "Keychain / Android Keystore", en: "Secure Hardware Storage", cat: "mobile", def: "OSがハードウェア暗号化モジュール（Secure Enclave / TEE）と連携してトークンや暗号鍵を安全に保管する領域。", jump: "#mobile-dev" },
    { term: "ANR", en: "Application Not Responding", cat: "mobile", def: "Androidでメイン（UI）スレッドが5秒以上ブロックされた際に発生する応答不能エラー。Playストアの品質評価（Vitals）に直結する。", jump: "#mobile-dev" },
    { term: "StoreKit 2 / Play Billing", en: "In-App Purchase SDK", cat: "mobile", def: "iOS/Androidの公式アプリ内課金・サブスクリプション基盤。改ざん防止のためサーバー側での署名/レシート検証が必須。", jump: "#mobile-dev" },
    { term: "Fastlane / EAS", en: "Mobile Release Automation", cat: "mobile", def: "証明書管理、スクリーンショット生成、ビルド、TestFlight/Play Console配信までをCI上で自動化するモバイルCI/CDツール。", jump: "#mobile-dev" },
    { term: "Swift Concurrency", en: "async/await & Actors", cat: "mobile", def: "Swiftの構造化並行処理とActor隔離モデル。マルチスレッドのデータ競合をコンパイル時に検出して防ぐ。", jump: "#mobile-dev" },
    { term: "WorkManager / BGTaskScheduler", en: "Background Execution", cat: "mobile", def: "OSのバッテリー最適化制限を守りつつ、確実なデータ同期や定期アップロードをバックグラウンドで実行するための公式スケジューラ。", jump: "#mobile-dev" },
    { term: "ProMotion / 120Hz", en: "High Refresh Rate Display", cat: "mobile", def: "秒間120回画面を更新するディスプレイ。フレーム予算が8.33msと厳しく、UIスレッドの最適化が滑らかさを左右する。", jump: "#mobile-dev" },

    // Business / Enterprise
    { term: "ACID特性", en: "Atomicity, Consistency, Isolation, Durability", cat: "business", def: "DBトランザクションが満たすべき4性質（原子性・一貫性・独立性・永続性）。金融や受発注のデータ正確性を支える根幹。", jump: "#business-dev" },
    { term: "楽観ロック / 悲観ロック", en: "Optimistic / Pessimistic Locking", cat: "business", def: "同時更新競合の制御法。楽観ロックはversion比較で衝突検知しWeb向き、悲観ロックはSELECT FOR UPDATEで行を占有し高競合処理向き。", jump: "#business-dev" },
    { term: "冪等性 (Idempotency)", en: "Idempotency Key", cat: "business", def: "同じ操作を何度実行しても結果が1回実行時と変わらない性質。通信再送による二重決済や重複発注を防ぐ。", jump: "#business-dev" },
    { term: "DDD (ドメイン駆動設計)", en: "Domain-Driven Design", cat: "business", def: "業務専門家と開発者が共通言語（ユビキタス言語）を定義し、複雑な業務ルールを境界づけられたコンテキストとドメインモデルへ落とし込む手法。", jump: "#business-dev" },
    { term: "クリーンアーキテクチャ", en: "Clean Architecture", cat: "business", def: "業務ロジック（中心）がDBやUIフレームワーク（外側）に依存しないよう依存方向を内向きに統一する設計。テスト容易性と長期保守性を高める。", jump: "#business-dev" },
    { term: "モジュラーモノリス", en: "Modular Monolith", cat: "business", def: "単一デプロイ単位でありながら内部を厳格な業務モジュール境界で分離する構成。マイクロサービスの分散複雑性を避けつつ将来の分割余地を残す。", jump: "#business-dev" },
    { term: "BFF", en: "Backend For Frontend", cat: "business", def: "Web・スマホ・管理画面などクライアント種別ごとに最適化されたAPI集約層。過不足ないデータ整形と認証終端を担う。", jump: "#business-dev" },
    { term: "CQRS", en: "Command Query Responsibility Segregation", cat: "business", def: "データ更新系（Command）と複雑な参照・検索系（Query）のモデルやDBを分離し、双方の性能と設計明快さを最適化するパターン。", jump: "#business-dev" },
    { term: "Transactional Outbox", en: "Outbox Pattern", cat: "business", def: "業務DB更新とイベント送信テーブルへのINSERTを同一トランザクションで行い、別リレーがKafka等へ配信することでDBとメッセージの不整合を防ぐ。", jump: "#business-dev" },
    { term: "OpenAPI / gRPC / GraphQL", en: "API Interface Protocols", cat: "business", def: "REST仕様書からコード生成するOpenAPI、高速バイナリRPCのgRPC、必要フィールドだけ取得できるGraphQLの3大APIスタイル。", jump: "#business-dev" },
    { term: "OIDC / SAML 2.0", en: "Enterprise SSO Protocols", cat: "business", def: "社内の認証基盤（Entra ID / Okta等）と安全にシングルサインオン連携するための国際標準認証プロトコル。", jump: "#business-dev" },
    { term: "RBAC / ABAC", en: "Role / Attribute-Based Access Control", cat: "business", def: "役職単位で権限付与するRBACと、部署・時間帯・データ機密区分などの属性条件で動的制御するABAC。", jump: "#business-dev" },
    { term: "RLS (行レベルセキュリティ)", en: "Row Level Security", cat: "business", def: "データベースエンジン側で行単位のアクセス制御ポリシーを強制する機能。マルチテナントSaaSの情報隔離の最後の砦。", jump: "#business-dev" },
    { term: "Tauri / Electron / WPF", en: "Desktop App Frameworks", cat: "business", def: "OSのネイティブ機能・高速ファイル操作・周辺機器連携が必要な業務用デスクトップアプリを構築する主要フレームワーク。", jump: "#business-dev" },
    { term: "N+1問題 / 実行計画", en: "N+1 Query & EXPLAIN ANALYZE", cat: "business", def: "一覧取得後にループ内で個別SQLを発行して極端に遅くなる典型障害。EXPLAIN ANALYZEでインデックス効き具合と結合方式を検証する。", jump: "#business-dev" },
    { term: "監査ログ", en: "Immutable Audit Trail", cat: "business", def: "「誰が・いつ・どのデータを・どう変更したか」を改ざん防止ストレージへ記録する証跡。コンプライアンス・不正調査に不可欠。", jump: "#business-dev" },
    { term: "Sagaパターン", en: "Distributed Saga", cat: "business", def: "複数マイクロサービスに跨る業務処理で、途中失敗時に補償トランザクション（取消処理）を実行して整合性を回復する設計。", jump: "#business-dev" },

    // Game Development
    { term: "固定タイムステップ", en: "Fixed Timestep Loop", cat: "game", def: "描画FPSとは独立して物理・ロジックを一定間隔（例：1/60s）で刻むゲームループ。トンネリング防止とリプレイ再現性を保証する。", jump: "#game-dev" },
    { term: "ECS (データ指向設計)", en: "Entity Component System", cat: "game", def: "データ（Component）を連続メモリ配列に並べSystemで一括処理するアーキテクチャ。CPUキャッシュ効率を極限化し数万体を高速動作させる。", jump: "#game-dev" },
    { term: "MVP行列変換", en: "Model-View-Projection Matrix", cat: "game", def: "3Dオブジェクトのローカル座標をワールド→カメラ空間→2D画面座標へ変換するグラフィックスパイプラインの核となる線形代数変換。", jump: "#game-dev" },
    { term: "シェーダー (HLSL/GLSL/WGSL)", en: "Programmable Shaders", cat: "game", def: "GPUの膨大な並列コアで実行される小プログラム。頂点変形、光の反射計算（PBR）、炎・水面表現、ポストプロセスを担う。", jump: "#game-dev" },
    { term: "PBR", en: "Physically Based Rendering", cat: "game", def: "エネルギー保存則や金属度（Metallic）・粗さ（Roughness）に基づき、あらゆる照明環境下で自然な質感を再現する現代3D描画標準。", jump: "#game-dev" },
    { term: "Nanite / Lumen", en: "Unreal Engine 5 Core Tech", cat: "game", def: "UE5の仮想化ジオメトリ（自動ポリゴン最適化のNanite）とリアルタイム動的グローバルイルミネーション（間接光のLumen）。", jump: "#game-dev" },
    { term: "ドローコール / バッチング", en: "Draw Call & GPU Instancing", cat: "game", def: "CPUからGPUへの描画指示回数。同一マテリアルの結合（バッチング）やGPUインスタンシングで回数を削減しCPU負荷を抑える。", jump: "#game-dev" },
    { term: "LOD / オクルージョンカリング", en: "Level of Detail & Culling", cat: "game", def: "遠くのモデルを低ポリゴンに切り替えるLODと、壁の裏など見えない物体を描画対象から外すオクルージョンカリング。", jump: "#game-dev" },
    { term: "ASTC / BC7 テクスチャ圧縮", en: "GPU Texture Compression", cat: "game", def: "VRAM上で圧縮状態のままGPUが直接参照できるハードウェア圧縮形式。メモリ帯域とアプリ容量・発熱を大幅に削減する。", jump: "#game-dev" },
    { term: "AABB / GJK / BVH", en: "Collision Detection & Broadphase", cat: "game", def: "軸平行境界箱（AABB）や階層空間木（BVH）で衝突候補を高速に絞り込み、GJKアルゴリズムで凸形状の正確な交差判定を行う。", jump: "#game-dev" },
    { term: "Behavior Tree / GOAP", en: "Game AI Architectures", cat: "game", def: "敵NPCの行動選択を木構造で視覚的・モジュール的に組むBehavior Treeと、目標から逆算して行動計画を立てるGOAP。", jump: "#game-dev" },
    { term: "A* / NavMesh", en: "Pathfinding & Navigation Mesh", cat: "game", def: "歩行可能ポリゴン面（NavMesh）上で、実コストと推定距離を組み合わせ最短経路を高速算出するA*アルゴリズム。", jump: "#game-dev" },
    { term: "オブジェクトプール", en: "Object Pooling", cat: "game", def: "弾丸・パーティクル・敵などを事前確保して再利用し、プレイ中のヒープ確保とGCスパイク（瞬間停止）をゼロにする手法。", jump: "#game-dev" },
    { term: "サーバー権威型", en: "Server Authoritative Model", cat: "game", def: "勝敗・ダメージ・所持金・位置の最終確定権をサーバーが握るオンライン設計。クライアントメモリ改ざんチートを根本防止する。", jump: "#game-dev" },
    { term: "クライアント予測＆補間", en: "Prediction & Interpolation", cat: "game", def: "自キャラは入力直後に先行表示して遅延感を消し、他プレイヤーは過去2点間を滑らかに補間表示するネットコード中核技術。", jump: "#game-dev" },
    { term: "ロールバックネットコード (GGPO)", en: "Rollback Netcode", cat: "game", def: "格闘・高速対戦ゲームで相手入力を予測して遅延ゼロで進め、予測外れ時のみ数フレーム巻き戻して再シミュレーションする技術。", jump: "#game-dev" },
    { term: "Addressables / アセットバンドル", en: "Dynamic Asset Delivery", cat: "game", def: "アプリ本体サイズを小さく保ち、進行度やイベントに応じてCDNから必要な3Dモデル・音声・マップをオンデマンド配信・解放する仕組み。", jump: "#game-dev" },

    // Cross-Cutting Infrastructure, Security, QA & AI
    { term: "Docker / Kubernetes", en: "Container & Orchestration", cat: "infra", def: "実行環境をコンテナイメージで統一し、自動スケーリング・障害時自動復旧・無停止デプロイを実現するクラウド実行基盤。", jump: "#cross-cutting" },
    { term: "IaC (Terraform / Pulumi)", en: "Infrastructure as Code", cat: "infra", def: "サーバー・DB・ネットワーク・IAM権限をコードで宣言管理し、レビュー・バージョン管理・検証環境の完全再現を可能にする。", jump: "#cross-cutting" },
    { term: "CI/CD パイプライン", en: "Continuous Integration / Delivery", cat: "infra", def: "コードプッシュごとに自動ビルド・テスト・静的解析・セキュリティ検査・デプロイを実行し、高品質かつ高速なリリースを実現する。", jump: "#cross-cutting" },
    { term: "カナリア / Blue-Green", en: "Progressive Delivery", cat: "infra", def: "旧環境を温存したまま切替えるBlue-Greenや、一部トラフィックだけ新系へ流すカナリアリリースで障害影響範囲を最小化する。", jump: "#cross-cutting" },
    { term: "Feature Flags", en: "Feature Toggles", cat: "infra", def: "コードのデプロイと機能公開を分離する制御スイッチ。異常時の即時OFFやA/Bテスト、段階公開を可能にする。", jump: "#cross-cutting" },
    { term: "OpenTelemetry", en: "Observability Standard", cat: "infra", def: "Logs・Metrics・Tracesの収集形式をベンダー非依存で統一するOSS標準規格。分散システムのボトルネック可視化の基盤。", jump: "#cross-cutting" },
    { term: "SLI / SLO / エラーバジェット", en: "Site Reliability Engineering", cat: "infra", def: "サービス品質指標（SLI）と目標値（SLO）を定め、許容できる障害枠（エラーバジェット）で開発速度と信頼性のバランスを取るSRE手法。", jump: "#cross-cutting" },
    { term: "テストピラミッド", en: "Testing Pyramid", cat: "infra", def: "高速なUnitテストを厚く、Integrationを中層、E2E（Playwright/Maestro/Appium）を重要導線に絞って配置する品質保証戦略。", jump: "#cross-cutting" },
    { term: "契約テスト (Pact)", en: "Consumer-Driven Contract Testing", cat: "infra", def: "モバイル/フロント側とバックエンドAPI間のスキーマ整合性を自動検証し、破壊的API変更をリリース前に検知するテスト手法。", jump: "#cross-cutting" },
    { term: "負荷テスト (k6 / Locust)", en: "Load & Stress Testing", cat: "infra", def: "本番想定以上の同時アクセスを疑似生成し、DBロック・メモリリーク・オートスケール遅延などの限界点を事前に洗い出す検証。", jump: "#cross-cutting" },
    { term: "OWASP Top 10 / MASVS", en: "Security Standards", cat: "infra", def: "Webとモバイルアプリにおける代表的脆弱性（認可不備・インジェクション・暗号不備等）と防御基準を定めた国際標準ガイドライン。", jump: "#cross-cutting" },
    { term: "Passkeys (WebAuthn / FIDO2)", en: "Passwordless Authentication", cat: "infra", def: "公開鍵暗号と端末生体認証を組み合わせた次世代認証。フィッシング詐欺とパスワード使い回しリスクを構造的に排除する。", jump: "#cross-cutting" },
    { term: "SAST / DAST / SBOM", en: "DevSecOps Tooling", cat: "infra", def: "ソースコード静的脆弱性検査（SAST）、稼働アプリ動的検査（DAST）、依存ライブラリ部品表（SBOM）によるサプライチェーン防御。", jump: "#cross-cutting" },
    { term: "Core ML / LiteRT / ONNX", en: "On-Device AI Runtime", cat: "infra", def: "NPU/GPUを活用して端末ローカルで画像認識・音声文字起こし・小型LLMを低遅延かつプライバシー保護しながら推論する基盤。", jump: "#cross-cutting" },
    { term: "RAG & Function Calling", en: "LLM Application Architecture", cat: "infra", def: "社内規定や業務DBをベクトル/全文検索して根拠付き回答するRAGと、LLMから型安全にアプリ機能・APIを呼び出すツール連携。", jump: "#cross-cutting" },
    { term: "キャッシュ戦略 (Cache-Aside)", en: "Caching Patterns", cat: "infra", def: "まずRedisを参照しミス時のみDBから読み込んでキャッシュへ積む定番手法。TTL設定とキャッシュスタンプード対策が重要。", jump: "#business-dev" },
    { term: "ゼロトラストセキュリティ", en: "Zero Trust Architecture", cat: "infra", def: "社内ネットワークであっても暗黙に信頼せず、すべてのリクエストごとに認証・認可・端末健全性・最小権限を都度検証する設計原則。", jump: "#cross-cutting" }
  ];

  const searchIndex = [
    { title: "01. 全体像と技術選定アドバイザー", desc: "スマホ・業務用・ゲームの3大領域比較とインタラクティブ技術選定シミュレーター", href: "#overview", tag: "Chapter 01" },
    { title: "02. スマホアプリ開発技術（iOS / Android / クロス）", desc: "SwiftUI, Jetpack Compose, Flutter, React Native, KMP, Offline-First, ストア配信", href: "#mobile-dev", tag: "Chapter 02" },
    { title: "実験室①：モバイル描画パイプライン＆フレーム予算", desc: "Native / Flutter / RN / WebViewの60・120fps描画スレッドとコマ落ちをライブ体験", href: "#lab-mobile", tag: "Simulator" },
    { title: "03. 業務用アプリ開発技術（Web・Desktop・基幹・API）", desc: "TypeScript, Spring Boot, .NET, Go, ACID, 楽観/悲観ロック, DDD, OIDC/SAML, RLS", href: "#business-dev", tag: "Chapter 03" },
    { title: "実験室②：排他制御＆キャッシュ・レイテンシ計算機", desc: "同時注文の競合（Lost Update）と悲観/楽観ロック、Redisキャッシュ効果を比較", href: "#lab-business", tag: "Simulator" },
    { title: "04. ゲームアプリ開発技術（エンジン・物理・描画・通信）", desc: "Unity, Unreal Engine 5, Godot 4, WebGPU, ECS, PBR, シェーダー, GGPOネットコード", href: "#game-dev", tag: "Chapter 04" },
    { title: "実験室③：ゲームループ・A*経路探索・ネットコード", desc: "Fixed vs Variable Timestep、A*可視化、RTTラグとクライアント予測を実体験", href: "#lab-game", tag: "Simulator" },
    { title: "05. 3領域共通の横断基盤（クラウド・SRE・テスト・AI）", desc: "AWS/GCP/Cloudflare, Docker/K8s, OpenTelemetry, テストピラミッド, OWASP, オンデバイスAI", href: "#cross-cutting", tag: "Chapter 05" },
    { title: "06. 技術比較マトリクス＆実践リファレンス構成", desc: "4領域の徹底比較表と、実務でそのまま使える6つの本番アーキテクチャ設計図", href: "#catalog", tag: "Chapter 06" },
    { title: "07. 開発技術マスター検定クイズ＆エンジニア用語辞書", desc: "全20問のカテゴリ別実践クイズと66語の検索可能エンジニア用語辞書", href: "#quiz-glossary", tag: "Chapter 07" },
    { title: "来客数カウンター", desc: "累計来客数・本日の来客数（JST）・あなたの訪問回数リアルタイム表示", href: "#visitor-counter", tag: "Counter" }
  ];

  return {
    heroStacks,
    mobileCodeSamples,
    comparisonTables,
    referenceArchitectures,
    quizQuestions,
    glossaryTerms,
    searchIndex
  };
})();
