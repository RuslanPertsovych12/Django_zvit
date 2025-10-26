from django.contrib import admin
from .models import User, Symptom, Diagnoses

# Register your models here.
admin.site.register(User)
admin.site.register(Symptom)
admin.site.register(Diagnoses)