# GitHub Serverでの公開・連携手順

このプロジェクトをGitHubにプッシュして管理・公開するための手順書です。

## 1. ローカルでのGit初期化とコミット

まだGit管理下に入っていない場合は、ターミナルで以下のコマンドを実行して初期化します。

```bash
cd c:\Users\chiob\Work\GPT-TalkAPI

# 1. Gitの初期化
git init

# 2. .gitignoreの作成 (APIキーや生成された不要なファイルを含めないため)
echo "output/" > .gitignore
echo "__pycache__/" >> .gitignore
echo ".env" >> .gitignore

# 3. ファイルの追加とコミット
git add .
git commit -m "feat: Initial commit of GPT Talk API Web App"
```

## 2. GitHub リポジトリへのプッシュ

1. [GitHub](https://github.com/) にログインし、右上の「+」ボタンから **New repository** を作成します。
2. リポジトリ名（例: `gpt-talk-api-web`）を入力し、"Create repository" をクリックします。
3. 表示されたコマンド（「…or push an existing repository from the command line」のセクション）をターミナルで実行します。

```bash
git branch -M main
git remote add origin https://github.com/<あなたのユーザー名>/<リポジトリ名>.git
git push -u origin main
```

## 3. GitHubで公開・運用する際のアドバイス

### A. デプロイ先について
このアプリケーションはPythonのバックエンド（FastAPI）を持っているため、**GitHub Pagesでは動作しません**（GitHub Pagesは静的サイト専用です）。
実際にWeb上でAPIとして稼働させたい場合は、以下のPaaSサービスの利用を推奨します。

- **Render** (無料枠あり、FastAPIのデプロイが非常に簡単)
- **Railway** (簡単な連携が可能)
- **Heroku**

これらのサービスは、GitHubリポジトリと連携するだけで、プッシュのたびに自動デプロイを行ってくれます。その際、サービスの管理画面（ダッシュボード）の環境変数設定から `OPENAI_API_KEY` を必ず登録してください。

### B. セキュリティの注意点
絶対にソースコード内（`app.py`など）に `sk-...` で始まるOpenAIのAPIキーを直接書き込まないでください。誤ってGitHubにプッシュすると数分でキーが無効化されたり、不正利用されるリスクがあります。必ず環境変数を使用してください。
