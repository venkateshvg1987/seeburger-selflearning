import urllib.request
import json
import sys

def check_video(video_id):
    url = f"https://www.youtube.com/oembed?url=https://www.youtube.com/watch?v={video_id}&format=json"
    try:
        req = urllib.request.Request(
            url, 
            headers={'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'}
        )
        with urllib.request.urlopen(req, timeout=5) as response:
            if response.status == 200:
                data = json.loads(response.read().decode('utf-8'))
                print(f"SUCCESS: Video {video_id} exists. Title: {data.get('title')}")
                return True
    except urllib.error.HTTPError as e:
        print(f"HTTP ERROR: Video {video_id} failed with code {e.code}")
    except Exception as e:
        print(f"ERROR: Video {video_id} failed with error {type(e).__name__}: {e}")
    return False

if __name__ == '__main__':
    print("Testing connection to YouTube oEmbed API...")
    check_video("ad79nyecMcM")
    print("Testing non-existent video...")
    check_video("invalid_video_id_xyz_123")
