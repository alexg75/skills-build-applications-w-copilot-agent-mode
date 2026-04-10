from django.test import TestCase
from .models import Team, Activity, Leaderboard, Workout

class TeamModelTest(TestCase):
    def test_create_team(self):
        team = Team.objects.create(name='Test Team')
        self.assertEqual(str(team), 'Test Team')

class ActivityModelTest(TestCase):
    def test_create_activity(self):
        activity = Activity.objects.create(user='user', team='team', type='run', duration=10)
        self.assertEqual(str(activity), 'user - run')

class LeaderboardModelTest(TestCase):
    def test_create_leaderboard(self):
        lb = Leaderboard.objects.create(team='team', points=100)
        self.assertEqual(str(lb), 'team: 100')

class WorkoutModelTest(TestCase):
    def test_create_workout(self):
        w = Workout.objects.create(name='Pushup', difficulty='Easy')
        self.assertEqual(str(w), 'Pushup (Easy)')
