from django.shortcuts import render

# Create your views here.

def first_page(request):
    return render(request, 'emissions/first_page.html')

def second_page(request):
    return render(request, 'emissions/second_page.html')