'''
def validate_isbn(isbn, length):
    if len(isbn) != length:
        print(f'ISBN-{length} code should be {length} digits long.')
        return
    main_digits = isbn[0:length]
    given_check_digit = isbn[length-1]
    main_digits_list = [int(digit) for digit in main_digits]
    # Calculate the check digit from other digits
    if length == 10:
        expected_check_digit = calculate_check_digit_10(main_digits_list)
    else:
        expected_check_digit = calculate_check_digit_13(main_digits_list)
    # Check if the given check digit matches with the calculated check digit
    if given_check_digit == expected_check_digit:
        print('Valid ISBN Code.')
    else:
        print('Invalid ISBN Code.')
def calculate_check_digit_10(main_digits_list):
    # Note: You don't have to fully understand the logic in this function.
    digits_sum = 0
    # Multiply each of the first 9 digits by its corresponding weight (10 to 2) and sum up the results
    for index, digit in enumerate(main_digits_list):
        digits_sum += digit * (10 - index)
    # Find the remainder of dividing the sum by 11, then subtract it from 11
    result = 11 - digits_sum % 11
    # The calculation result can range from 1 to 11.
    # If the result is 11, use 0.
    # If the result is 10, use upper case X.
    # Use the value as it is for other numbers.
    if result == 11:
        expected_check_digit = '0'
    elif result == 10:
        expected_check_digit = 'X'
    else:
        expected_check_digit = str(result)
    return expected_check_digit
def calculate_check_digit_13(main_digits_list):
    # Note: You don't have to fully understand the logic in this function.
    digits_sum = 0
    # Multiply each of the first 12 digits by 1 and 3 alternately (starting with 1), and sum up the results
    for index, digit in enumerate(main_digits_list):
        if index % 2 == 0:
            digits_sum += digit * 1
        else:
            digits_sum += digit * 3
    # Find the remainder of dividing the sum by 10, then subtract it from 10
    result = 10 - digits_sum % 10
    # The calculation result can range from 1 to 10.
    # If the result is 10, use 0.
    # Use the value as it is for other numbers.
    if result == 10:
        expected_check_digit = '0'
    else:
        expected_check_digit = str(result)
    return expected_check_digit
def main():
    user_input = input('Enter ISBN and length: ')
    try:
        values = user_input.split(',')
    except IndexError:
        print("Enter comma-separated values.")
    isbn = values[0]
    length = int(values[1])
    if length == 10 or length == 13:
        validate_isbn(isbn, length)
    else:
        print('Length should be 10 or 13.')
        print(length)

# main ()
user_input = input('Enter ISBN and length: ')
values = user_input.split(',')
print("values")
'''
# budget tracker app
'''
class Category:
    def __init__(self, name):
        self.name = name
        self.ledger = []

    def deposit(self, amount, description=""):
        self.ledger.append({
            "amount": amount,
            "description": description
        })

    def withdraw(self, amount, description=""):
        if self.check_funds(amount):
            self.ledger.append({
                "amount": -amount,
                "description": description
            })
            return True
        return False

    def get_balance(self):
        balance = 0
        for item in self.ledger:
            balance += item["amount"]
        return balance

    def transfer(self, amount, category):
        if self.check_funds(amount):
            self.withdraw(amount, f"Transfer to {category.name}")
            category.deposit(amount, f"Transfer from {self.name}")
            return True
        return False

    def check_funds(self, amount):
        return self.get_balance() >= amount

    def __str__(self):
        title = self.name.center(30, "*")

        output = title + "\n"

        for item in self.ledger:
            description = item["description"][:23]
            amount = f"{item['amount']:.2f}"
            output += f"{description:<23}{amount:>7}\n"

        output += f"Total: {self.get_balance():.2f}"

        return output


food = Category("Food")

food.deposit(1000, "initial deposit")
food.withdraw(10.15, "groceries")
food.withdraw(15.89, "restaurant and more food for dessert")

clothing = Category("Clothing")

food.transfer(50, clothing)

print(food)
'''
#build a salary tracker
'''
class Employee:
    _base_salaries = {
        'trainee': 1000,
        'junior': 2000,
        'mid-level': 3000,
        'senior': 4000,
    }

    def __init__(self, name, level):
        if not (isinstance(name, str) and isinstance(level, str)):
            raise TypeError("'name' and 'level' attribute must be of type 'str'.")
        if level not in Employee._base_salaries:
            raise ValueError(f"Invalid value '{level}' for 'level' attribute")        
        self._name = name
        self._level = level
        
    def __str__(self):
        return f'{self.name}: {self.level}'

    def __repr__(self):
        return f"Employee('{self.name}', '{self.level}')"

    @property
    def name(self):
        return self._name

    @property
    def level(self):
        return self._level

charlie_brown = Employee('Charlie Brown', 'trainee')
print(charlie_brown)
'''
# game character status tracker
'''
class GameCharacter:
    def __init__(self, name):
        if isinstance(name, str):
            self._name = name
        self._health = 100
        self._mana = 50
        self._level = 1
    @property
    def name(self):
        return self._name
    @property
    def health(self):
        return self._health
    @health.setter
    def health(self, new_health):
        if new_health >0 and new_health < 100:
            self._health = new_health
    @property
    def mana(self):
        return self._mana
    @mana.setter
    def mana(self, new_mana):
        if new_mana > 0 and new_mana < 50:
            self._mana = new_mana
    @property
    def level(self):
        return self._level
    def level_up(self):
        self._level += 1
        self.health = 100
        self.mana = 50
        print(f"{self.name} leveled up to {self.level}!")
    def __str__(self):
        return f"Name: {self.name}\nLevel: {self.level}\nHealth: {self.health}\nMana: {self.mana}"
hero = GameCharacter('Kratos') # Creates a new character named Kratos
print(hero)  # Displays the character's stats

hero.health -= 30  # Decreases health by 30
hero.mana -= 10    # Decreases mana by 10
print(hero)  # Displays the updated stats

hero.level_up()  # Levels up the character
print(hero)  # Displays the stats after leveling up
'''
# media catalog
'''
class MediaError(Exception):
    """Custom exception for media-related errors."""

    def __init__(self, message, obj):
        super().__init__(message)
        self.obj = obj

class Movie:
    """Parent class representing a movie."""
    
    def __init__(self, title, year, director, duration):
        if not title.strip():
            raise ValueError('Title cannot be empty')
        if year < 1895:
            raise ValueError('Year must be 1895 or later')
        if not director.strip():
            raise ValueError('Director cannot be empty')
        if duration <= 0:
            raise ValueError('Duration must be positive')
        self.title = title
        self.year = year
        self.director = director
        self.duration = duration

    def __str__(self):
        return f'{self.title} ({self.year}) - {self.duration} min, {self.director}'

class TVSeries(Movie):
    """Child class representing an entire TV series."""

    def __init__(self, title, year, director, duration, seasons, total_episodes):
        super().__init__(title, year, director, duration)

        if seasons < 1:
            raise ValueError('Seasons must be 1 or greater')
        if total_episodes < 1:
            raise ValueError('Total episodes must be 1 or greater')
        
        self.seasons = seasons
        self.total_episodes = total_episodes

    def __str__(self):
        return f'{self.title} ({self.year}) - {self.seasons} seasons, {self.total_episodes} episodes, {self.duration} min avg, {self.director}'

class MediaCatalogue:
    """A catalogue that can store different types of media items."""

    def __init__(self):
        self.items = []

    def add(self, media_item):
        if not isinstance(media_item, Movie):
            raise MediaError('Only Movie or TVSeries instances can be added', media_item)
        self.items.append(media_item)

    def get_movies(self):
        return [item for item in self.items if type(item) is Movie]

    def get_tv_series(self):
        return [item for item in self.items if isinstance(item, TVSeries)]
    
    def __str__(self):
        if not self.items:
            return 'Media Catalogue (empty)'
        
        movies = self.get_movies()
        series = self.get_tv_series()

        result = f'Media Catalogue ({len(self.items)} items):\n\n'
        if movies:
            result += '=== MOVIES ===\n'
            for i, movie in enumerate(movies, 1):
                result += f'{i}. {movie}\n'
        
        if series:
            result += "=== TV SERIES ===\n"
            for i, series in enumerate(series, 1):
                result += f"{i}. {series}\n"
        return result

catalogue = MediaCatalogue()

try:
    movie1 = Movie('The Matrix', 1999, 'The Wachowskis', 136)
    catalogue.add(movie1)
    movie2 = Movie('Inception', 2010, 'Christopher Nolan', 148)
    catalogue.add(movie2)

    series1 = TVSeries('Scrubs', 2001, 'Bill Lawrence', 24, 9, 182)
    catalogue.add(series1)
    series2 = TVSeries('Breaking Bad', 2008, 'Vince Gilligan', 47, 5, 62)
    catalogue.add(series2)

    print(catalogue)
except ValueError as e:
    print(f'Validation Error: {e}')
except MediaError as e:
    print(f'Media Error: {e}')
    print(f'Unable to add {e.obj}: {type(e.obj)}')
'''
#discount calculator
'''
from abc import ABC, abstractmethod

class Product:
    def __init__(self, name: str, price: float) -> None:
        self.name = name
        self.price = price

    def __str__(self) -> str:
        return f'{self.name} - ${self.price}'

class DiscountStrategy(ABC):
    @abstractmethod
    def is_applicable(self, product: Product, user_tier: str) -> bool:
        pass

    @abstractmethod
    def apply_discount(self, product: Product) -> float:
        pass

class PercentageDiscount(DiscountStrategy):
    def __init__(self, percent: int) -> None:
        self.percent = percent

    def is_applicable(self, product: Product, user_tier: str) -> bool:
        return self.percent <= 70

    def apply_discount(self, product: Product) -> float:
        return product.price * (1 - self.percent / 100)

class FixedAmountDiscount(DiscountStrategy):
    def __init__(self, amount: int) -> None:
        self.amount = amount

    def is_applicable(self, product: Product, user_tier: str) -> bool:
        return product.price * 0.9 > self.amount

    def apply_discount(self, product: Product) -> float:
        return product.price - self.amount

class PremiumUserDiscount(DiscountStrategy):
    def is_applicable(self, product: Product, user_tier: str) -> bool:
        return user_tier.lower() == 'premium'

    def apply_discount(self, product: Product) -> float:
        return product.price * 0.8

class DiscountEngine:
    def __init__(self, strategies: list[DiscountStrategy]) -> None:
        self.strategies = strategies

    def calculate_best_price(self, product: Product, user_tier: str) -> float:
        prices = [product.price]
        for strategy in self.strategies:
            if strategy.is_applicable(product, user_tier):
                prices.append(strategy.apply_discount(product))
product = Product('Wireless Mouse', 50.0)
print(product)

discount = PercentageDiscount(10)
print(discount.apply_discount(product))

fixed_discount = FixedAmountDiscount(5)
print(fixed_discount.apply_discount(product))
'''
# a player interface
'''
import random
import math
from abc import ABC, abstractmethod
class Player(ABC):
    def __init__(self):
        self.moves = []
        self.position = (0, 0)
        self.path = [self.position]
    def make_move(self): #does not pass
        coordinates = random.choice(self.moves)
        self.position = tuple(x+y for x,y in zip(self.position, coordinates))
        self.path.append(self.position)
        return self.position 
    @abstractmethod
    def level_up(self):
        pass
class Pawn(Player):
    def __init__(self):
        super().__init__()
        self.moves = [(0, 1), (0, -1), (-1, 0), (1, 0)]
    def level_up(self):
        d = math.sin(math.radians(45))
        self.moves.append([(d, d), (-d, d), (d, -d), (-d, -d)])
test = Pawn()
print(test.moves)
print(test.make_move())
print(test.make_move())
print(test.path)
print(test.level_up())
'''
#polygone area calculator
'''
from typing import Self
from math import sqrt
class Rectangle:
    def __init__(self, width, height):
        self.width = width
        self.height = height
    def set_width(self, new_width):
        self.width = new_width
    def set_height(self, new_height):
        self.height = new_height
    def get_area(self):
        return self.width * self.height
    def get_perimeter(self):
        return 2*(self.width + self.height)
    def get_diagonal(self):
        return sqrt((self.width**2) + (self.height**2))
    def get_picture(self):
        if self.width > 50 or self.height > 50:
            return "Too big for picture."
        result = ''
        for i in range(self.height):
            for x in range(self.width):
                result += '*'
            result += '\n'
        return result
    def get_amount_inside(self, another_shape: Self):
        result = int(self.get_area() / another_shape.get_area())
        return result
    def __str__(self):
        return f"Rectangle(width={self.width}, height={self.height})"
class Square(Rectangle):
    def __init__(self, length):
        self.height = length
        self.width = length
    def set_width(self, side_length):
        super().set_width(side_length)
        self.height = side_length
    def set_height(self, side_lenght):
        super().set_height(side_lenght)
        self.width = side_lenght
    def set_side(self, side_length):
        self.width = side_length
        self.height = side_length
    def __str__(self):
        return f"Square(side={self.height})"
rect = Rectangle(10, 5)
print(rect.get_area())
rect.set_height(3)
print(rect.get_perimeter())
print(rect)
print(rect.get_picture())

sq = Square(9)
print(sq.get_area())
sq.set_side(4)
print(sq.get_diagonal())
print(sq)
print(sq.get_picture())

rect.set_height(8)
rect.set_width(16)
print(rect.get_amount_inside(sq))
'''
#linked list
'''
class LinkedList:
    class Node:
        def __init__(self, element):
            self.element = element
            self.next = None
            
    def __init__(self):
        self.length = 0
        self.head = None

    def is_empty(self):
        return self.length == 0
    
    def add(self, element):
        node = self.Node(element)
        if self.is_empty():
            self.head = node
        else:
            current_node = self.head
            while current_node.next is not None:
                current_node = current_node.next
            current_node.next = node
        self.length += 1

    def remove(self, element):
        previous_node = None
        current_node = self.head
        while current_node is not None and current_node.element != element:
            previous_node = current_node
            current_node = current_node.next
        if current_node is None:
            return        
        elif previous_node is not None:
            previous_node.next = current_node.next
        else:
            self.head = current_node.next
        self.length -= 1

my_list = LinkedList()
print(my_list.is_empty())

my_list.add(1)
my_list.add(2)
print(my_list.is_empty())
print(my_list.length)

print(my_list.is_empty())
'''
#hash table
'''
class HashTable:
    def __init__(self):
        self.collection = {}
    def hash(self, element: str):
        sum = 0
        for char in element:
            sum += ord(char)
        return sum
    def add(self, key, value):
        if self.hash(key) in self.collection: 
            self.collection[self.hash(key)] |= {key: value}
        else:
            self.collection[self.hash(key)] = {key: value}
        return self.collection[self.hash(key)]
    def remove(self, key):
        if self.hash(key) in self.collection and key in self.collection[self.hash(key)]:
            del self.collection[self.hash(key)][key]
        
    def lookup(self, key):
        if self.hash(key) in self.collection and key in self.collection[self.hash(key)]:
            return self.collection[self.hash(key)][key]
        else:
            return None

test = HashTable()
print(test.hash('golf'))
print(test.add('dear', 'flower'))
print(test.add('read', 'book'))
print(test.lookup('read'))
test.remove('read')
print(test.lookup('read'))
'''
#biseection method
'''
def square_root_bisection(num, tolerance = 0.01, iteration = 10):
    if num < 0:
        raise ValueError("Square root of negative number is not defined in real numbers")
    elif num == 0:
        print(f"The square root of {num} is {num}")
        return 0
    elif num == 1:
        print(f"The square root of {num} is {num}")
        return 1
    else:
        x = 1
        while x**2 < num:
            x += 1
        high = x
        low = x - 1
        for _ in range(iteration):
            mid = (high+low)/2
            if mid**2 > num:
                high = mid
            else:
                low = mid
            if high - low < tolerance:
                break
        if high - low > tolerance:
            print(f"Failed to converge within {iteration} iterations")
            return None
        root = (high+low)/2
        print(f"The square root of {num} is approximately {root}") 
        return root
print(square_root_bisection(225, 1e-7, 10))
'''
#quick sort
'''
def quick_sort(list):
    if len(list) <= 1:
        return list
    pivot = list[0]
    less = []
    equal = []
    greater = []
    for i in list:
        if i == pivot:
            equal.append(i)
        elif i <= pivot:
            less.append(i)
        else:
            greater.append(i)
    less = quick_sort(less)
    greater = quick_sort(greater)
    return less + equal + greater
print(quick_sort([87, 11, 23, 18, 18, 23, 11, 56, 87, 56]))        
'''
#selection sort  
'''                                                      
def selection_sort(list):
    for x in range(len(list) - 1):
        mini = list[x]
        mini_index_1 = 0
        mini_index_2 = 0
        for i in range(x+1, len(list)):
            if list[i] < mini:
                mini = list[i]
                mini_index_2 = i
        if mini_index_1 == mini_index_2:
            continue
        else:
            temp = list[x]
            list[x] = mini
            list[mini_index_2] = temp 
            mini_index_1 = mini_index_1
    return list
print(selection_sort([1, 4, 2, 8, 345, 123, 43, 32, 5643, 63, 123, 43, 2, 55, 1, 234, 92]))
'''
#luhn algorithim
'''
def verify_card_number(card_number):
    num = [n for n in card_number if n != "-" and n != " "]
    for n in range(len(num)):
        num[n] = int(num[n])
    for i in range(len(num)-2, -1, -2):
        num[i] = num[i] * 2
    for n in range(len(num)):
        if num[n] >= 10:
            num[n] -= 9
    total = 0
    for i in num:
        total += i
    if total % 10 == 0:
        return "VALID!"
    else:
        return "INVALID!"
print(verify_card_number('4111-1111-1111-1111'))
'''
#hanoi solver
'''
def hanoi_solver(n):
    moves = (2 ** n) - 1
    a = []
    b = []
    c = []
    for i in range(n, 0 , -1):
        a.append(i)
    result = []
    result.append(f"{a} {c} {b}")
    def hanoi(n, source, target, spare):
        nonlocal result
        if n > 0:
            hanoi(n-1, source, spare, target)
            target.append(source.pop())
            result.append(f"{a} {c} {b}")
            hanoi(n-1, spare, target, source)
            return "\n".join(result)
    return hanoi(n, a, b, c)
print(hanoi_solver(2))
'''
# shortest path algorithm
'''
INF = float('inf')
adj_matrix = [
    [0, 5, 3, INF, 11, INF],
    [5, 0, 1, INF, INF, 2],
    [3, 1, 0, 1, 5, INF],
    [INF, INF, 1, 0, 9, 3],
    [11, INF, 5, 9, 0, INF],
    [INF, 2, INF, 3, INF, 0],
]

def shortest_path(matrix, start_node, target_node=None):
    n = len(matrix)
    distances = [INF] * n
    distances[start_node] = 0
    paths = [[node_no] for node_no in range(n)]
    visited = [False] * n
    
    for _ in range(n):
        min_distance = INF
        current = -1
        for node_no in range(n):
            if not visited[node_no] and distances[node_no] < min_distance:
                min_distance = distances[node_no]
                current = node_no
        
        if current == -1:
            break
        visited[current] = True
        
        for node_no in range(n):
            distance = matrix[current][node_no]
            if distance != INF and not visited[node_no]:
                new_distance = distances[current] + distance
                if new_distance < distances[node_no]:
                    distances[node_no] = new_distance
                    paths[node_no] = paths[current] + [node_no]
    
    targets = [target_node] if target_node is not None else range(n)
    for node_no in targets:
        if node_no == start_node or distances[node_no] == INF:
            continue
        string_path = (str(n) for n in paths[node_no])
        path = ' -> '.join(string_path)
        print(f'\n{start_node}-{node_no} distance: {distances[node_no]}\nPath: {path}')
    
    return distances, paths

shortest_path(adj_matrix, 0, 5)
'''
#adjecency list to matrix converter
'''
def adjacency_list_to_matrix(adj_list):
    n = len(adj_list)
    adj_matrix = [[0] * n for _ in range(n)]
    for key in adj_list:
        for i in adj_list[key]:
            adj_matrix[key][i] = 1
    for i in adj_matrix:
        print (i)
    return adj_matrix
adjacency_list_to_matrix({0: [2], 1: [2, 3], 2: [0, 1, 3], 3: [1, 2]})
'''
#Breadth_first Search calid combination of parentheses
'''
def gen_parentheses(pairs):
    if not isinstance(pairs, int):
        return 'The number of pairs should be an integer'
    if pairs < 1:
        return 'The number of pairs should be at least 1'
    
    queue = [('', 0, 0)]
    result = []
    while queue:
        current, opens_used, closes_used = queue.pop(0)
        if len(current) == 2 * pairs:
            result.append(current)
        else:
            if opens_used < pairs:
                queue.append((current + '(', opens_used + 1, closes_used))
            if closes_used < opens_used:
                queue.append((current + ')', opens_used, closes_used + 1))
    
    return result

print(gen_parentheses(2))
print(gen_parentheses(3))
'''
#depth-first search algorithm
'''
def dfs(matrix, node_label):
    n = len(matrix)
    path = [node_label]
    stack = [node_label]
    def df(matrix, node):
        for i in range(n):
            if matrix[node][i] == 1:
                if i not in path:
                    path.append(i)
                    stack.append(i) 
    while stack:
        df(matrix, stack.pop())
                
    return path
print(dfs([[0, 1, 0, 0], [1, 0, 1, 0], [0, 1, 0, 0], [0, 0, 0, 0]], 3))
'''
# depth first seaerch N-Queens Algorithm
'''
def dfs_n_queens(n):
    if n < 1:
        return []
    col = []
    posDiag = [] # (r + c)
    negDiag = [] # (r - c)
    solutions = []
    def backtrack(r):
        if r == n:
            copy = col.copy()
            solutions.append(copy)
            return
        for i in range(n):
            if i in col or (r+i) in posDiag or (r-i) in negDiag:
                continue
            col.append(i)
            posDiag.append(r+i)
            negDiag.append(r-i)  
            backtrack(r + 1)
            col.remove(i)
            posDiag.remove(r+i)
            negDiag.remove(r-i) 
    backtrack(0)    
    return solutions
print(len(dfs_n_queens(5)))
'''
#Nth Fibonacci Number Calculator
'''
def fibonacci(n):
    sequence = [0, 1] # tabulation dynamic programming 
    for i in range(2, n+1):
        sequence.append(sequence[i-1] + sequence[i-2])
    return sequence[n]
print(fibonacci(15))
'''

