import re
import json

def main():
    with open('app.js', 'r', encoding='utf-8') as f:
        content = f.read()

    # Find the curriculumData definition block
    start_idx = content.find('const curriculumData =')
    if start_idx == -1:
        print("curriculumData not found in app.js")
        return
    
    end_idx = content.find('// ==========================================================================\n// 2. STATE MANAGEMENT')
    if end_idx == -1:
        end_idx = content.find('// ==========================================================================\r\n// 2. STATE MANAGEMENT')
        
    if end_idx == -1:
        # Fallback to end of file
        end_idx = len(content)
        
    js_block = content[start_idx:end_idx]
    
    # We want to find the structure. Let's parse it line by line or using Regex to find departments, levels, modules, and videos.
    # A module starts with:
    # {
    #     title: "Module Title",
    #     ...
    #     videos: [
    #         { title: "...", url: "..." }
    #     ]
    # }
    
    current_dept = None
    current_level = None
    current_module = None
    
    lines = js_block.split('\n')
    in_videos = False
    videos_acc = []
    
    for line in lines:
        line_stripped = line.strip()
        
        # Check department
        dept_match = re.match(r'^["\']?(Consulting|Support|Product Development)["\']?\s*:\s*\{', line_stripped)
        if dept_match:
            current_dept = dept_match.group(1)
            continue
            
        # Check level
        level_match = re.match(r'^["\']?(Beginner|Intermediate|Expert)["\']?\s*:\s*\{', line_stripped)
        if level_match:
            current_level = level_match.group(1)
            continue
            
        # Check module title
        title_match = re.match(r'^title\s*:\s*["\']([^"\']+)["\'],', line_stripped)
        if title_match and line.startswith('                    title:'):
            current_module = title_match.group(1)
            continue
            
        # Check videos block start
        if line_stripped.startswith('videos: ['):
            in_videos = True
            videos_acc = []
            continue
            
        if in_videos:
            if line_stripped.startswith(']'):
                in_videos = False
                # Print collected videos for the current module
                vids_str = ", ".join([f"'{v['title']}' ({v['url']})" for v in videos_acc])
                print(f"{current_dept} | {current_level} | {current_module} | Videos: {vids_str if vids_str else 'NONE'}")
                continue
            
            # Match video item: { title: "...", url: "..." }
            item_match = re.search(r'title\s*:\s*["\']([^"\']+)["\']\s*,\s*url\s*:\s*["\']([^"\']+)["\']', line_stripped)
            if item_match:
                videos_acc.append({
                    'title': item_match.group(1),
                    'url': item_match.group(2)
                })

if __name__ == '__main__':
    main()
