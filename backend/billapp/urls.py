from django.urls import path
from .views import GuestListCreate, ServiceListCreate, BillListCreate,RecentCustomerList

urlpatterns = [
    path('guests/', GuestListCreate.as_view(), name='guest-list'),
    path('services/', ServiceListCreate.as_view(), name='service-list'),
    path('bills/', BillListCreate.as_view(), name='bill-list'),
    path('recent-customers/', RecentCustomerList.as_view(), name='recent-customers'),
]
