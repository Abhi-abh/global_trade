from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from django.db import connection

@api_view(['GET'])
def health_check(request):
    """
    Django Backend Health Check
    Returns DB status and server version
    """
    db_status = "OK"
    db_version = None
    
    try:
        with connection.cursor() as cursor:
            cursor.execute("SELECT version();")
            row = cursor.fetchone()
            db_version = row[0] if row else None
    except Exception as e:
        db_status = f"ERROR: {str(e)}"
    
    return Response({
        "status": "healthy",
        "db_status": db_status,
        "db_version": db_version,
        "app_name": "TradeEx Backend",
        "version": "1.0.0"
    }, status=status.HTTP_200_OK)
