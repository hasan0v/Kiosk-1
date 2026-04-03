import os
import json
import re

directory = r"c:\Users\alien\Desktop\Projects\Kiosk-1\static\fakulteler-information"

filename_map = {
    "Mexanika-riyaziyyat.md": "mexanika-riyaziyyat",
    "Biologiya.md": "biologiya",
    "Coğrafiya.md": "cografiya",
    "Tətbiqi riyaziyyat və kibernetika.md": "tetbiqi-riyaziyyat",
    "Fizika.md": "fizika",
    "Kimya.md": "kimya",
    "Ekologiya və torpaqşünaslıq.md": "ekologiya",
    "Geologiya.md": "geologiya",
    "Tarix.md": "tarix",
    "Beynəlxalq münasibətlər və iqtisadiyyat.md": "beynelxalq",
    "Hüquq.md": "huquq",
    "Jurnalistika.md": "jurnalistika",
    "Şərqşünaslıq.md": "serqsunasliq",
    "Sosial elmlər və psixologiya.md": "sosial",
    "İnformasiya və sənəd menecmenti.md": "informasiya",
    "Filologiya.md": "filologiya"
}

def parse_markdown_to_html(text):
    lines = text.split('\n')
    html_lines = []
    in_list = False
    
    for line in lines:
        line = line.strip()
        if not line:
            if in_list:
                html_lines.append("</ul>")
                in_list = False
            continue
            
        # Headers
        if line.startswith('### '):
            if in_list:
                html_lines.append("</ul>")
                in_list = False
            content = line[4:].strip()
            # Inline formatting
            content = re.sub(r'\*\*(.*?)\*\*', r'<b>\1</b>', content)
            html_lines.append(f"<h4>{content}</h4>")
        elif line.startswith('## '): # Should not happen inside sections normally, but just in case
            if in_list:
                html_lines.append("</ul>")
                in_list = False
            content = line[3:].strip()
            content = re.sub(r'\*\*(.*?)\*\*', r'<b>\1</b>', content)
            html_lines.append(f"<h3>{content}</h3>")
        
        # Lists
        elif line.startswith('- ') or line.startswith('* '):
            if not in_list:
                html_lines.append("<ul>")
                in_list = True
            content = line[2:].strip()
            content = re.sub(r'\*\*(.*?)\*\*', r'<b>\1</b>', content)
            html_lines.append(f"<li>{content}</li>")
            
        # Paragraphs
        else:
            if in_list:
                html_lines.append("</ul>")
                in_list = False
            # Check if it's a divider or similar
            if line.startswith('---'):
                continue
                
            content = line
            content = re.sub(r'\*\*(.*?)\*\*', r'<b>\1</b>', content)
            html_lines.append(f"<p>{content}</p>")
            
    if in_list:
        html_lines.append("</ul>")
        
    return "".join(html_lines)

results = {}

for filename, fid in filename_map.items():
    filepath = os.path.join(directory, filename)
    if not os.path.exists(filepath):
        continue
        
    with open(filepath, 'r', encoding='utf-8') as f:
        content = f.read()
        
    # Extract Name
    name_match = re.search(r'^# (.*)', content, re.MULTILINE)
    name = name_match.group(1).strip() if name_match else ""
    
    # Extract Sections
    # Assuming "## Fakültənin Tarixi" and "## Fakültə Bu Gün"
    
    # Split by headers
    # We use a simple strategy finding the headers
    
    tarixi_header = "## Fakültənin Tarixi"
    bugun_header = "## Fakültə Bu Gün"
    
    idx_tarixi = content.find(tarixi_header)
    idx_bugun = content.find(bugun_header)
    
    tarixi_text = ""
    bugun_text = ""
    
    if idx_tarixi != -1:
        start = idx_tarixi + len(tarixi_header)
        end = idx_bugun if idx_bugun != -1 else len(content)
        # Check for divider before bugun
        divider_idx = content.find('---', start)
        if divider_idx != -1 and divider_idx < end:
            end = divider_idx
            
        tarixi_text = content[start:end].strip()
        
    if idx_bugun != -1:
        start = idx_bugun + len(bugun_header)
        bugun_text = content[start:].strip()
        
    results[fid] = {
        "name": name,
        "tarixi": parse_markdown_to_html(tarixi_text),
        "bugun": parse_markdown_to_html(bugun_text)
    }

print(json.dumps(results, ensure_ascii=False, indent=2))
