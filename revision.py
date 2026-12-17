from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.lib.colors import HexColor
from reportlab.lib.utils import simpleSplit
from reportlab.lib.pagesizes import A4
from pathlib import Path
for n,p in [('R','DejaVuSans'),('B','DejaVuSans-Bold')]:
 pdfmetrics.registerFont(TTFont(n,'/usr/share/fonts/truetype/dejavu/'+p+'.ttf'))
c=Canvas(str(Path(__file__).parent/'dist/revision.pdf'),pagesize=A4)
c.setTitle('dMAT Study Desk | Four revision sheets')
def rect(x,y,w,h,color):
 c.setFillColor(HexColor(color));c.roundRect(x,y,w,h,10,fill=1,stroke=0)
def text(x,y,t,size=12,b=False,color='#163932'):
 c.setFillColor(HexColor(color));c.setFont('B' if b else 'R',size);c.drawString(x,y,t)
def para(x,y,t,width=470,size=12):
 for line in simpleSplit(t,'R',size,width):
  text(x,y,line,size);y-=size+6
 return y
pages=[
('Figure Sequences','Track the cell, the direction and the colour separately.',[
('01   Follow one object','Count movement along the path, including turns at an edge. Check for a fixed distance or steps increasing by one. A diagonal mover keeps moving diagonally.'),
('02   Predict before comparing','Picture the next two positions. Then check orientation and colour. Two answers may differ by a single turn or one cell. No object leaves the grid, overlaps or disappears.'),
('03   Work it out','A token starts at the top-left corner of a 4 × 4 grid and moves clockwise along the outside by 1, 2, 3, 4 and 5 cells. Treat the start as position zero on a ring of twelve cells.')],
'0 → 1 → 3 → 6 → 10 → 3','After four moves the token reaches position 10, the left edge of row 3. Add 5 and wrap at 12. It reaches position 3, the top-right corner.',
'An arrow starts upward and rotates 90° clockwise each step. Which way does it point in frames five and six?','Up, then right. From frame one to five there are four turns.'),
('Mathematical Equations','Use the integer range 1–20 to eliminate impossible values.',[
('01   Substitute','If B = 3A and A + B = 16, think “four copies of A”. Then A = 4 and B = 12. Check both equations before moving on.'),
('02   Eliminate','When two equations have matching terms, subtract. When the signs are opposite, add. If 5B = A, the upper limit of 20 means B cannot exceed 4.'),
('03   Work it out','A + B = 13, 3A + B = 21, C + B = 14 and C × D = 15. Subtract the first line from the second. Then use one result at a time.')],
'2A = 8   →   A = 4   →   B = 9','C = 14 − 9 = 5. D = 15 ÷ 5 = 3. Check the longer line mentally. Three copies of 4 plus 9 make 21.',
'X + Y = 14 and X × Y = 45. If X is the larger letter, what is X?','9. The pair 5 and 9 gives both the required sum and product.'),
('Latin Squares','Five letters, five rows, five columns. No Sudoku boxes.',[
('01   Combine both lines','Eliminate every letter already in the target row or column. If the row contains A, B and D and the column contains B and C, only E survives.'),
('02   Look for a forced neighbour','A cell with a single candidate must take it. A letter that fits just one place in a row or column must go there. Carry that result back to your target.'),
('03   Work it out','A row reads A, gap, C, target, E. The column through the gap contains D. The row still needs B and D. Think about the gap before the target.')],
'A    B    C    D    E','The gap cannot be D, so it takes B. The only remaining letter in the row is D. You can stop without completing the other rows.',
'The target row contains A and E. The column contains B, C and E. Which letter belongs in the target?','D. The repeated E counts once when combining the exclusions.'),
('General Academic','Use the definitions and assumptions supplied in each passage.',[
('01   Choose the base','A rate uses a denominator. Among 200 people invited, 80 reply and 60 agree. Response is 80/200 = 40%. Support among respondents is 60/80 = 75%.'),
('02   Check units','Energy in Wh = watts × hours. Revenue = price × quantity. Concentration = mass ÷ volume. Net stock change = inflow − outflow. For a dot product, multiply matching components and add.'),
('03   Work it out','A service raises its price by 20% and sells 25% fewer units. Compare the two multipliers. Adding percentage changes would use the wrong base.')],
'1.20 × 0.75 = 0.90','New revenue is 90% of the original, a 10% fall. A before-and-after comparison alone cannot prove why demand changed.',
'Survey support rises from 40% to 50%. What are the change in percentage points and the relative increase?','10 percentage points. Relative growth is 10 ÷ 40 = 25%.')]
for i,(title,subtitle,steps,formula,example,q,a) in enumerate(pages):
 text(40,799,'dMAT   /   STUDY DESK                                     REVISION SHEET     0'+str(i+1)+'  /  04',11,True,'#136855')
 text(40,742,title,26,True);para(40,712,subtitle,510)
 rect(40,641,515,48,'#dfeee8')
 text(55,660,'20 tasks    •    25 minutes    •    75 seconds per task' if i<3 else 'About 60 questions    •    90 minutes    •    Allow for reading',12,True)
 y=609
 for h,t in steps:
  text(40,y,h,14,True);y=para(40,y-22,t,510,11.5)-20
 assert y>300,y
 rect(40,214,515,104,'#edf3f6');text(55,286,formula,17,True)
 assert para(55,261,example,482,11)>212
 text(40,184,'Quick check',13,True);assert para(40,164,q,510,11)>116
 assert para(40,108,a,510,11)>58
 text(40,46,'Original study examples   •   Practise without written notes   •   Official instructions ↗',10,True,'#106251')
 c.linkURL('https://www.d-mat.de/en/dmat-in-india/',(38,32,560,62))
 c.showPage()
c.save()
