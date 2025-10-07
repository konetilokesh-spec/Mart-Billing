from rest_framework import serializers
from .models import Bill, Guest, Service, Customer

class CustomerSerializer(serializers.ModelSerializer):
    class Meta:
        model = Customer
        fields = '__all__'

class GuestSerializer(serializers.ModelSerializer):
    class Meta:
        model = Guest
        fields = '__all__'

class ServiceSerializer(serializers.ModelSerializer):
    class Meta:
        model = Service
        fields = '__all__'

class BillSerializer(serializers.ModelSerializer):
    guest = GuestSerializer()
    services = ServiceSerializer(many=True)
    customer = CustomerSerializer(required=False)

    class Meta:
        model = Bill
        fields = '__all__'

    def create(self, validated_data):
        guest_data = validated_data.pop('guest')
        services_data = validated_data.pop('services')
        customer_data = validated_data.pop('customer', None)

        guest = Guest.objects.create(**guest_data)

        # Handle customer: create or get existing by phone
        customer = None
        if customer_data and 'phone' in customer_data:
            customer, _ = Customer.objects.get_or_create(phone=customer_data['phone'])

        bill = Bill.objects.create(guest=guest, customer=customer, **validated_data)

        for service_data in services_data:
            service, _ = Service.objects.get_or_create(**service_data)
            bill.services.add(service)

        bill.save()  # This triggers discount and points logic
        return bill
