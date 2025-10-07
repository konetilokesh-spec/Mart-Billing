from django.shortcuts import render
from rest_framework import generics, status
from rest_framework.response import Response
from .models import Bill, Guest, Service
from .serializers import BillSerializer, GuestSerializer, ServiceSerializer, CustomerSerializer  # Define these below
from .forms import BillForm
from rest_framework import generics
from django.utils import timezone
from datetime import timedelta
# Create your views here.
    
class GuestListCreate(generics.ListCreateAPIView):
    queryset = Guest.objects.all()
    serializer_class = GuestSerializer

class ServiceListCreate(generics.ListCreateAPIView):
    queryset = Service.objects.all()
    serializer_class = ServiceSerializer

class RecentCustomerList(generics.ListAPIView):
    serializer_class = CustomerSerializer

    def get_queryset(self):
        one_hour_ago = timezone.now() - timedelta(hours=1)
        # Get customers with bills in last hour
        recent_bills = Bill.objects.filter(generated_at__gte=one_hour_ago)
        customer_ids = recent_bills.values_list('customer_id', flat=True).distinct()
        return Customer.objects.filter(id__in=customer_ids)

class BillListCreate(generics.ListCreateAPIView):
    queryset = Bill.objects.all()
    serializer_class = BillSerializer

    def create(self, request, *args, **kwargs):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        self.perform_create(serializer)
        headers = self.get_success_headers(serializer.data)
        return Response(serializer.data, status=status.HTTP_201_CREATED, headers=headers)

# For non-API view, if needed (e.g., for Django template)
def generate_bill(request):
    if request.method == 'POST':
        form = BillForm(request.POST)
        if form.is_valid():
            bill = form.save()
            return render(request, 'bill_detail.html', {'bill': bill})
    else:
        form = BillForm()
    return render(request, 'bill_form.html', {'form': form})









