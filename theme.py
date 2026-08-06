import os

def update_file(filepath):
    with open(filepath, 'r') as f:
        content = f.read()

    # Update backgrounds
    content = content.replace('bg-slate-950', 'bg-white')
    content = content.replace('bg-slate-900/50', 'bg-slate-50/50')
    content = content.replace('bg-slate-900', 'bg-slate-50')
    content = content.replace('bg-slate-800', 'bg-white')
    
    # Keep button background dark
    content = content.replace('bg-white hover:bg-slate-700 text-white', 'bg-slate-900 hover:bg-slate-800 text-white')

    # Update borders
    content = content.replace('border-slate-800', 'border-slate-200')
    content = content.replace('border-slate-700', 'border-slate-300')
    
    # Update text colors
    content = content.replace('text-slate-50 ', 'text-slate-900 ')
    content = content.replace('text-slate-400', 'text-slate-600')
    content = content.replace('text-slate-300', 'text-slate-700')
    content = content.replace('text-slate-200', 'text-slate-800')

    # specific tweaks
    content = content.replace('bg-white text-white rounded-3xl', 'bg-white text-slate-900 border border-slate-200 rounded-3xl')

    with open(filepath, 'w') as f:
        f.write(content)

files = [
    'app/page.tsx',
    'app/thank-you/page.tsx',
    'components/LeadFormModal.tsx'
]

for f in files:
    update_file(f)
    print(f"Updated {f}")
