# GPT Talk API Web

OpenAIのTTS (Text-to-Speech) APIを利用した、モダンで使いやすいWebアプリケーションです。
指定したテキストを高音質で自然な音声（英語・日本語など）に変換し、ブラウザ上で視聴およびダウンロードが可能です。

## 機能
- **テキストから音声への変換**: OpenAI `tts-1` モデルを使用
- **多言語・複数話者対応**: 日本語（3種類）、英語（6種類）からワンクリックで声を選択
- **洗練されたUI**: ガラスモーフィズムとアニメーションを取り入れたモダンなデザイン
- **一括ダウンロード**: 生成した音声履歴をZIPファイルとして一括ダウンロード可能

## 必要要件
- Python 3.9+
- OpenAI API Key

## インストールと起動手順

1. **リポジトリのクローン（またはダウンロード）**
   ```bash
   git clone <your-repository-url>
   cd GPT-TalkAPI
   ```

2. **依存関係のインストール**
   ```bash
   pip install -r requirements.txt
   ```

3. **環境変数の設定**
   実行する前に、環境変数 `OPENAI_API_KEY` を設定してください。
   - Windows (PowerShell): `$env:OPENAI_API_KEY="your-api-key"`
   - Mac/Linux: `export OPENAI_API_KEY="your-api-key"`

4. **サーバーの起動**
   ```bash
   uvicorn app:app --reload
   ```

5. **ブラウザでアクセス**
   `http://localhost:8000` にアクセスしてください。

## 構成
- `app.py`: FastAPIバックエンドサーバー
- `static/index.html`: UIレイアウト
- `static/style.css`: UIスタイリング
- `static/script.js`: API通信および表示の制御
- `output/`: 生成された音声・ZIPが保存されるディレクトリ
