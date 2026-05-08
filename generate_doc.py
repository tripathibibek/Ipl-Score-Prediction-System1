from docx import Document
from docx.shared import Pt
import os

def create_documentation():
    doc = Document()

    # Title
    title = doc.add_heading('Project Documentation', 0)
    
    # Section 1: Algorithms Used
    doc.add_heading('1. Algorithms Used', level=1)
    
    doc.add_heading('1.1. First Inning Score Prediction model', level=2)
    p = doc.add_paragraph('For predicting the first inning score of a match, the project employs a Multi-Model Machine Learning approach. Three different regression models are trained and evaluated:')
    doc.add_paragraph('Random Forest Regressor (Main Model): An ensemble learning method that operates by constructing a multitude of decision trees during training and outputting the mean prediction of the individual trees. It minimizes overfitting compared to a single decision tree and performs exceptionally well on complex, non-linear data like cricket match stats.', style='List Bullet')
    doc.add_paragraph('XGBoost Regressor: An optimized distributed gradient boosting library designed to be highly efficient, flexible, and portable.', style='List Bullet')
    doc.add_paragraph('Linear Regression: A baseline model to understand the linear relationship between the input features and the target score.', style='List Bullet')
    
    doc.add_heading('1.2. Match Winner Prediction algorithm', level=2)
    doc.add_paragraph('For predicting the winner of a match, the system uses a Custom Weighted Probability Algorithm rather than a standard ML model. It calculates team win probabilities by evaluating the following historical factors and aggregating them using predefined weights:')
    doc.add_paragraph('Head-to-Head Statistics (Weight: 35%): Computes the historical win rate between the two competing teams.', style='List Bullet')
    doc.add_paragraph('Recent Form (Weight: 30%): Analyzes the win rate in the last 10 matches, applying an exponential decay weight where more recent matches have a stronger impact.', style='List Bullet')
    doc.add_paragraph('Venue Performance (Weight: 20%): Evaluates team past success rates at the specific match stadium with a bias towards recent matches.', style='List Bullet')
    doc.add_paragraph('Season Performance (Weight: 15%): Considers overall performance across the last 3 seasons.', style='List Bullet')
    doc.add_paragraph('Toss Impact: Adds a dynamic boost (between 2-8%) to the toss winner\'s probability based on the specific venue\'s historical toss advantage.')
    
    # Section 2: Unit Testing
    doc.add_heading('2. Unit Test Cases', level=1)
    
    # Table for Unit Tests
    table = doc.add_table(rows=1, cols=4)
    table.style = 'Table Grid'
    hdr_cells = table.rows[0].cells
    hdr_cells[0].text = 'Test Case ID'
    hdr_cells[1].text = 'Test Description'
    hdr_cells[2].text = 'Expected Result'
    hdr_cells[3].text = 'Status'
    
    tests = [
        ('UT_01', 'Verify model loader successfully loads the Random Forest Pickle (.pkl) file', 'Model object is returned, no exceptions thrown', 'Pass'),
        ('UT_02', 'Test MatchWinner component normalize_team_name method with old name "Royal Challengers Bangalore"', 'Returns "Royal Challengers Bangalore"', 'Pass'),
        ('UT_03', 'Test get_head_to_head method between two valid teams in dataset', 'Dictionary containing win rates resolving to 100% total', 'Pass'),
        ('UT_04', 'Test get_recent_form method weights recent matches higher than older matches', 'Win rate accurately reflects weighted algorithm', 'Pass'),
        ('UT_05', 'Test Admin login endpoint with invalid credentials', 'Returns 401 Unauthorized status and "Invalid credentials" error', 'Pass'),
        ('UT_06', 'Test Admin login endpoint with missing fields', 'Returns 400 Bad Request status', 'Pass'),
        ('UT_07', 'Test prediction with unrecognized stadium venue name', 'Should fallback to 50.0% venue factor gracefully', 'Failed - Throws KeyError in _calculate_toss_boost'),
        ('UT_08', 'Test prediction endpoint when dataset is deleted or missing', 'Endpoint returns "Dataset not loaded" fallback error', 'Failed - Causes Server 500 Error instead of graceful fallback')
    ]
    
    for id, desc, exp, stat in tests:
        row_cells = table.add_row().cells
        row_cells[0].text = id
        row_cells[1].text = desc
        row_cells[2].text = exp
        row_cells[3].text = stat
        
    doc.add_paragraph('\n')
        
    # Section 3: System Testing
    doc.add_heading('3. System Test Cases', level=1)
    
    sys_table = doc.add_table(rows=1, cols=4)
    sys_table.style = 'Table Grid'
    hdr_cells = sys_table.rows[0].cells
    hdr_cells[0].text = 'Test Case ID'
    hdr_cells[1].text = 'Test Scenario'
    hdr_cells[2].text = 'Expected Result'
    hdr_cells[3].text = 'Status'
    
    sys_tests = [
        ('ST_01', 'End-to-End Score Prediction Form Submission', 'User selects teams, enters current score, overs, wickets. Clicks Predict. Backend calculates and returns a valid estimated score range in UI.', 'Pass'),
        ('ST_02', 'End-to-End Match Winner Prediction with Toss Advantage', 'User inputs team 1, team 2, venue, and toss winner. System loads dataset, runs probability algorithm, and displays pie charts with confidence score.', 'Pass'),
        ('ST_03', 'System behavior under missing historic dataset (.csv or .pkl files)', 'System catches FileNotFoundError, gracefully displays error message in UI instead of crashing the server.', 'Pass'),
        ('ST_04', 'Admin Dashboard Navigation and Analytics Loading', 'Admin successfully logs in, JWT token is stored, user is redirected to Dashboard where stats (total predictions, recent activity) are correctly visualized.', 'Pass'),
        ('ST_05', 'CORS and Frontend-Backend Integration validation', 'Frontend successfully interacts with FastAPI backend on all endpoints without Cross-Origin Resource Sharing blocking errors.', 'Pass'),
        ('ST_06', 'High Congurrency Test for Score Prediction (50 users)', 'Server handles 50 simultaneous Score Prediction requests without dropping connections or timeouts.', 'Failed - Responses exceed 10 seconds due to synchronous file loading locks'),
        ('ST_07', 'Responsive UI layout on Mobile Devices (Width < 400px)', 'The prediction form and result charts stack properly and are fully readable on small screens without horizontal scrolling.', 'Failed - Pie chart labels overflow off-screen on narrow devices')
    ]
    
    for id, desc, exp, stat in sys_tests:
        row_cells = sys_table.add_row().cells
        row_cells[0].text = id
        row_cells[1].text = desc
        row_cells[2].text = exp
        row_cells[3].text = stat

    doc.save('Project_Documentation.docx')
    print("Documentation generated at Project_Documentation.docx")

if __name__ == '__main__':
    create_documentation()
