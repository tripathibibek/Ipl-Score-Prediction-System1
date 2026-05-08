import pandas as pd
df = pd.read_csv('../dataset/IPL.csv')
teams = set(df['batting_team'].dropna().unique()).union(set(df['bowling_team'].dropna().unique()))
with open('teams_list.txt', 'w') as f:
    f.write('\n'.join(sorted(list(teams))))
