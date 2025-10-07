from django import forms
from .models import Guest, Service, Bill

class GuestForm(forms.ModelForm):
    class Meta:
        model = Guest
        fields = ['name', 'check_in', 'check_out', 'room_number']

class ServiceForm(forms.ModelForm):
    class Meta:
        model = Service
        fields = ['description', 'cost']

class BillForm(forms.ModelForm):
    services = forms.ModelMultipleChoiceField(
        queryset=Service.objects.all(),
        widget=forms.CheckboxSelectMultiple
    )

    class Meta:
        model = Bill
        fields = ['guest', 'room_charge', 'services']
