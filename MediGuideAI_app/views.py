from django.shortcuts import render

# Create your views here.
def home(request):
    return render(request, 'index.html')

def start(request):
    return render(request, 'symptoms-quiz.html')

def results(request):
    return render(request, 'analysis-results.html')