# E-commerce Backend API

NestJS + MongoDB + JWT認証を使用したEコマースバックエンドAPI

## 技術スタック

- **Framework**: NestJS
- **Database**: MongoDB with Mongoose
- **Authentication**: JWT with Passport
- **Validation**: class-validator
- **Password Hashing**: bcryptjs

## セットアップ

### 1. 依存関係のインストール

```bash
npm install
```

### 2. 環境変数の設定

`.env`ファイルを作成し、以下の内容を追加してください：

```env
MONGODB_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=3000
```

### 3. MongoDBの起動

MongoDBがローカルで動作していることを確認してください：

```bash
# MongoDBがインストールされている場合
mongod

# またはDockerを使用する場合
docker run -d -p 27017:27017 --name mongodb mongo:latest
```

### 4. アプリケーションの起動

```bash
# 開発モード
npm run start:dev

# 本番モード
npm run start:prod
```

### 5. サンプルデータの挿入

APIが起動したら、以下のエンドポイントにPOSTリクエストを送信してサンプル商品データを挿入してください：

```bash
curl -X POST http://localhost:3000/seed/products
```

## API エンドポイント

### 認証

- `POST /auth/register` - ユーザー登録
- `POST /auth/login` - ユーザーログイン

### 商品

- `GET /products` - 商品一覧取得
- `GET /products/:id` - 商品詳細取得
- `GET /products/categories` - カテゴリ一覧取得
- `POST /products` - 商品作成（管理者用）
- `PATCH /products/:id` - 商品更新（管理者用）
- `DELETE /products/:id` - 商品削除（管理者用）

### 注文

- `GET /orders` - 注文一覧取得（認証必要）
- `GET /orders/:id` - 注文詳細取得（認証必要）
- `POST /orders` - 注文作成（認証必要）

### シード

- `POST /seed/products` - サンプル商品データ挿入

## データベーススキーマ

### Product
- name: string
- description: string
- price: number
- image: string
- category: string
- stock: number
- isActive: boolean

### User
- email: string (unique)
- password: string (hashed)
- firstName: string
- lastName: string
- role: string
- isActive: boolean

### Order
- userId: ObjectId
- items: OrderItem[]
- totalAmount: number
- status: string
- shippingAddress: object
- paymentMethod: string

## 認証

JWTトークンを使用した認証システムを実装しています。保護されたエンドポイントには`Authorization: Bearer <token>`ヘッダーが必要です。

## CORS設定

フロントエンド（http://localhost:3001）からのリクエストを許可するようにCORSが設定されています。
