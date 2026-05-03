from rest_framework import generics, permissions, status
from rest_framework.views import APIView
from rest_framework.response import Response
from django.core.mail import send_mail, EmailMessage
from .serializers import UserSerializer, RegisterSerializer
from .models import User, ContactInquiry

class IsAdminUser(permissions.BasePermission):
    def has_permission(self, request, view):
        return bool(request.user and request.user.is_authenticated and request.user.role in ['ADMIN', 'TEACHER'])

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = RegisterSerializer

class UserDetailView(generics.RetrieveUpdateAPIView):
    serializer_class = UserSerializer
    permission_classes = (permissions.IsAuthenticated,)

    def get_object(self):
        return self.request.user

class AdminUserManagementView(generics.ListCreateAPIView):
    queryset = User.objects.filter(role='STUDENT').order_by('-date_joined')
    permission_classes = (IsAdminUser,)
    serializer_class = RegisterSerializer

    def get_serializer_class(self):
        if self.request.method == 'POST':
            return RegisterSerializer
        return UserSerializer

class AdminUserDetailView(generics.RetrieveUpdateDestroyAPIView):
    queryset = User.objects.all()
    permission_classes = (IsAdminUser,)
    serializer_class = UserSerializer

class ContactView(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        name = request.data.get('name')
        email = request.data.get('email')
        phone = request.data.get('phone', 'N/A')
        message = request.data.get('message')

        if not name or not email or not message:
            return Response({"error": "Missing fields"}, status=status.HTTP_400_BAD_REQUEST)

        # Save to database for admin tracking
        try:
            ContactInquiry.objects.create(
                name=name,
                email=email,
                phone=phone,
                message=message
            )
        except Exception as e:
            print(f"Error saving inquiry to DB: {e}")

        subject = f"Brainny English: Nuevo contacto de {name}"
        full_message = f"Nuevo prospecto para Brainny English:\n\n" \
                       f"Nombre: {name}\n" \
                       f"Email: {email}\n" \
                       f"Teléfono: {phone}\n\n" \
                       f"Mensaje / Consulta:\n{message}"
        
        try:
            # Using EmailMessage to include Reply-To header
            email_obj = EmailMessage(
                subject=subject,
                body=full_message,
                from_email='noreply@brainnyenglish.com',
                to=['acanchi1@estudiante.ibero.edu.co'],
                reply_to=[email],
            )
            email_obj.send(fail_silently=False)
            return Response({"success": "Message sent"}, status=status.HTTP_200_OK)
        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

