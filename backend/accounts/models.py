from django.db import models
from django.contrib.auth.models import User


class TopicProgress(models.Model):
    user = models.ForeignKey(
        User,
        on_delete=models.CASCADE,
        related_name="topic_progress"
    )
    course = models.CharField(max_length=100)
    topic = models.CharField(max_length=200)
    completed = models.BooleanField(default=True)
    completed_at = models.DateTimeField(auto_now=True)

    class Meta:
        unique_together = ("user", "course", "topic")

    def __str__(self):
        return f"{self.user.username} - {self.course} - {self.topic}"