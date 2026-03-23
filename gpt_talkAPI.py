import os
import re
from openai import OpenAI

client = OpenAI()

# 利用可能な音声（voice）のリスト
# alloy:   中性的で標準的な声
# echo:    男性、落ち着いた温かみのある声
# fable:   イギリス英語風の男性/中性的な声、物語やナレーション向き
# onyx:    男性、深く響く低めの声
# nova:    女性、明るくエネルギッシュな声
# shimmer: 女性、クリアで柔らかい声
AVAILABLE_VOICES = ["alloy", "echo", "fable", "onyx", "nova", "shimmer"]

def generate_speech(text, voice="alloy"):
    # 指定された声が正しいかチェック
    if voice not in AVAILABLE_VOICES:
        print(f"Warning: 指定された音声 '{voice}' は存在しません。デフォルトの 'alloy' を使用します。")
        voice = "alloy"

    # 出力ディレクトリの作成
    output_dir = "output"
    os.makedirs(output_dir, exist_ok=True)
    
    # ファイル名を発話内容の最初の10文字にする
    filename_base = text[:10]
    filename_safe = re.sub(r'[\\/:*?"<>|]', '_', filename_base)
    
    # 空文字になってしまった場合のフォールバック
    if not filename_safe.strip():
        filename_safe = "output"
        
    output_file_path = os.path.join(output_dir, f"{filename_safe}.mp3")
    
    # API呼び出し
    response = client.audio.speech.create(
        model="tts-1",
        voice=voice, 
        input=text
    )
    
    # ファイルとして保存
    response.stream_to_file(output_file_path)
    print(f"Speech saved to: {output_file_path} (Voice: {voice})")

if __name__ == "__main__":
    # 英語のテキスト
    english_text = "The results of our visualization model, VisGS, show significant improvement."
    
    # 好きな声（voice）を指定して実行できます
    generate_speech(english_text, voice="nova")