# E-Commerce Full-Stack Application

React + TypeScript + NestJS + MongoDB を使用したモダンなEコマースアプリケーション

## 🚀 技術スタック

### Frontend
- **React 19** + **TypeScript**
- **Chakra UI v3** - モダンなUIコンポーネント
- **TanStack Query** - データフェッチング・キャッシュ管理
- **Zustand** - 状態管理
- **React Router DOM** - ルーティング
- **Axios** - HTTPクライアント

### Backend
- **NestJS** + **TypeScript**
- **MongoDB** + **Mongoose** - データベース
- **JWT** + **Passport.js** - 認証
- **class-validator** - バリデーション
- **bcryptjs** - パスワードハッシュ化

## 📁 プロジェクト構造

```
react-ecommerce/
├── frontend/          # React フロントエンド
│   ├── src/
│   │   ├── api/       # API クライアント
│   │   ├── components/ # UI コンポーネント
│   │   ├── hooks/     # カスタムフック
│   │   ├── pages/     # ページコンポーネント
│   │   └── stores/    # Zustand ストア
│   └── package.json
├── backend/           # NestJS バックエンド
│   ├── src/
│   │   ├── auth/      # 認証モジュール
│   │   ├── products/  # 商品モジュール
│   │   ├── orders/    # 注文モジュール
│   │   ├── users/     # ユーザーモジュール
│   │   └── seed/      # シードデータ
│   └── package.json
└── README.md
```

## 🛠️ ローカル開発

### 前提条件
- Node.js 18+
- MongoDB (ローカルまたはMongoDB Atlas)

### セットアップ

1. **リポジトリをクローン**
```bash
git clone <repository-url>
cd react-ecommerce
```

2. **バックエンドのセットアップ**
```bash
cd backend
npm install
# .envファイルを作成
echo "MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-secret-key
PORT=3000" > .env
npm run start:dev
```

3. **フロントエンドのセットアップ**
```bash
cd frontend
npm install
npm start
```

4. **サンプルデータの挿入**
```bash
curl -X POST http://localhost:3000/seed/products
```

## 🚀 デプロイ

### 本番環境構成
- **Frontend**: Vercel
- **Backend**: Railway
- **Database**: MongoDB Atlas

### デプロイ手順

#### 1. MongoDB Atlas の設定
1. [MongoDB Atlas](https://cloud.mongodb.com/) でアカウント作成
2. クラスター作成 (M0 Free Tier)
3. データベースユーザー作成
4. 接続文字列を取得

#### 2. Railway でバックエンドデプロイ
1. [Railway](https://railway.app/) でGitHub連携
2. バックエンドリポジトリを選択
3. 環境変数を設定:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
   JWT_SECRET=your-super-secret-jwt-key
   PORT=3000
   ```

#### 3. Vercel でフロントエンドデプロイ
1. [Vercel](https://vercel.com/) でGitHub連携
2. フロントエンドリポジトリを選択
3. 環境変数を設定:
   ```
   REACT_APP_API_URL=https://your-railway-app.railway.app
   ```

## 📋 機能一覧

### ✅ 実装済み
- **商品管理**
  - 商品一覧表示
  - カテゴリ別フィルタリング
  - 検索機能
  - 在庫管理
- **カート機能**
  - 商品追加・削除
  - 数量変更
  - 合計計算
- **認証システム**
  - ユーザー登録・ログイン
  - JWT認証
  - パスワードハッシュ化
- **注文管理**
  - 注文作成
  - 注文履歴
- **レスポンシブデザイン**
  - モバイル対応
  - モダンなUI/UX

### 🔄 今後の実装予定
- 管理者ダッシュボード
- 決済機能統合
- 商品レビュー
- お気に入り機能
- メール通知

## 🔧 API エンドポイント

### 認証
- `POST /auth/register` - ユーザー登録
- `POST /auth/login` - ユーザーログイン

### 商品
- `GET /products` - 商品一覧
- `GET /products/:id` - 商品詳細
- `GET /products/categories` - カテゴリ一覧

### 注文
- `GET /orders` - 注文一覧 (認証必要)
- `POST /orders` - 注文作成 (認証必要)

## 📱 スクリーンショット

[スクリーンショットを追加予定]

## 🤝 コントリビューション

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 ライセンス

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📞 お問い合わせ

- **GitHub**: [@your-username](https://github.com/your-username)
- **Email**: your-email@example.com
- **Portfolio**: [your-portfolio-url](https://your-portfolio-url.com)

---

⭐ このプロジェクトが役に立ったら、スターを付けてください！ 