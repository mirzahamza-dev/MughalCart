from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated,AllowAny 
from django.contrib.auth.models import User 
from .serializer import RegistrationSerializer, UserSerializer
from rest_framework import status
from rest_framework.decorators import api_view, permission_classes
from .models import Product, Category,Cart,CartItem,Order,OrderItem
from .serializer import ProductSerializer, CategorySerializer,CartItemSerializer,CartSerializers

@api_view(['GET'])
def get_product(request):
    product = Product.objects.all()
    serializers = ProductSerializer(product, many=True)

    return Response(serializers.data)

@api_view(['GET'])
def get_products(request, pk):
    try:
         product =Product.objects.get(id=pk)
         serializers = ProductSerializer(product, context={'request':request} )
         return Response(serializers.data)
    except Product.DoesNotExist:
        return Response({'errro':'Product not found'},status=404)


@api_view(['GET'])
def get_category(request):
    category =Category.objects.all()
    serializers = CategorySerializer(category,many= True )

    return Response(serializers.data)

@api_view(['GET'])
@permission_classes([IsAuthenticated])
def get_cart(request):
    cart, craeted = Cart.objects.get_or_create(user=request.user)
    serializer = CartSerializers(cart)
    return Response(serializer.data)

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def add_to_cart(request):
    product_id = request.data.get('product_id')
    product = Product.objects.get(id = product_id )
    cart, craeted = Cart.objects.get_or_create(user=request.user)
    item, created = CartItem.objects.get_or_create(cart=cart,product=product)
    if not created:
        item.quantity += 1
        item.save()
    return Response({'message':'product added into cart','cart': CartSerializers(cart).data})

@api_view(['POST'])
@permission_classes([IsAuthenticated])
def update_cart_quantity(request):
    item_id = request.data.get('item_id')
    quantity = request.data.get('quantity')
    if not item_id or quantity is None:
        return Response({'error': 'item id and quantity required'}, status=400)

    try:
        quantity = int(quantity)
    except (TypeError, ValueError):
        return Response({'error': 'quantity must be a number'}, status=400)

    try:
        item = CartItem.objects.get(id=item_id)
    except CartItem.DoesNotExist:
        return Response({'error': 'cart item not found'}, status=404)

    if quantity < 1:
        item.delete()
        return Response({'message': 'item removed from cart'})

    item.quantity = quantity
    item.save()
    return Response(CartItemSerializer(item).data)
    
@api_view(['POST'])
@permission_classes([IsAuthenticated])
def remove_from_cart(request):
    item_id = request.data.get('item_id')
    CartItem.objects.filter(id=item_id).delete()
    return Response({'message':'item delete from cart'})

@api_view(["POST"])
@permission_classes([IsAuthenticated])
def create_order(request):
    try:
        # ... data, phone wala code ...

        # get user cart
        cart, created = Cart.objects.get_or_create(user=request.user)
        if not cart.items.exists():
            return Response({'error': 'Cart is empty'}, status=400)

        total = sum([item.product.price * item.quantity for item in cart.items.all()])
        order = Order.objects.create(user=request.user, total_amount=total)

        for item in cart.items.all():
            OrderItem.objects.create(
                order=order,
                product=item.product,
                quantity=item.quantity,
                price=item.product.price
            )

        # clear the cart
        cart.items.all().delete()
        return Response({'message': 'Order created successfully', 'order_id': order.id})

    except Exception as e:
        return Response({'error': str(e)}, status=500)

            
@api_view(['POST'])
@permission_classes([AllowAny])
def register(request):
    serializer = RegistrationSerializer(data= request.data)
    if serializer.is_valid():
        user = serializer.save()
        return Response({"message":"User created successfully","user":UserSerializer(user).data},status=status.HTTP_201_CREATED)
    else:
        return Response(serializer.errors,status=status.HTTP_400_BAD_REQUEST)