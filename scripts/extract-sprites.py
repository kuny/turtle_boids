"""Extract original v2 rows 1/2, eight 192×208 RGBA cells each. No repainting."""
from pathlib import Path
from PIL import Image
ROOT = Path(__file__).resolve().parents[1]
source = Image.open(ROOT / 'turtle-boy/turtle-boy-spritesheet-v2.png').convert('RGBA')
assert source.size == (1536, 2288)
out = ROOT / 'public/sprites'
out.mkdir(parents=True, exist_ok=True)
frames = {name: [source.crop((i*192,row*208,(i+1)*192,(row+1)*208)) for i in range(8)] for name,row in [('right',1),('left',2)]}
# Shared union bounds retain the original registration and relative motion.
boxes = [f.getbbox() for sequence in frames.values() for f in sequence]
bounds = (min(b[0] for b in boxes), min(b[1] for b in boxes), max(b[2] for b in boxes), max(b[3] for b in boxes))
preview=[]
for name,sequence in frames.items():
    for i,frame in enumerate(sequence):
        frame=frame.crop(bounds)
        frame.save(out / f'{name}-{i}.png')
        bg=Image.new('RGBA',frame.size,'white');bg.alpha_composite(frame);preview.append(bg.convert('RGB'))
preview[0].save(out/'running.gif',save_all=True,append_images=preview[1:],duration=90,loop=0)
print('Extracted 16 registered transparent frames:',bounds)
