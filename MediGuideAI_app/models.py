from django.db import models

# Create your models here.
class User(models.Model):
    full_name = models.CharField(max_length=100, null=False)
    email = models.CharField(max_length=100, null=False, unique=True)
    password = models.CharField(max_length=255, null=False)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.full_name
    
class Symptom(models.Model):
    name = models.CharField(max_length=100, null=False)
    description = models.TextField()

    def __str__(self):
        return self.name

class Diagnoses(models.Model):
    name = models.CharField(max_length=100, null=False)
    description = models.TextField()
    treatment = models.TextField()
    warning = models.TextField()

    def __str__(self):
        return self.name