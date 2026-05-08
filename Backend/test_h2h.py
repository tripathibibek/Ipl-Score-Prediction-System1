import os
import sys

sys.path.append('c:\\Users\\Legion\\OneDrive\\Desktop\\project6\\Backend')
from winner_prediction import WinnerPredictor

wp = WinnerPredictor(dataset_path='c:\\Users\\Legion\\OneDrive\\Desktop\\project6\\dataset\\IPL.csv')
res = wp.predict_winner('Punjab Kings', 'Gujrat Titans', venue='Maharaja Yadavindra Singh International Cricket Stadium, Mullanpur')

print(f"H2H Stats: {res['head_to_head']}")
