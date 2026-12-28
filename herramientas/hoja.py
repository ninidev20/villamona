import sys
from PIL import Image
sal, col, *n = sys.argv[1:]; col=int(col); ims=[Image.open(f'fotos/{x}.png').convert('RGB') for x in n]; w=max(i.width for i in ims); h=max(i.height for i in ims)
W=Image.new('RGB',(w*col,h*-(-len(ims)//col)))
for k,m in enumerate(ims): W.paste(m,((k%col)*w,(k//col)*h))
e=min(1,1920/W.width); W.resize((int(W.width*e),int(W.height*e))).save(f'fotos/{sal}.png')
