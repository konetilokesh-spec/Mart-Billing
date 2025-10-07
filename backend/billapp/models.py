from django.db import models

class Customer(models.Model):
    phone = models.CharField(max_length=15, unique=True)
    points = models.IntegerField(default=0)
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.phone

class Guest(models.Model):
    name = models.CharField(max_length=100)
    check_in = models.DateField()
    check_out = models.DateField()
    room_number = models.CharField(max_length=10)

    def __str__(self):
        return self.name

class Service(models.Model):
    description = models.CharField(max_length=200)
    cost = models.DecimalField(max_digits=10, decimal_places=2)

    def __str__(self):
        return self.description

class Bill(models.Model):
    customer = models.ForeignKey(Customer, on_delete=models.SET_NULL, null=True, blank=True)
    guest = models.ForeignKey(Guest, on_delete=models.CASCADE)
    room_charge = models.DecimalField(max_digits=10, decimal_places=2)
    services = models.ManyToManyField(Service)
    discount_percentage = models.DecimalField(max_digits=5, decimal_places=2, default=0.00)
    total_amount = models.DecimalField(max_digits=10, decimal_places=2, editable=False)
    final_amount = models.DecimalField(max_digits=10, decimal_places=2, editable=False)
    generated_at = models.DateTimeField(auto_now_add=True)

    def save(self, *args, **kwargs):
        # Calculate raw total
        self.total_amount = self.room_charge + sum(service.cost for service in self.services.all())

        # Apply discount based on customer points (if customer exists)
        if self.customer:
            points = self.customer.points
            if points == 10:
                self.discount_percentage = 2.00
            elif points == 20:
                self.discount_percentage = 2.50
            elif points in [100, 200]:
                self.discount_percentage = 4.89

        discount_amount = self.total_amount * (self.discount_percentage / 100)
        self.final_amount = self.total_amount - discount_amount

        super().save(*args, **kwargs)

        # Award points after saving (1 point per ₹100 spent on final_amount)
        if self.customer:
            new_points = int(self.final_amount // 100)
            self.customer.points += new_points
            self.customer.save()

    def __str__(self):
        return f"Bill for {self.guest.name}"
