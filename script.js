
let currentArray = [];
let comparisons = 0;
let swaps = 0;
/**
 @param {string} algorithm 
 @param {number[]} result 
*/

function displayResult(algorithm, result) {
    document.getElementById('sortedResult').textContent = result.join(', ');
    document.getElementById('executedAlgorithm').textContent = algorithm;
    document.getElementById('comparisonCount').textContent = comparisons;
    document.getElementById('swapCount').textContent = swaps;
}

function loadArray() {
    const input = document.getElementById('inputNumbers').value;
    
    const tempArray = input.split(',')
                           .map(item => parseInt(item.trim()))
                           .filter(item => !isNaN(item)); 

    if (tempArray.length > 0) {
        currentArray = tempArray;
        document.getElementById('originalArray').textContent = currentArray.join(', ');
        
        
        document.getElementById('sortedResult').textContent = 'Pronto para ordenar';
        document.getElementById('executedAlgorithm').textContent = 'Nenhum';
        comparisons = 0;
        swaps = 0;
        displayResult('Nenhum', []);
    } else {
        alert("Por favor, digite uma sequência de números válidos separados por vírgula.");
        currentArray = [];
    }
}

/**
  @param {number} size 
  @param {number} max 
 */
function generateRandomArray(size = 10, max = 100) {
    const randomArr = [];
    for (let i = 0; i < size; i++) {
        
        randomArr.push(Math.floor(Math.random() * max) + 1);
    }
    document.getElementById('inputNumbers').value = randomArr.join(', ');
    loadArray(); 
}

/**
 * Implementação do Bubble Sort.
 */
function bubbleSort(arr) {
    let n = arr.length;
    let localComparisons = 0;
    let localSwaps = 0;
    let swapped;

    for (let i = 0; i < n - 1; i++) {
        swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
            localComparisons++;
            if (arr[j] > arr[j + 1]) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                localSwaps++;
                swapped = true;
            }
        }
        if (!swapped) break;
    }
    comparisons = localComparisons;
    swaps = localSwaps;
    return arr;
}

/**
 * Implementação do Selection Sort.
 */
function selectionSort(arr) {
    let n = arr.length;
    let localComparisons = 0;
    let localSwaps = 0;

    for (let i = 0; i < n - 1; i++) {
        let min_idx = i;

        for (let j = i + 1; j < n; j++) {
            localComparisons++;
            if (arr[j] < arr[min_idx]) {
                min_idx = j;
            }
        }

        if (min_idx !== i) {
            [arr[i], arr[min_idx]] = [arr[min_idx], arr[i]];
            localSwaps++;
        }
    }
    comparisons = localComparisons;
    swaps = localSwaps;
    return arr;
}

/**
 * Implementação do Insertion Sort.
 */
function insertionSort(arr) {
    let n = arr.length;
    let localComparisons = 0;
    let localSwaps = 0;

    for (let i = 1; i < n; i++) {
        let key = arr[i]; 
        let j = i - 1;

        while (j >= 0) {
            localComparisons++; 
            if (arr[j] > key) {
                arr[j + 1] = arr[j]; 
                localSwaps++;
                j = j - 1;
            } else {
                break;
            }
        }
        arr[j + 1] = key; 
        if (i !== j + 1) localSwaps++; 
    }
    comparisons = localComparisons;
    swaps = localSwaps;
    return arr;
}

/**
 * Implementação do Merge Sort.
 */
function merge(left, right, stats) {
    let arr = [];
    
    while (left.length && right.length) {
        stats.comparisons++;
        if (left[0] < right[0]) {
            arr.push(left.shift());
        } else {
            arr.push(right.shift());
        }
        stats.swaps++; 
    }

    while (left.length) {
        arr.push(left.shift());
        stats.swaps++;
    }
    while (right.length) {
        arr.push(right.shift());
        stats.swaps++;
    }

    return arr;
}

function mergeSort(arr, stats) {
    if (arr.length <= 1) {
        return arr;
    }

    const middle = Math.floor(arr.length / 2);
    const left = arr.slice(0, middle);
    const right = arr.slice(middle);

    const sortedLeft = mergeSort(left, stats);
    const sortedRight = mergeSort(right, stats);


    return merge(sortedLeft, sortedRight, stats);
}


/**
 * ----------------------------------------------------------------
 * 3. FUNÇÃO DE CONTROLE PRINCIPAL
 * ----------------------------------------------------------------
 */
function startSort(algorithmName) {
    if (currentArray.length === 0) {
        alert("Por favor, carregue ou gere uma lista de números primeiro.");
        return;
    }
    
    let arrayToSort = [...currentArray];
    let sortedArray = [];


    comparisons = 0;
    swaps = 0;
    

    try {
        switch (algorithmName) {
            case 'bubble':
                sortedArray = bubbleSort(arrayToSort);
                break;
            case 'selection':
                sortedArray = selectionSort(arrayToSort);
                break;
            case 'insertion':
                sortedArray = insertionSort(arrayToSort);
                break;
            case 'merge':
               
                let mergeStats = { comparisons: 0, swaps: 0 };
                sortedArray = mergeSort(arrayToSort, mergeStats); 
                comparisons = mergeStats.comparisons;
                swaps = mergeStats.swaps;
                break;
            default:
                alert('Algoritmo não reconhecido.');
                return;
        }
        
        displayResult(algorithmName.toUpperCase() + ' Sort', sortedArray);
        
    } catch (e) {
        alert(`Erro ao executar ${algorithmName}: ${e.message}`);
        console.error(e);
    }
}